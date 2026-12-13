import React, { useMemo, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  Copy,
  Play,
  PlugsConnected,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

const TOOL_CATALOG = [
  {
    name: "list_job_postings",
    desc: "List open, paused, or closed job postings for the active workspace.",
    sampleArgs: { status: "open" },
  },
  {
    name: "summarize_new_applicants",
    desc: "Summarize candidate counts and recent applications across all 4 pipeline stages.",
    sampleArgs: { stage: "all" },
  },
  {
    name: "create_job_posting",
    desc: "Publish a new open position directly to the Hiring Hub.",
    sampleArgs: null,
  },
  {
    name: "update_job_posting",
    desc: "Update compensation, location, summary, or status of an existing role by slug.",
    sampleArgs: null,
  },
  {
    name: "publish_company_update",
    desc: "Publish an official company update or press release to /news.",
    sampleArgs: null,
  },
  {
    name: "update_case_study",
    desc: "Update a verified client case study's raw count or percentage outcomes.",
    sampleArgs: null,
  },
];

export default function McpConnect() {
  const { t } = useLocale();
  const utils = trpc.useUtils();
  const workspaceQuery = trpc.workspace.get.useQuery();
  const apiKey = workspaceQuery.data?.settings?.mcpApiKey || "ch_mcp_loading";

  const [copied, setCopied] = useState(false);
  const [testOutput, setTestOutput] = useState<string>("");
  const [testingTool, setTestingTool] = useState<string | null>(null);

  const rotateMutation = trpc.workspace.rotateMcpKey.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      toast.success("MCP API key rotated.");
    },
  });

  const endpointUrl = useMemo(() => {
    if (typeof window === "undefined") return "/api/mcp";
    return `${window.location.origin}/api/mcp`;
  }, []);

  const mcpJsonConfig = useMemo(
    () =>
      JSON.stringify(
        {
          mcpServers: {
            "corporate-hiring-hub": {
              transport: "streamable-http",
              url: endpointUrl,
              headers: {
                Authorization: `Bearer ${apiKey}`,
              },
            },
          },
        },
        null,
        2
      ),
    [endpointUrl, apiKey]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mcpJsonConfig);
      setCopied(true);
      toast.success(t.mcpCopiedBtn);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Copy failed. Select the JSON block manually.");
    }
  };

  const runLiveToolTest = async (
    toolName: string,
    args: Record<string, unknown>
  ) => {
    setTestingTool(toolName);
    setTestOutput("");
    try {
      const resp = await fetch("/api/mcp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: toolName, arguments: args },
        }),
      });
      const json = await resp.json();
      setTestOutput(JSON.stringify(json, null, 2));
    } catch (err) {
      setTestOutput(String(err));
    } finally {
      setTestingTool(null);
    }
  };

  const steps = [
    t.mcpStep1,
    t.mcpStep2,
    t.mcpStep3,
    t.mcpStep4,
    t.mcpStep5,
  ];

  return (
    <Layout pageTitle="Let Manus Use It For Me | MCP Connector Setup">
      <section className="border-b border-[#E2E8F0] bg-white py-12">
        <div className="swiss-container">
          <div className="flex items-center gap-2 font-mono text-xs text-[#1D4ED8]">
            <PlugsConnected size={16} weight="bold" />
            <span>MCP JSON-RPC 2.0 · /api/mcp</span>
          </div>
          <h1 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
            {t.mcpHeading}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#475569]">{t.mcpSub}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="swiss-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Step-by-Step Visual Guide */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {t.mcpGuideHeading}
              </h2>
              <ol className="mt-5 space-y-4">
                {steps.map((text, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] font-mono text-xs font-bold text-[#1D4ED8]">
                      {idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#334155]">{text}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-[6px] border border-[#E2E8F0] bg-[#F8F9FA] p-3.5 font-mono text-xs text-[#334155]">
                Manus → Connectors → Add → Custom → Paste JSON
              </div>
            </div>
          </div>

          {/* Right: One-Click Copyable JSON & Live Tools */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8F9FA] px-5 py-3">
                <span className="font-mono text-xs font-semibold text-[#0F172A]">
                  manus-mcp-connector.json
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={rotateMutation.isPending}
                    onClick={() => rotateMutation.mutate()}
                    className="swiss-btn-secondary py-1.5 text-xs"
                  >
                    <ArrowsClockwise size={14} weight="bold" />
                    <span>{t.mcpRotateKeyBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="swiss-btn-primary py-1.5 text-xs"
                  >
                    {copied ? (
                      <Check size={14} weight="bold" />
                    ) : (
                      <Copy size={14} weight="bold" />
                    )}
                    <span>{copied ? t.mcpCopiedBtn : t.mcpCopyJsonBtn}</span>
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto bg-[#0F172A] p-5 font-mono text-xs leading-relaxed text-[#E2E8F0]">
                {mcpJsonConfig}
              </pre>
            </div>

            {/* Available MCP Tools + Live Test */}
            <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-lg font-bold text-[#0F172A]">
                {t.mcpToolsHeading}
              </h2>
              <div className="mt-4 divide-y divide-[#E2E8F0]">
                {TOOL_CATALOG.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569]">{tool.desc}</p>
                    </div>
                    {tool.sampleArgs && (
                      <button
                        type="button"
                        disabled={testingTool === tool.name}
                        onClick={() =>
                          runLiveToolTest(tool.name, tool.sampleArgs!)
                        }
                        className="swiss-btn-secondary shrink-0 py-1.5 text-xs"
                      >
                        <Play size={13} weight="bold" />
                        <span>{t.mcpTestToolBtn}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {testOutput && (
                <div className="mt-4 overflow-hidden rounded-[6px] border border-[#E2E8F0]">
                  <div className="bg-[#F8F9FA] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#475569]">
                    Live POST /api/mcp response
                  </div>
                  <pre className="max-h-64 overflow-auto bg-[#0F172A] p-3.5 font-mono text-[11px] text-[#E2E8F0]">
                    {testOutput}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
