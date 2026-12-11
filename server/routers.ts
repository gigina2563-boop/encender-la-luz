import { COOKIE_NAME } from "@shared/const";
import { parse as parseCookieHeader } from "cookie";
import { TRPCError } from "@trpc/server";
import { and, desc, eq, or } from "drizzle-orm";
import { z } from "zod";
import {
  caseStudies,
  companyNews,
  contactInquiries,
  employeeInterviews,
  jobApplications,
  jobPostings,
  services,
  workspaceSettings,
} from "../drizzle/schema";
import { REGION_PRESETS, SITE_MEDIA_ASSETS, type AttachmentMeta } from "../shared/types";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import {
  ensureSeeded,
  generateMcpKey,
  getActiveSettings,
  seedSampleRecords,
} from "./seedData";

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || `item-${Date.now().toString(36)}`
  );
}

const PREVIEW_REGION_COOKIE = "corphub_preview_region";

function resolveDemoRegionFromRequest(
  cookieHeader: string | undefined,
  fallback: "us" | "jp" | "ae"
): "us" | "jp" | "ae" {
  const val = parseCookieHeader(cookieHeader ?? "")[PREVIEW_REGION_COOKIE];
  if (val === "us" || val === "jp" || val === "ae") return val;
  return fallback;
}

/**
 * Workspace management mutations require an authenticated Owner/Admin
 * (assigned automatically via Manus OAuth to the deployer / first signed-in user).
 * Anonymous preview visitors cannot overwrite, clear, or delete shared demo records.
 */
async function assertCanManageWorkspace(user: { role?: string } | null) {
  const settings = await getActiveSettings();
  if (!settings) {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Workspace not initialized" });
  }
  if (!user || user.role !== "admin") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Sign in with Manus as the workspace owner/admin to modify or clear workspace data.",
    });
  }
  return settings;
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  workspace: router({
    get: publicProcedure.query(async ({ ctx }) => {
      const settings = await getActiveSettings();
      if (!settings) {
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
      }
      const isAdmin = Boolean(ctx.user && ctx.user.role === "admin");
      const effectiveRegion =
        settings.mode === "demo" && !isAdmin
          ? resolveDemoRegionFromRequest(ctx.req.headers.cookie, settings.activeRegion)
          : settings.activeRegion;
      const preset = REGION_PRESETS[effectiveRegion];
      const effectiveSettings =
        settings.mode === "demo" && !isAdmin && effectiveRegion !== settings.activeRegion
          ? {
              ...settings,
              activeRegion: effectiveRegion,
              companyName: preset.companyName,
              companyTagline: preset.companyTagline,
              headquarters: preset.headquarters,
              headquartersLat: preset.headquartersLat,
              headquartersLng: preset.headquartersLng,
              contactEmail: preset.contactEmail,
              foundedYear: preset.foundedYear,
              teamSize: preset.teamSize,
            }
          : settings;

      const hasNotificationConfig = Boolean(
        effectiveSettings.notificationWebhookUrl.trim() ||
          effectiveSettings.notificationEmailRecipient.trim()
      );
      const missingNotificationConfig =
        effectiveSettings.mode === "production" && !hasNotificationConfig;

      return {
        settings: {
          ...effectiveSettings,
          mcpApiKey: isAdmin ? effectiveSettings.mcpApiKey : "ch_mcp_••••••••••••••••",
        },
        hasNotificationConfig,
        missingNotificationConfig,
        presets: REGION_PRESETS,
        mediaAssets: Object.values(SITE_MEDIA_ASSETS),
        canManage: isAdmin,
      };
    }),

    switchRegion: publicProcedure
      .input(z.object({ region: z.enum(["us", "jp", "ae"]) }))
      .mutation(async ({ input, ctx }) => {
        await ensureSeeded();
        const db = await getDb();
        const settings = await getActiveSettings();
        if (!db || !settings) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
        }
        const isAdmin = Boolean(ctx.user && ctx.user.role === "admin");
        if (!isAdmin) {
          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(PREVIEW_REGION_COOKIE, input.region, {
            ...cookieOptions,
            httpOnly: false,
            maxAge: 24 * 60 * 60 * 1000,
          });
          return { ok: true, region: input.region };
        }
        const preset = REGION_PRESETS[input.region];
        await db
          .update(workspaceSettings)
          .set({
            activeRegion: input.region,
            companyName: preset.companyName,
            companyTagline: preset.companyTagline,
            headquarters: preset.headquarters,
            headquartersLat: preset.headquartersLat,
            headquartersLng: preset.headquartersLng,
            contactEmail: preset.contactEmail,
            foundedYear: preset.foundedYear,
            teamSize: preset.teamSize,
          })
          .where(eq(workspaceSettings.id, settings.id));
        return { ok: true, region: input.region };
      }),

    updateProfile: publicProcedure
      .input(
        z.object({
          companyName: z.string().min(2).max(160),
          companyTagline: z.string().min(4).max(240),
          headquarters: z.string().min(2).max(180),
          headquartersLat: z.string().max(32).optional(),
          headquartersLng: z.string().max(32).optional(),
          contactEmail: z.string().email().max(320),
          responseSlaHours: z.number().int().min(1).max(168).optional(),
          foundedYear: z.number().int().min(1900).max(2030).optional(),
          teamSize: z.number().int().min(1).max(100000).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });

        await db
          .update(workspaceSettings)
          .set({
            companyName: input.companyName,
            companyTagline: input.companyTagline,
            headquarters: input.headquarters,
            headquartersLat: input.headquartersLat ?? settings.headquartersLat,
            headquartersLng: input.headquartersLng ?? settings.headquartersLng,
            contactEmail: input.contactEmail,
            responseSlaHours: input.responseSlaHours ?? settings.responseSlaHours,
            foundedYear: input.foundedYear ?? settings.foundedYear,
            teamSize: input.teamSize ?? settings.teamSize,
          })
          .where(eq(workspaceSettings.id, settings.id));
        return { ok: true };
      }),

    updateNotifications: publicProcedure
      .input(
        z.object({
          notificationWebhookUrl: z.string().max(512),
          notificationEmailRecipient: z.string().max(320),
          autoDigestEnabled: z.boolean(),
          autoDigestSchedule: z.string().max(64).optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });

        const webhook = input.notificationWebhookUrl.trim();
        if (webhook && !/^https?:\/\//i.test(webhook)) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Webhook URL must start with https:// or http://",
          });
        }
        const email = input.notificationEmailRecipient.trim();
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Enter a valid notification email address.",
          });
        }

        await db
          .update(workspaceSettings)
          .set({
            notificationWebhookUrl: webhook,
            notificationEmailRecipient: email,
            autoDigestEnabled: input.autoDigestEnabled,
            autoDigestSchedule: input.autoDigestSchedule ?? settings.autoDigestSchedule,
          })
          .where(eq(workspaceSettings.id, settings.id));

        return { ok: true };
      }),

    updateOnboarding: publicProcedure
      .input(
        z.object({
          step: z.number().int().min(0).max(5),
          completed: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user || ctx.user.role !== "admin") {
          return { ok: true };
        }
        const settings = await getActiveSettings();
        const db = await getDb();
        if (!db || !settings) return { ok: false };
        await db
          .update(workspaceSettings)
          .set({
            onboardingStep: input.step,
            onboardingCompleted: input.completed ?? settings.onboardingCompleted,
          })
          .where(eq(workspaceSettings.id, settings.id));
        return { ok: true };
      }),

    switchToProduction: publicProcedure
      .input(
        z.object({
          companyName: z.string().min(2).max(160),
          companyTagline: z.string().min(4).max(240),
          headquarters: z.string().min(2).max(180),
          headquartersLat: z.string().max(32).default("30.2672"),
          headquartersLng: z.string().max(32).default("-97.7431"),
          contactEmail: z.string().email().max(320),
          clearSampleData: z.boolean().default(true),
          initialRoleTitle: z.string().max(160).optional(),
          initialRoleDepartment: z.string().max(100).optional(),
          initialRoleLocation: z.string().max(140).optional(),
          notificationWebhookUrl: z.string().max(512).default(""),
          notificationEmailRecipient: z.string().max(320).default(""),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });

        if (input.clearSampleData) {
          await db.delete(jobApplications).where(eq(jobApplications.isSample, true));
          await db.delete(jobPostings).where(eq(jobPostings.isSample, true));
          await db.delete(caseStudies).where(eq(caseStudies.isSample, true));
          await db.delete(services).where(eq(services.isSample, true));
          await db.delete(employeeInterviews).where(eq(employeeInterviews.isSample, true));
          await db.delete(companyNews).where(eq(companyNews.isSample, true));
        }

        const today = new Date().toISOString().slice(0, 10);

        if (input.initialRoleTitle && input.initialRoleTitle.trim().length > 2) {
          const slug = `${slugify(input.initialRoleTitle)}-${Date.now().toString(36).slice(-4)}`;
          await db.insert(jobPostings).values({
            region: "all",
            slug,
            title: input.initialRoleTitle.trim(),
            department: input.initialRoleDepartment?.trim() || "Engineering",
            location: input.initialRoleLocation?.trim() || input.headquarters,
            employmentType: "Full-time",
            workMode: "Hybrid",
            compensationRange: "Competitive",
            hiringTrack: "Experienced",
            summary: `Join ${input.companyName} as ${input.initialRoleTitle.trim()} based in ${input.initialRoleLocation?.trim() || input.headquarters}.`,
            responsibilitiesJson: JSON.stringify([
              "Own core deliverables and collaborate across product and delivery teams",
              "Document technical decisions and mentor incoming team members",
            ]),
            requirementsJson: JSON.stringify([
              "Demonstrated domain experience and structured problem solving",
              "Clear written and verbal communication",
            ]),
            status: "open",
            publishedAt: today,
            isSample: false,
            customized: true,
          });
        }

        await db
          .update(workspaceSettings)
          .set({
            mode: "production",
            companyName: input.companyName.trim(),
            companyTagline: input.companyTagline.trim(),
            headquarters: input.headquarters.trim(),
            headquartersLat: input.headquartersLat,
            headquartersLng: input.headquartersLng,
            contactEmail: input.contactEmail.trim(),
            notificationWebhookUrl: input.notificationWebhookUrl.trim(),
            notificationEmailRecipient: input.notificationEmailRecipient.trim(),
            onboardingCompleted: true,
          })
          .where(eq(workspaceSettings.id, settings.id));

        return { ok: true, mode: "production" as const };
      }),

    restoreDemo: publicProcedure.mutation(async ({ ctx }) => {
      const settings = await assertCanManageWorkspace(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });

      await seedSampleRecords();
      const preset = REGION_PRESETS[settings.activeRegion];
      await db
        .update(workspaceSettings)
        .set({
          mode: "demo",
          companyName: preset.companyName,
          companyTagline: preset.companyTagline,
          headquarters: preset.headquarters,
          headquartersLat: preset.headquartersLat,
          headquartersLng: preset.headquartersLng,
          contactEmail: preset.contactEmail,
          foundedYear: preset.foundedYear,
          teamSize: preset.teamSize,
        })
        .where(eq(workspaceSettings.id, settings.id));
      return { ok: true, mode: "demo" as const };
    }),

    rotateMcpKey: publicProcedure.mutation(async ({ ctx }) => {
      const settings = await assertCanManageWorkspace(ctx.user);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });
      const newKey = generateMcpKey();
      await db
        .update(workspaceSettings)
        .set({ mcpApiKey: newKey })
        .where(eq(workspaceSettings.id, settings.id));
      return { mcpApiKey: newKey };
    }),
  }),

  content: router({
    overview: publicProcedure.query(async ({ ctx }) => {
      const settings = await getActiveSettings();
      const db = await getDb();
      if (!db || !settings) {
        return {
          services: [],
          caseStudies: [],
          jobs: [],
          interviews: [],
          news: [],
        };
      }

      const isAdmin = Boolean(ctx.user && ctx.user.role === "admin");
      const region =
        settings.mode === "demo" && !isAdmin
          ? resolveDemoRegionFromRequest(ctx.req.headers.cookie, settings.activeRegion)
          : settings.activeRegion;
      const isProd = settings.mode === "production";

      const filterByScope = (regionCol: any, sampleCol: any) =>
        isProd
          ? eq(sampleCol, false)
          : or(eq(regionCol, region), eq(regionCol, "all"));

      const [serviceRows, caseRows, jobRows, interviewRows, newsRows] =
        await Promise.all([
          db
            .select()
            .from(services)
            .where(filterByScope(services.region, services.isSample))
            .orderBy(services.sortOrder, services.id),
          db
            .select()
            .from(caseStudies)
            .where(filterByScope(caseStudies.region, caseStudies.isSample))
            .orderBy(desc(caseStudies.publishedAt), caseStudies.id),
          db
            .select()
            .from(jobPostings)
            .where(filterByScope(jobPostings.region, jobPostings.isSample))
            .orderBy(desc(jobPostings.publishedAt), jobPostings.id),
          db
            .select()
            .from(employeeInterviews)
            .where(filterByScope(employeeInterviews.region, employeeInterviews.isSample))
            .orderBy(employeeInterviews.id),
          db
            .select()
            .from(companyNews)
            .where(filterByScope(companyNews.region, companyNews.isSample))
            .orderBy(desc(companyNews.publishedAt), companyNews.id),
        ]);

      return {
        services: serviceRows.map((s) => ({
          ...s,
          deliverables: JSON.parse(s.deliverablesJson || "[]") as string[],
        })),
        caseStudies: caseRows,
        jobs: jobRows.map((j) => ({
          ...j,
          responsibilities: JSON.parse(j.responsibilitiesJson || "[]") as string[],
          requirements: JSON.parse(j.requirementsJson || "[]") as string[],
        })),
        interviews: interviewRows.map((i) => ({
          ...i,
          daySchedule: JSON.parse(i.dayScheduleJson || "[]") as Array<{
            time: string;
            activity: string;
          }>,
        })),
        news: newsRows,
      };
    }),

    jobBySlug: publicProcedure
      .input(z.object({ slug: z.string().min(1) }))
      .query(async ({ input }) => {
        await ensureSeeded();
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "NOT_FOUND" });
        const rows = await db
          .select()
          .from(jobPostings)
          .where(eq(jobPostings.slug, input.slug))
          .limit(1);
        const job = rows[0];
        if (!job) throw new TRPCError({ code: "NOT_FOUND", message: "Job not found" });
        return {
          ...job,
          responsibilities: JSON.parse(job.responsibilitiesJson || "[]") as string[],
          requirements: JSON.parse(job.requirementsJson || "[]") as string[],
        };
      }),

    caseBySlug: publicProcedure
      .input(z.object({ slug: z.string().min(1) }))
      .query(async ({ input }) => {
        await ensureSeeded();
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "NOT_FOUND" });
        const rows = await db
          .select()
          .from(caseStudies)
          .where(eq(caseStudies.slug, input.slug))
          .limit(1);
        const item = rows[0];
        if (!item) throw new TRPCError({ code: "NOT_FOUND", message: "Case study not found" });
        return item;
      }),
  }),

  applications: router({
    submit: publicProcedure
      .input(
        z.object({
          jobId: z.number().int(),
          applicantName: z.string().min(2).max(140),
          applicantEmail: z.string().email().max(320),
          location: z.string().max(160).default(""),
          portfolioUrl: z.string().max(512).default(""),
          coverNote: z.string().min(10).max(4000),
          attachments: z
            .array(
              z.object({
                name: z.string().min(1).max(200),
                sizeBytes: z.number().int().min(0).max(20_000_000),
                mimeType: z.string().max(120),
                sha256: z.string().min(6).max(128),
              })
            )
            .max(10)
            .default([]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await getActiveSettings();
        const db = await getDb();
        if (!db || !settings) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "DB unavailable" });
        }

        const jobRows = await db
          .select()
          .from(jobPostings)
          .where(eq(jobPostings.id, input.jobId))
          .limit(1);
        const job = jobRows[0];
        if (!job) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Selected position not found." });
        }

        // Deduplicate attachments by SHA-256 hash
        const seen = new Set<string>();
        const uniqueAttachments: AttachmentMeta[] = [];
        let duplicatesRemoved = 0;
        for (const att of input.attachments) {
          if (seen.has(att.sha256)) {
            duplicatesRemoved += 1;
            continue;
          }
          seen.add(att.sha256);
          uniqueAttachments.push(att);
        }

        // Public preview safeguard: anonymous demo submissions validate and deduplicate
        // client-side attachment metadata without writing guest rows to the live preview DB
        // or touching File Storage.
        if (settings.mode === "demo" && !ctx.user) {
          return {
            id: 0,
            attachmentsSaved: uniqueAttachments.length,
            duplicatesRemoved,
          };
        }

        const [result] = await db.insert(jobApplications).values({
          region: settings.mode === "production" ? "all" : settings.activeRegion,
          jobId: job.id,
          jobSlug: job.slug,
          jobTitle: job.title,
          applicantName: input.applicantName.trim(),
          applicantEmail: input.applicantEmail.trim(),
          location: input.location.trim(),
          portfolioUrl: input.portfolioUrl.trim(),
          coverNote: input.coverNote.trim(),
          attachmentsJson: JSON.stringify(uniqueAttachments),
          status: "new",
          isSample: false,
        });

        // Fire optional webhook notification without failing submission if unreachable
        if (settings.notificationWebhookUrl.trim()) {
          fetch(settings.notificationWebhookUrl.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              event: "application.submitted",
              company: settings.companyName,
              jobTitle: job.title,
              applicantName: input.applicantName.trim(),
              attachmentsCount: uniqueAttachments.length,
            }),
          }).catch(() => {});
        }

        return {
          id: result.insertId,
          attachmentsSaved: uniqueAttachments.length,
          duplicatesRemoved,
        };
      }),

    list: publicProcedure.query(async ({ ctx }) => {
      const settings = await getActiveSettings();
      const db = await getDb();
      if (!db || !settings) return [];
      const isAdmin = Boolean(ctx.user && ctx.user.role === "admin");
      const effectiveRegion =
        settings.mode === "demo" && !isAdmin
          ? resolveDemoRegionFromRequest(ctx.req.headers.cookie, settings.activeRegion)
          : settings.activeRegion;
      const rows = await db
        .select()
        .from(jobApplications)
        .where(
          settings.mode === "production"
            ? eq(jobApplications.isSample, false)
            : or(
                eq(jobApplications.region, effectiveRegion),
                eq(jobApplications.region, "all")
              )
        )
        .orderBy(desc(jobApplications.createdAt));

      return rows.map((row) => ({
        ...row,
        attachments: JSON.parse(row.attachmentsJson || "[]") as AttachmentMeta[],
      }));
    }),

    updateStage: publicProcedure
      .input(
        z.object({
          id: z.number().int(),
          status: z.enum(["new", "screening", "interview", "offer", "archived"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db
          .update(jobApplications)
          .set({ status: input.status })
          .where(eq(jobApplications.id, input.id));
        return { ok: true, id: input.id, status: input.status };
      }),
  }),

  inquiries: router({
    submit: publicProcedure
      .input(
        z.object({
          senderName: z.string().min(2).max(140),
          senderEmail: z.string().email().max(320),
          companyName: z.string().max(160).default(""),
          topic: z.string().min(2).max(80),
          location: z.string().max(160).default(""),
          message: z.string().min(10).max(4000),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await getActiveSettings();
        const db = await getDb();
        if (!db || !settings) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        // Public preview safeguard: avoid polluting the live preview DB with anonymous guest submissions.
        if (settings.mode === "demo" && !ctx.user) {
          return {
            id: 0,
            slaHours: settings.responseSlaHours,
          };
        }

        const [result] = await db.insert(contactInquiries).values({
          senderName: input.senderName.trim(),
          senderEmail: input.senderEmail.trim(),
          companyName: input.companyName.trim(),
          topic: input.topic.trim(),
          location: input.location.trim(),
          message: input.message.trim(),
          status: "new",
        });

        return {
          id: result.insertId,
          slaHours: settings.responseSlaHours,
        };
      }),

    list: publicProcedure.query(async () => {
      await ensureSeeded();
      const db = await getDb();
      if (!db) return [];
      return db
        .select()
        .from(contactInquiries)
        .orderBy(desc(contactInquiries.createdAt));
    }),

    updateStatus: publicProcedure
      .input(
        z.object({
          id: z.number().int(),
          status: z.enum(["new", "replied", "archived"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db
          .update(contactInquiries)
          .set({ status: input.status })
          .where(eq(contactInquiries.id, input.id));
        return { ok: true };
      }),
  }),

  admin: router({
    upsertService: publicProcedure
      .input(
        z.object({
          id: z.number().int().optional(),
          title: z.string().min(2).max(160),
          summary: z.string().min(10).max(1000),
          deliverables: z.array(z.string().min(1)).min(1).max(8),
          turnaround: z.string().min(2).max(80),
          relatedCaseSlug: z.string().max(120).default(""),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        if (input.id) {
          await db
            .update(services)
            .set({
              title: input.title.trim(),
              summary: input.summary.trim(),
              deliverablesJson: JSON.stringify(input.deliverables),
              turnaround: input.turnaround.trim(),
              relatedCaseSlug: input.relatedCaseSlug.trim(),
              customized: true,
            })
            .where(eq(services.id, input.id));
          return { ok: true, id: input.id };
        }

        const [res] = await db.insert(services).values({
          region: settings.mode === "production" ? "all" : settings.activeRegion,
          sortOrder: 10,
          slug: `${slugify(input.title)}-${Date.now().toString(36).slice(-3)}`,
          title: input.title.trim(),
          summary: input.summary.trim(),
          deliverablesJson: JSON.stringify(input.deliverables),
          turnaround: input.turnaround.trim(),
          relatedCaseSlug: input.relatedCaseSlug.trim(),
          isSample: false,
          customized: true,
        });
        return { ok: true, id: res.insertId };
      }),

    deleteService: publicProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(services).where(eq(services.id, input.id));
        return { ok: true };
      }),

    upsertCaseStudy: publicProcedure
      .input(
        z.object({
          id: z.number().int().optional(),
          clientName: z.string().min(2).max(160),
          industry: z.string().min(2).max(120),
          title: z.string().min(4).max(180),
          problem: z.string().min(10).max(2000),
          execution: z.string().min(10).max(2000),
          primaryMetricCount: z.string().min(2).max(120),
          secondaryMetricPct: z.string().min(2).max(120),
          outcomeSummary: z.string().min(10).max(1000),
          imageUrl: z.string().max(512).default(SITE_MEDIA_ASSETS.caseOperations.url),
          imageProvenance: z.enum(["ai_generated", "original", "reference"]).default("original"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        if (input.id) {
          await db
            .update(caseStudies)
            .set({
              clientName: input.clientName.trim(),
              industry: input.industry.trim(),
              title: input.title.trim(),
              problem: input.problem.trim(),
              execution: input.execution.trim(),
              primaryMetricCount: input.primaryMetricCount.trim(),
              secondaryMetricPct: input.secondaryMetricPct.trim(),
              outcomeSummary: input.outcomeSummary.trim(),
              imageUrl: input.imageUrl,
              imageProvenance: input.imageProvenance,
              customized: true,
            })
            .where(eq(caseStudies.id, input.id));
          return { ok: true, id: input.id };
        }

        const slug = `${slugify(input.clientName)}-${Date.now().toString(36).slice(-4)}`;
        const [res] = await db.insert(caseStudies).values({
          region: settings.mode === "production" ? "all" : settings.activeRegion,
          slug,
          clientName: input.clientName.trim(),
          industry: input.industry.trim(),
          title: input.title.trim(),
          problem: input.problem.trim(),
          execution: input.execution.trim(),
          primaryMetricCount: input.primaryMetricCount.trim(),
          secondaryMetricPct: input.secondaryMetricPct.trim(),
          outcomeSummary: input.outcomeSummary.trim(),
          imageUrl: input.imageUrl || SITE_MEDIA_ASSETS.caseOperations.url,
          imageProvenance: input.imageProvenance,
          imageSourceNote:
            input.imageProvenance === "original"
              ? "Original client project photography supplied by workspace admin."
              : "Editorial visual asset.",
          publishedAt: new Date().toISOString().slice(0, 10),
          isSample: false,
          customized: true,
        });
        return { ok: true, id: res.insertId, slug };
      }),

    deleteCaseStudy: publicProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(caseStudies).where(eq(caseStudies.id, input.id));
        return { ok: true };
      }),

    upsertJob: publicProcedure
      .input(
        z.object({
          id: z.number().int().optional(),
          title: z.string().min(3).max(160),
          department: z.string().min(2).max(100),
          location: z.string().min(2).max(140),
          employmentType: z.string().min(2).max(64),
          workMode: z.string().min(2).max(64).default("Hybrid"),
          compensationRange: z.string().min(2).max(120),
          hiringTrack: z.string().max(80).default("Experienced"),
          summary: z.string().min(10).max(2000),
          responsibilities: z.array(z.string().min(1)).min(1).max(10),
          requirements: z.array(z.string().min(1)).min(1).max(10),
          status: z.enum(["open", "paused", "closed"]).default("open"),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        if (input.id) {
          await db
            .update(jobPostings)
            .set({
              title: input.title.trim(),
              department: input.department.trim(),
              location: input.location.trim(),
              employmentType: input.employmentType.trim(),
              workMode: input.workMode.trim(),
              compensationRange: input.compensationRange.trim(),
              hiringTrack: input.hiringTrack.trim(),
              summary: input.summary.trim(),
              responsibilitiesJson: JSON.stringify(input.responsibilities),
              requirementsJson: JSON.stringify(input.requirements),
              status: input.status,
              customized: true,
            })
            .where(eq(jobPostings.id, input.id));
          return { ok: true, id: input.id };
        }

        const slug = `${slugify(input.title)}-${Date.now().toString(36).slice(-4)}`;
        const [res] = await db.insert(jobPostings).values({
          region: settings.mode === "production" ? "all" : settings.activeRegion,
          slug,
          title: input.title.trim(),
          department: input.department.trim(),
          location: input.location.trim(),
          employmentType: input.employmentType.trim(),
          workMode: input.workMode.trim(),
          compensationRange: input.compensationRange.trim(),
          hiringTrack: input.hiringTrack.trim(),
          summary: input.summary.trim(),
          responsibilitiesJson: JSON.stringify(input.responsibilities),
          requirementsJson: JSON.stringify(input.requirements),
          status: input.status,
          publishedAt: new Date().toISOString().slice(0, 10),
          isSample: false,
          customized: true,
        });
        return { ok: true, id: res.insertId, slug };
      }),

    deleteJob: publicProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(jobPostings).where(eq(jobPostings.id, input.id));
        return { ok: true };
      }),

    publishNews: publicProcedure
      .input(
        z.object({
          category: z.string().min(2).max(64),
          title: z.string().min(4).max(180),
          summary: z.string().min(10).max(1000),
          body: z.string().min(10).max(5000),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        const slug = `${slugify(input.title)}-${Date.now().toString(36).slice(-4)}`;
        const [res] = await db.insert(companyNews).values({
          region: settings.mode === "production" ? "all" : settings.activeRegion,
          slug,
          category: input.category.trim(),
          title: input.title.trim(),
          summary: input.summary.trim(),
          body: input.body.trim(),
          publishedAt: new Date().toISOString().slice(0, 10),
          isSample: false,
          customized: true,
        });
        return { ok: true, id: res.insertId, slug };
      }),

    deleteNews: publicProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
        await db.delete(companyNews).where(eq(companyNews.id, input.id));
        return { ok: true };
      }),

    bulkImportJobs: publicProcedure
      .input(
        z.object({
          items: z
            .array(
              z.object({
                title: z.string().min(2).max(160),
                department: z.string().default("Engineering"),
                location: z.string().default("Remote"),
                employmentType: z.string().default("Full-time"),
                compensationRange: z.string().default("Competitive"),
                summary: z.string().default("Open position imported via batch upload."),
              })
            )
            .min(1)
            .max(50),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const settings = await assertCanManageWorkspace(ctx.user);
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const existingJobs = await db.select({ title: jobPostings.title, location: jobPostings.location }).from(jobPostings);
        const existingKeys = new Set(
          existingJobs.map((j) => `${j.title.toLowerCase()}::${j.location.toLowerCase()}`)
        );

        let importedCount = 0;
        let skippedDuplicatesCount = 0;
        const today = new Date().toISOString().slice(0, 10);

        for (const item of input.items) {
          const dedupeKey = `${item.title.trim().toLowerCase()}::${item.location.trim().toLowerCase()}`;
          if (existingKeys.has(dedupeKey)) {
            skippedDuplicatesCount += 1;
            continue;
          }
          existingKeys.add(dedupeKey);
          await db.insert(jobPostings).values({
            region: settings.mode === "production" ? "all" : settings.activeRegion,
            slug: `${slugify(item.title)}-${Math.random().toString(36).slice(2, 6)}`,
            title: item.title.trim(),
            department: item.department.trim() || "Engineering",
            location: item.location.trim() || settings.headquarters,
            employmentType: item.employmentType.trim() || "Full-time",
            workMode: "Hybrid",
            compensationRange: item.compensationRange.trim() || "Competitive",
            hiringTrack: "Experienced",
            summary: item.summary.trim(),
            responsibilitiesJson: JSON.stringify([
              "Execute role deliverables with clear documentation",
            ]),
            requirementsJson: JSON.stringify([
              "Relevant industry experience",
            ]),
            status: "open",
            publishedAt: today,
            isSample: false,
            customized: true,
          });
          importedCount += 1;
        }

        return { importedCount, skippedDuplicatesCount };
      }),
  }),
});

export type AppRouter = typeof appRouter;
