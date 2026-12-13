import { and, desc, eq } from "drizzle-orm";
import type { Express, Request, Response } from "express";
import {
  caseStudies,
  companyNews,
  jobApplications,
  jobPostings,
} from "../drizzle/schema";
import { getDb } from "./db";
import { ensureSeeded, getActiveSettings } from "./seedData";

const MCP_PROTOCOL_VERSION = "2024-11-05";

export const MCP_TOOLS = [
  {
    name: "list_job_postings",
    description:
      "List job postings in the Corporate Website & Hiring Hub, optionally filtered by status or region.",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["open", "paused", "closed", "all"],
          description: "Filter by job status (default: open).",
        },
        region: {
          type: "string",
          enum: ["us", "jp", "ae", "all"],
          description: "Filter by regional preset.",
        },
      },
    },
  },
  {
    name: "create_job_posting",
    description:
      "Create and publish a new open role in the Hiring Hub. Requires Owner/Admin MCP token.",
    inputSchema: {
      type: "object",
      required: ["title", "department", "location", "employmentType", "summary"],
      properties: {
        title: { type: "string", description: "Role title, e.g. Senior Backend Engineer" },
        department: { type: "string", description: "Department, e.g. Engineering" },
        location: { type: "string", description: "City or remote policy, e.g. Austin, TX" },
        employmentType: {
          type: "string",
          description: "Full-time, Part-time, or Contract",
        },
        workMode: { type: "string", description: "Hybrid, Remote, or On-site" },
        compensationRange: { type: "string", description: "Salary range string" },
        summary: { type: "string", description: "Role overview paragraph" },
        responsibilities: {
          type: "array",
          items: { type: "string" },
          description: "Key responsibilities list",
        },
        requirements: {
          type: "array",
          items: { type: "string" },
          description: "Qualifications list",
        },
      },
    },
  },
  {
    name: "update_job_posting",
    description:
      "Update an existing job posting title, location, compensation, or open/paused/closed status by slug or id.",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string", description: "Unique slug of the job posting" },
        title: { type: "string" },
        location: { type: "string" },
        compensationRange: { type: "string" },
        status: { type: "string", enum: ["open", "paused", "closed"] },
        summary: { type: "string" },
      },
    },
  },
  {
    name: "summarize_new_applicants",
    description:
      "Return a structured summary of candidate applications across pipeline stages (New, Screening, Interview, Offer).",
    inputSchema: {
      type: "object",
      properties: {
        stage: {
          type: "string",
          enum: ["new", "screening", "interview", "offer", "all"],
          description: "Optional pipeline stage filter (default: all).",
        },
      },
    },
  },
  {
    name: "publish_company_update",
    description:
      "Publish a press release or company announcement to the /news newsroom.",
    inputSchema: {
      type: "object",
      required: ["title", "category", "summary", "body"],
      properties: {
        title: { type: "string" },
        category: { type: "string", description: "e.g. Compliance, Expansion, Recruitment" },
        summary: { type: "string" },
        body: { type: "string" },
      },
    },
  },
  {
    name: "update_case_study",
    description:
      "Update a verified client case study's problem, execution, or measurable outcome metrics by slug.",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string" },
        title: { type: "string" },
        primaryMetricCount: { type: "string", description: "Raw count metric displayed first" },
        secondaryMetricPct: { type: "string", description: "Percentage metric displayed second" },
        outcomeSummary: { type: "string" },
      },
    },
  },
];

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) +
    "-" +
    Date.now().toString(36).slice(-4)
  );
}

async function executeMcpTool(
  name: string,
  args: Record<string, unknown>
): Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }> {
  await ensureSeeded();
  const db = await getDb();
  const settings = await getActiveSettings();
  if (!db || !settings) {
    return {
      isError: true,
      content: [{ type: "text", text: "Workspace database is unavailable." }],
    };
  }

  const activeRegion = settings.activeRegion;

  switch (name) {
    case "list_job_postings": {
      const status = typeof args.status === "string" ? args.status : "open";
      const region = typeof args.region === "string" ? args.region : activeRegion;
      const rows = await db
        .select()
        .from(jobPostings)
        .orderBy(desc(jobPostings.publishedAt));
      const filtered = rows.filter((r) => {
        const matchStatus = status === "all" || r.status === status;
        const matchRegion = region === "all" || r.region === region || r.region === "all";
        return matchStatus && matchRegion;
      });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                totalCount: filtered.length,
                region,
                jobs: filtered.map((j) => ({
                  id: j.id,
                  slug: j.slug,
                  title: j.title,
                  department: j.department,
                  location: j.location,
                  employmentType: j.employmentType,
                  compensationRange: j.compensationRange,
                  status: j.status,
                  publishedAt: j.publishedAt,
                })),
              },
              null,
              2
            ),
          },
        ],
      };
    }

    case "create_job_posting": {
      const title = String(args.title ?? "").trim();
      const department = String(args.department ?? "Engineering").trim();
      const location = String(args.location ?? settings.headquarters).trim();
      const employmentType = String(args.employmentType ?? "Full-time").trim();
      const workMode = String(args.workMode ?? "Hybrid").trim();
      const compensationRange = String(args.compensationRange ?? "Competitive").trim();
      const summary = String(args.summary ?? "").trim();
      if (!title || !summary) {
        return {
          isError: true,
          content: [{ type: "text", text: "Both title and summary are required." }],
        };
      }
      const slug = slugify(title);
      const today = new Date().toISOString().slice(0, 10);
      const responsibilities = Array.isArray(args.responsibilities)
        ? args.responsibilities.map(String)
        : ["Deliver core team objectives with clear technical documentation"];
      const requirements = Array.isArray(args.requirements)
        ? args.requirements.map(String)
        : ["Relevant domain experience and collaborative execution"];

      await db.insert(jobPostings).values({
        region: settings.mode === "production" ? "all" : activeRegion,
        slug,
        title,
        department,
        location,
        employmentType,
        workMode,
        compensationRange,
        hiringTrack: "Experienced",
        summary,
        responsibilitiesJson: JSON.stringify(responsibilities),
        requirementsJson: JSON.stringify(requirements),
        status: "open",
        publishedAt: today,
        isSample: false,
        customized: true,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ created: true, slug, title, urlPath: `/careers/${slug}` }, null, 2),
          },
        ],
      };
    }

    case "update_job_posting": {
      const slug = String(args.slug ?? "").trim();
      if (!slug) {
        return {
          isError: true,
          content: [{ type: "text", text: "Parameter 'slug' is required." }],
        };
      }
      const existing = await db
        .select()
        .from(jobPostings)
        .where(eq(jobPostings.slug, slug))
        .limit(1);
      if (existing.length === 0) {
        return {
          isError: true,
          content: [{ type: "text", text: `Job posting '${slug}' not found.` }],
        };
      }
      const updateFields: Record<string, unknown> = { customized: true };
      if (typeof args.title === "string") updateFields.title = args.title;
      if (typeof args.location === "string") updateFields.location = args.location;
      if (typeof args.compensationRange === "string")
        updateFields.compensationRange = args.compensationRange;
      if (typeof args.summary === "string") updateFields.summary = args.summary;
      if (
        args.status === "open" ||
        args.status === "paused" ||
        args.status === "closed"
      ) {
        updateFields.status = args.status;
      }

      await db.update(jobPostings).set(updateFields).where(eq(jobPostings.slug, slug));
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ updated: true, slug, updatedFields: Object.keys(updateFields) }, null, 2),
          },
        ],
      };
    }

    case "summarize_new_applicants": {
      const stage = typeof args.stage === "string" ? args.stage : "all";
      const rows = await db
        .select()
        .from(jobApplications)
        .orderBy(desc(jobApplications.createdAt));

      const scoped = rows.filter((a) =>
        settings.mode === "production"
          ? !a.isSample
          : a.region === activeRegion || a.region === "all"
      );
      const filtered =
        stage === "all" ? scoped : scoped.filter((a) => a.status === stage);

      const counts = {
        total: scoped.length,
        new: scoped.filter((a) => a.status === "new").length,
        screening: scoped.filter((a) => a.status === "screening").length,
        interview: scoped.filter((a) => a.status === "interview").length,
        offer: scoped.filter((a) => a.status === "offer").length,
      };

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                counts,
                applicants: filtered.map((a) => ({
                  id: a.id,
                  applicantName: a.applicantName,
                  jobTitle: a.jobTitle,
                  location: a.location,
                  status: a.status,
                  coverNote: a.coverNote,
                })),
              },
              null,
              2
            ),
          },
        ],
      };
    }

    case "publish_company_update": {
      const title = String(args.title ?? "").trim();
      const category = String(args.category ?? "Company").trim();
      const summary = String(args.summary ?? "").trim();
      const body = String(args.body ?? "").trim();
      if (!title || !summary || !body) {
        return {
          isError: true,
          content: [{ type: "text", text: "title, summary, and body are required." }],
        };
      }
      const slug = slugify(title);
      const today = new Date().toISOString().slice(0, 10);
      await db.insert(companyNews).values({
        region: settings.mode === "production" ? "all" : activeRegion,
        slug,
        category,
        title,
        summary,
        body,
        publishedAt: today,
        isSample: false,
        customized: true,
      });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ published: true, slug, title, urlPath: "/news" }, null, 2),
          },
        ],
      };
    }

    case "update_case_study": {
      const slug = String(args.slug ?? "").trim();
      if (!slug) {
        return {
          isError: true,
          content: [{ type: "text", text: "Parameter 'slug' is required." }],
        };
      }
      const existing = await db
        .select()
        .from(caseStudies)
        .where(eq(caseStudies.slug, slug))
        .limit(1);
      if (existing.length === 0) {
        return {
          isError: true,
          content: [{ type: "text", text: `Case study '${slug}' not found.` }],
        };
      }
      const updateFields: Record<string, unknown> = { customized: true };
      if (typeof args.title === "string") updateFields.title = args.title;
      if (typeof args.primaryMetricCount === "string")
        updateFields.primaryMetricCount = args.primaryMetricCount;
      if (typeof args.secondaryMetricPct === "string")
        updateFields.secondaryMetricPct = args.secondaryMetricPct;
      if (typeof args.outcomeSummary === "string")
        updateFields.outcomeSummary = args.outcomeSummary;

      await db.update(caseStudies).set(updateFields).where(and(eq(caseStudies.slug, slug)));
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ updated: true, slug, urlPath: `/cases/${slug}` }, null, 2),
          },
        ],
      };
    }

    default:
      return {
        isError: true,
        content: [{ type: "text", text: `Unknown tool: ${name}` }],
      };
  }
}

export function registerMcpRoutes(app: Express) {
  app.get("/api/mcp", async (_req: Request, res: Response) => {
    res.json({
      name: "corporate-website-hiring-hub",
      version: "1.0.0",
      protocolVersion: MCP_PROTOCOL_VERSION,
      transport: "streamable-http-jsonrpc",
      auth: "Authorization: Bearer <WORKSPACE_MCP_API_KEY>",
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
    });
  });

  app.post("/api/mcp", async (req: Request, res: Response) => {
    await ensureSeeded();
    const settings = await getActiveSettings();
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

    const body = req.body as {
      jsonrpc?: string;
      id?: string | number | null;
      method?: string;
      params?: Record<string, unknown>;
    };

    const id = body?.id ?? null;

    if (!settings || !token || token !== settings.mcpApiKey) {
      res.status(401).json({
        jsonrpc: "2.0",
        id,
        error: {
          code: -32001,
          message:
            "Unauthorized MCP request. Copy the active Bearer token from /mcp (Let Manus use it for me).",
        },
      });
      return;
    }

    const method = body?.method;
    if (method === "initialize") {
      res.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: MCP_PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: {
            name: "corporate-website-hiring-hub",
            version: "1.0.0",
          },
        },
      });
      return;
    }

    if (method === "notifications/initialized") {
      res.status(204).end();
      return;
    }

    if (method === "tools/list") {
      res.json({
        jsonrpc: "2.0",
        id,
        result: {
          tools: MCP_TOOLS,
        },
      });
      return;
    }

    if (method === "tools/call") {
      const toolName = String(body.params?.name ?? "");
      const toolArgs =
        (body.params?.arguments as Record<string, unknown> | undefined) ?? {};
      const result = await executeMcpTool(toolName, toolArgs);
      res.json({
        jsonrpc: "2.0",
        id,
        result,
      });
      return;
    }

    res.status(400).json({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32601,
        message: `Method not found: ${String(method)}`,
      },
    });
  });
}
