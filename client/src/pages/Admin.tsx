import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  FileText,
  PauseCircle,
  PlayCircle,
  Plus,
  Trash,
  UploadSimple,
} from "@phosphor-icons/react";
import { toast } from "sonner";
import { Link } from "wouter";
import {
  APPLICATION_STAGES,
  type ApplicationStage,
} from "../../../shared/types";
import { Layout } from "@/components/Layout";
import { LocationPicker } from "@/components/LocationPicker";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

type AdminTab =
  | "pipeline"
  | "jobs"
  | "cases"
  | "services"
  | "inquiries"
  | "settings";

export default function Admin() {
  const { t, term } = useLocale();
  const utils = trpc.useUtils();
  const batchFileInputRef = useRef<HTMLInputElement | null>(null);

  const initialTab = (() => {
    if (typeof window === "undefined") return "pipeline";
    const param = new URLSearchParams(window.location.search).get("tab");
    if (
      param === "jobs" ||
      param === "cases" ||
      param === "services" ||
      param === "inquiries" ||
      param === "settings"
    ) {
      return param;
    }
    return "pipeline";
  })() as AdminTab;

  const [tab, setTab] = useState<AdminTab>(initialTab);

  const workspaceQuery = trpc.workspace.get.useQuery();
  const contentQuery = trpc.content.overview.useQuery();
  const appsQuery = trpc.applications.list.useQuery();
  const inquiriesQuery = trpc.inquiries.list.useQuery();

  const settings = workspaceQuery.data?.settings;
  const applications = appsQuery.data ?? [];
  const jobs = contentQuery.data?.jobs ?? [];
  const cases = contentQuery.data?.caseStudies ?? [];
  const servicesList = contentQuery.data?.services ?? [];
  const inquiries = inquiriesQuery.data ?? [];

  // Role creation state
  const [newJobTitle, setNewJobTitle] = useState("");
  const [newJobDept, setNewJobDept] = useState("Engineering");
  const [newJobLoc, setNewJobLoc] = useState("Austin, TX / Hybrid");
  const [newJobComp, setNewJobComp] = useState("$145,000 – $175,000 USD");
  const [newJobSummary, setNewJobSummary] = useState("");

  // Case study creation state
  const [newCaseClient, setNewCaseClient] = useState("");
  const [newCaseIndustry, setNewCaseIndustry] = useState("");
  const [newCaseTitle, setNewCaseTitle] = useState("");
  const [newCaseCount, setNewCaseCount] = useState("");
  const [newCasePct, setNewCasePct] = useState("");
  const [newCaseProblem, setNewCaseProblem] = useState("");
  const [newCaseExecution, setNewCaseExecution] = useState("");

  // Service creation state
  const [newSrvTitle, setNewSrvTitle] = useState("");
  const [newSrvTurnaround, setNewSrvTurnaround] = useState("6–8 weeks");
  const [newSrvSummary, setNewSrvSummary] = useState("");

  // Settings form state
  const [companyName, setCompanyName] = useState("");
  const [companyTagline, setCompanyTagline] = useState("");
  const [headquarters, setHeadquarters] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [autoDigestEnabled, setAutoDigestEnabled] = useState(true);

  useEffect(() => {
    if (settings) {
      setCompanyName(settings.companyName);
      setCompanyTagline(settings.companyTagline);
      setHeadquarters(settings.headquarters);
      setContactEmail(settings.contactEmail);
      setWebhookUrl(settings.notificationWebhookUrl);
      setAlertEmail(settings.notificationEmailRecipient);
      setAutoDigestEnabled(settings.autoDigestEnabled);
    }
  }, [settings]);

  const moveStageMutation = trpc.applications.updateStage.useMutation({
    onSuccess: () => {
      utils.applications.list.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const upsertJobMutation = trpc.admin.upsertJob.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      setNewJobTitle("");
      setNewJobSummary("");
      toast.success("Open role published.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteJobMutation = trpc.admin.deleteJob.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      toast.success("Role removed.");
    },
    onError: (err) => toast.error(err.message),
  });

  const bulkImportMutation = trpc.admin.bulkImportJobs.useMutation({
    onSuccess: (res) => {
      utils.content.overview.invalidate();
      toast.success(
        `Imported ${res.importedCount} role(s). ${res.skippedDuplicatesCount} duplicate(s) skipped.`
      );
    },
    onError: (err) => toast.error(err.message),
  });

  const upsertCaseMutation = trpc.admin.upsertCaseStudy.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      setNewCaseClient("");
      setNewCaseIndustry("");
      setNewCaseTitle("");
      setNewCaseCount("");
      setNewCasePct("");
      setNewCaseProblem("");
      setNewCaseExecution("");
      toast.success("Case study published.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteCaseMutation = trpc.admin.deleteCaseStudy.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      toast.success("Case study removed.");
    },
    onError: (err) => toast.error(err.message),
  });

  const upsertServiceMutation = trpc.admin.upsertService.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      setNewSrvTitle("");
      setNewSrvSummary("");
      toast.success("Service pillar saved.");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteServiceMutation = trpc.admin.deleteService.useMutation({
    onSuccess: () => {
      utils.content.overview.invalidate();
      toast.success("Service pillar removed.");
    },
    onError: (err) => toast.error(err.message),
  });

  const updateInquiryMutation = trpc.inquiries.updateStatus.useMutation({
    onSuccess: () => {
      utils.inquiries.list.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateProfileMutation = trpc.workspace.updateProfile.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      toast.success(t.settingsSavedToast);
    },
    onError: (err) => toast.error(err.message),
  });

  const updateNotifMutation = trpc.workspace.updateNotifications.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      toast.success(t.settingsSavedToast);
    },
    onError: (err) => toast.error(err.message),
  });

  const restoreDemoMutation = trpc.workspace.restoreDemo.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      utils.content.overview.invalidate();
      utils.applications.list.invalidate();
      toast.success("Sample presets restored.");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleBatchImportFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const collected: Array<{
      title: string;
      department: string;
      location: string;
      employmentType: string;
      compensationRange: string;
      summary: string;
    }> = [];

    for (const file of Array.from(fileList)) {
      const text = await file.text();
      if (file.name.endsWith(".json")) {
        try {
          const parsed = JSON.parse(text);
          const arr = Array.isArray(parsed) ? parsed : [parsed];
          for (const row of arr) {
            if (row && typeof row.title === "string") {
              collected.push({
                title: row.title,
                department: String(row.department || "Engineering"),
                location: String(row.location || "Remote"),
                employmentType: String(row.employmentType || "Full-time"),
                compensationRange: String(row.compensationRange || "Competitive"),
                summary: String(
                  row.summary || "Imported role from batch JSON file."
                ),
              });
            }
          }
        } catch {
          toast.error(`Invalid JSON format in ${file.name}`);
        }
      } else {
        // Basic CSV parser: title,department,location,employmentType,compensationRange
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        for (let i = 0; i < lines.length; i++) {
          const cols = lines[i].split(",").map((c) => c.trim());
          if (i === 0 && cols[0].toLowerCase() === "title") continue;
          if (cols[0] && cols[0].length >= 2) {
            collected.push({
              title: cols[0],
              department: cols[1] || "Engineering",
              location: cols[2] || "Remote",
              employmentType: cols[3] || "Full-time",
              compensationRange: cols[4] || "Competitive",
              summary: cols[5] || "Imported role from batch CSV file.",
            });
          }
        }
      }
    }

    if (batchFileInputRef.current) batchFileInputRef.current.value = "";
    if (collected.length === 0) {
      toast.error("No valid role records found in uploaded files.");
      return;
    }
    bulkImportMutation.mutate({ items: collected.slice(0, 50) });
  };

  const stageLabel = (stage: ApplicationStage) => {
    switch (stage) {
      case "new":
        return t.stageNew;
      case "screening":
        return t.stageScreening;
      case "interview":
        return t.stageInterview;
      case "offer":
        return t.stageOffer;
      default:
        return stage;
    }
  };

  const tabs: Array<{ id: AdminTab; label: string; count?: number }> = [
    { id: "pipeline", label: t.adminTabPipeline, count: applications.length },
    { id: "jobs", label: t.adminTabJobs, count: jobs.length },
    { id: "cases", label: t.adminTabCases, count: cases.length },
    { id: "services", label: t.adminTabServices, count: servicesList.length },
    { id: "inquiries", label: t.adminTabInquiries, count: inquiries.length },
    { id: "settings", label: t.adminTabSettings },
  ];

  return (
    <Layout pageTitle="Admin Workspace | Corporate Website & Hiring Hub">
      <section className="border-b border-[#E2E8F0] bg-white py-10">
        <div className="swiss-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="swiss-index">WORKSPACE ADMIN</span>
              <h1 className="mt-1.5 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                {t.adminHeading}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#475569]">
                {t.adminSub}
              </p>
            </div>
            {settings?.mode === "production" && (
              <button
                type="button"
                disabled={restoreDemoMutation.isPending}
                onClick={() => restoreDemoMutation.mutate()}
                className="swiss-btn-secondary text-xs"
              >
                {t.restoreDemoBtn}
              </button>
            )}
          </div>

          {/* Admin Tabs */}
          <div className="mt-6 flex gap-1.5 overflow-x-auto pb-1">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-[6px] border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-[#E2E8F0] bg-[#F8F9FA] text-[#334155] hover:border-[#0F172A]"
                }`}
              >
                <span>{item.label}</span>
                {typeof item.count === "number" && (
                  <span
                    className={`rounded-[4px] px-1.5 py-0.5 font-mono text-[11px] ${
                      tab === item.id
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#475569]"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="swiss-container">
          {/* TAB 1: APPLICANT PIPELINE KANBAN (New -> Screening -> Interview -> Offer) */}
          {tab === "pipeline" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
              {APPLICATION_STAGES.map((stage) => {
                const colApps = applications.filter((a) => a.status === stage);
                const pct =
                  applications.length > 0
                    ? Math.round((colApps.length / applications.length) * 100)
                    : 0;
                return (
                  <div
                    key={stage}
                    className="flex flex-col rounded-[8px] border border-[#E2E8F0] bg-white"
                  >
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8F9FA] px-4 py-3">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {stageLabel(stage)}
                      </span>
                      {/* Raw count first, percentage second */}
                      <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                        {colApps.length}{" "}
                        <span className="font-normal text-[#64748B]">({pct}%)</span>
                      </span>
                    </div>

                    <div className="flex-1 space-y-3 p-3">
                      {colApps.length === 0 ? (
                        <p className="py-6 text-center text-xs text-[#64748B]">
                          0
                        </p>
                      ) : (
                        colApps.map((app) => (
                          <div
                            key={app.id}
                            className="rounded-[6px] border border-[#E2E8F0] bg-[#F8F9FA] p-3.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-bold text-[#0F172A]">
                                  {app.applicantName}
                                </p>
                                <p className="font-mono text-[11px] text-[#475569]">
                                  {app.jobTitle}
                                </p>
                              </div>
                              <span className="shrink-0 rounded-[4px] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#475569]">
                                {app.isSample
                                  ? t.dataSourceSampleBadge
                                  : t.dataSourceLiveBadge}
                              </span>
                            </div>

                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                              {app.coverNote}
                            </p>

                            {app.attachments.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {app.attachments.map((att) => (
                                  <span
                                    key={att.sha256}
                                    className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 font-mono text-[10px] text-[#334155]"
                                  >
                                    <FileText size={11} className="text-[#1D4ED8]" />
                                    {att.name}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Original source link for informed judgment */}
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2.5">
                              <Link
                                href={`/careers/${app.jobSlug}`}
                                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline"
                              >
                                <span>{t.viewOriginalSource}</span>
                                <ArrowUpRight size={12} weight="bold" />
                              </Link>
                              <select
                                aria-label={`${t.moveToStage} for ${app.applicantName}`}
                                value={app.status}
                                disabled={moveStageMutation.isPending}
                                onChange={(e) =>
                                  moveStageMutation.mutate({
                                    id: app.id,
                                    status: e.target.value as ApplicationStage,
                                  })
                                }
                                className="rounded-[4px] border border-[#CBD5E1] bg-white px-2 py-1 text-[11px] font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                              >
                                {APPLICATION_STAGES.map((st) => (
                                  <option key={st} value={st}>
                                    {stageLabel(st)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: OPEN ROLES + MULTI-FILE BATCH IMPORT */}
          {tab === "jobs" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newJobTitle.trim().length < 3 || newJobSummary.trim().length < 10) {
                      toast.error("Enter a role title and summary (10+ characters).");
                      return;
                    }
                    upsertJobMutation.mutate({
                      title: newJobTitle,
                      department: newJobDept,
                      location: newJobLoc,
                      employmentType: "Full-time",
                      workMode: "Hybrid",
                      compensationRange: newJobComp,
                      summary: newJobSummary,
                      responsibilities: [
                        "Own production architecture and quarterly delivery milestones",
                        "Document technical specifications clearly for cross-functional peers",
                      ],
                      requirements: [
                        "4+ years of verified industry experience",
                        "Clear written and verbal communication",
                      ],
                      status: "open",
                    });
                  }}
                  className="space-y-3.5 rounded-[8px] border border-[#E2E8F0] bg-white p-5"
                >
                  <h2 className="text-base font-bold text-[#0F172A]">
                    {t.addRoleBtn}
                  </h2>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      Role title
                    </label>
                    <input
                      type="text"
                      value={newJobTitle}
                      onChange={(e) => setNewJobTitle(e.target.value)}
                      placeholder="Senior Data Platform Engineer"
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-[#0F172A]">
                        {t.filterDepartment}
                      </label>
                      <input
                        type="text"
                        value={newJobDept}
                        onChange={(e) => setNewJobDept(e.target.value)}
                        className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-[#0F172A]">
                        {t.filterLocation}
                      </label>
                      <input
                        type="text"
                        value={newJobLoc}
                        onChange={(e) => setNewJobLoc(e.target.value)}
                        className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      Compensation range
                    </label>
                    <input
                      type="text"
                      value={newJobComp}
                      onChange={(e) => setNewJobComp(e.target.value)}
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      Role summary
                    </label>
                    <textarea
                      rows={3}
                      value={newJobSummary}
                      onChange={(e) => setNewJobSummary(e.target.value)}
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={upsertJobMutation.isPending}
                    className="swiss-btn-primary w-full"
                  >
                    <Plus size={15} weight="bold" />
                    <span>{t.addRoleBtn}</span>
                  </button>
                </form>

                {/* Multi-file batch import with deduplication */}
                <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-5">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {t.bulkImportBtn}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {t.bulkImportHelper}
                  </p>
                  <input
                    ref={batchFileInputRef}
                    type="file"
                    multiple
                    accept=".json,.csv"
                    onChange={(e) => handleBatchImportFiles(e.target.files)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={bulkImportMutation.isPending}
                    onClick={() => batchFileInputRef.current?.click()}
                    className="swiss-btn-secondary mt-3 w-full text-xs"
                  >
                    <UploadSimple size={15} weight="bold" />
                    <span>{t.bulkImportBtn}</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white lg:col-span-7">
                <div className="divide-y divide-[#E2E8F0]">
                  {jobs.map((job) => (
                    <div
                      key={job.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/careers/${job.slug}`}
                            className="truncate text-sm font-bold text-[#0F172A] hover:text-[#1D4ED8]"
                          >
                            {job.title}
                          </Link>
                          <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[10px] text-[#475569]">
                            {job.isSample
                              ? t.dataSourceSampleBadge
                              : t.dataSourceLiveBadge}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-[#475569]">
                          {term(job.department)} · {job.location} · {job.status}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteJobMutation.mutate({ id: job.id })}
                        aria-label={`Delete ${job.title}`}
                        className="rounded p-1.5 text-[#475569] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CASE STUDIES */}
          {tab === "cases" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCaseClient.trim() || !newCaseTitle.trim() || !newCaseCount.trim()) {
                    toast.error("Fill in client name, headline, and raw metric count.");
                    return;
                  }
                  upsertCaseMutation.mutate({
                    clientName: newCaseClient,
                    industry: newCaseIndustry || "Enterprise",
                    title: newCaseTitle,
                    primaryMetricCount: newCaseCount,
                    secondaryMetricPct: newCasePct || "25% faster",
                    problem: newCaseProblem || "Operational bottleneck across distributed teams.",
                    execution: newCaseExecution || "Implemented automated telemetry and unified reporting.",
                    outcomeSummary: `${newCaseCount} (${newCasePct || "25% faster"}).`,
                    imageProvenance: "original",
                  });
                }}
                className="space-y-3 rounded-[8px] border border-[#E2E8F0] bg-white p-5 lg:col-span-5"
              >
                <h2 className="text-base font-bold text-[#0F172A]">
                  {t.addCaseBtn}
                </h2>
                <input
                  type="text"
                  placeholder="Client name"
                  value={newCaseClient}
                  onChange={(e) => setNewCaseClient(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Industry"
                  value={newCaseIndustry}
                  onChange={(e) => setNewCaseIndustry(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Case study headline"
                  value={newCaseTitle}
                  onChange={(e) => setNewCaseTitle(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Raw count (e.g. 24 sites)"
                    value={newCaseCount}
                    onChange={(e) => setNewCaseCount(e.target.value)}
                    className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Percentage (e.g. 34% faster)"
                    value={newCasePct}
                    onChange={(e) => setNewCasePct(e.target.value)}
                    className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Problem"
                  value={newCaseProblem}
                  onChange={(e) => setNewCaseProblem(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Execution"
                  value={newCaseExecution}
                  onChange={(e) => setNewCaseExecution(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <button type="submit" className="swiss-btn-primary w-full">
                  <Plus size={15} weight="bold" />
                  <span>{t.addCaseBtn}</span>
                </button>
              </form>

              <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white lg:col-span-7">
                {cases.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-4 p-4"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/cases/${c.slug}`}
                        className="block truncate text-sm font-bold text-[#0F172A] hover:text-[#1D4ED8]"
                      >
                        {c.title}
                      </Link>
                      <p className="font-mono text-xs text-[#475569]">
                        {c.clientName} · {c.primaryMetricCount} ({c.secondaryMetricPct})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCaseMutation.mutate({ id: c.id })}
                      aria-label={`Delete ${c.title}`}
                      className="rounded p-1.5 text-[#475569] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {tab === "services" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newSrvTitle.trim().length < 2 || newSrvSummary.trim().length < 10) {
                    toast.error("Enter service title and description.");
                    return;
                  }
                  upsertServiceMutation.mutate({
                    title: newSrvTitle,
                    summary: newSrvSummary,
                    turnaround: newSrvTurnaround,
                    deliverables: [
                      "Architecture discovery and written specification",
                      "Production rollout with operational handover",
                    ],
                  });
                }}
                className="space-y-3 rounded-[8px] border border-[#E2E8F0] bg-white p-5 lg:col-span-5"
              >
                <h2 className="text-base font-bold text-[#0F172A]">
                  {t.addServiceBtn}
                </h2>
                <input
                  type="text"
                  placeholder="Service pillar title"
                  value={newSrvTitle}
                  onChange={(e) => setNewSrvTitle(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Turnaround (e.g. 6–8 weeks)"
                  value={newSrvTurnaround}
                  onChange={(e) => setNewSrvTurnaround(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="Concrete summary"
                  value={newSrvSummary}
                  onChange={(e) => setNewSrvSummary(e.target.value)}
                  className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <button type="submit" className="swiss-btn-primary w-full">
                  <Plus size={15} weight="bold" />
                  <span>{t.addServiceBtn}</span>
                </button>
              </form>

              <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white lg:col-span-7">
                {servicesList.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex items-center justify-between gap-4 p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">{srv.title}</p>
                      <p className="mt-0.5 text-xs text-[#475569]">{srv.summary}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#1D4ED8]">
                        {srv.turnaround}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteServiceMutation.mutate({ id: srv.id })}
                      aria-label={`Delete ${srv.title}`}
                      className="rounded p-1.5 text-[#475569] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: INQUIRIES */}
          {tab === "inquiries" && (
            <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">
                      {inq.senderName}{" "}
                      {inq.companyName && (
                        <span className="font-normal text-[#475569]">
                          · {inq.companyName}
                        </span>
                      )}
                    </p>
                    <p className="font-mono text-xs text-[#475569]">
                      {inq.senderEmail} · {inq.topic} · {inq.location}
                    </p>
                    <p className="mt-2 max-w-2xl text-sm text-[#334155]">
                      {inq.message}
                    </p>
                  </div>
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      updateInquiryMutation.mutate({
                        id: inq.id,
                        status: e.target.value as "new" | "replied" | "archived",
                      })
                    }
                    className="rounded-[6px] border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value="new">New</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: SETTINGS, AUTO-DIGEST STOP TOGGLE & NOTIFICATION SETUP GUIDE */}
          {tab === "settings" && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Company Profile & Scheduled Digest Control */}
              <div className="space-y-6 lg:col-span-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateProfileMutation.mutate({
                      companyName,
                      companyTagline,
                      headquarters,
                      contactEmail,
                    });
                  }}
                  className="space-y-4 rounded-[8px] border border-[#E2E8F0] bg-white p-6"
                >
                  <h2 className="text-base font-bold text-[#0F172A]">
                    Company Profile
                  </h2>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      {t.fieldCompany}
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={companyTagline}
                      onChange={(e) => setCompanyTagline(e.target.value)}
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      {t.fieldEmail}
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-[#0F172A]">
                      {t.heroHq}
                    </label>
                    <LocationPicker
                      id="admin-hq"
                      value={headquarters}
                      onChange={setHeadquarters}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="swiss-btn-primary"
                  >
                    {t.saveSettingsBtn}
                  </button>
                </form>

                {/* Scheduled Digest Control with explicit Stop Checking button */}
                <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A]">
                        {t.autoDigestTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#475569]">
                        {autoDigestEnabled
                          ? t.autoDigestRunning
                          : t.autoDigestStopped}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={updateNotifMutation.isPending}
                      onClick={() => {
                        const nextState = !autoDigestEnabled;
                        setAutoDigestEnabled(nextState);
                        updateNotifMutation.mutate({
                          notificationWebhookUrl: webhookUrl,
                          notificationEmailRecipient: alertEmail,
                          autoDigestEnabled: nextState,
                        });
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                        autoDigestEnabled
                          ? "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#B91C1C] hover:text-[#B91C1C]"
                          : "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                      }`}
                    >
                      {autoDigestEnabled ? (
                        <>
                          <PauseCircle size={15} weight="bold" />
                          <span>{t.autoDigestStopBtn}</span>
                        </>
                      ) : (
                        <>
                          <PlayCircle size={15} weight="bold" />
                          <span>{t.autoDigestResumeBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Step-by-Step External Notification Guide & Form */}
              <div id="notifications" className="lg:col-span-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateNotifMutation.mutate({
                      notificationWebhookUrl: webhookUrl,
                      notificationEmailRecipient: alertEmail,
                      autoDigestEnabled,
                    });
                  }}
                  className="space-y-4 rounded-[8px] border border-[#E2E8F0] bg-white p-6"
                >
                  <div className="flex items-center gap-2">
                    <Bell size={18} weight="bold" className="text-[#1D4ED8]" />
                    <h2 className="text-base font-bold text-[#0F172A]">
                      {t.notifGuideTitle}
                    </h2>
                  </div>

                  <ol className="space-y-2 rounded-[6px] border border-[#E2E8F0] bg-[#F8F9FA] p-4 text-xs leading-relaxed text-[#334155]">
                    <li>
                      <strong>Step 1:</strong> Open Slack App Directory → create or open an Incoming Webhook app for your hiring channel (e.g. <code>#hiring-alerts</code>), then copy the URL starting with <code>https://hooks.slack.com/services/...</code>.
                    </li>
                    <li>
                      <strong>Step 2:</strong> Paste that URL into <strong>{t.notifWebhookLabel}</strong> below, or enter your team inbox in <strong>{t.notifEmailLabel}</strong>.
                    </li>
                    <li>
                      <strong>Step 3:</strong> Click <strong>{t.saveSettingsBtn}</strong>. Once saved, the missing-configuration banner disappears automatically across all pages and new applications post immediately.
                    </li>
                  </ol>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="notif-webhook"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      {t.notifWebhookLabel}
                    </label>
                    <input
                      id="notif-webhook"
                      type="url"
                      value={webhookUrl}
                      onChange={(e) => setWebhookUrl(e.target.value)}
                      placeholder="https://hooks.slack.com/services/T00000000/B00000000/XXXX"
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="notif-email"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      {t.notifEmailLabel}
                    </label>
                    <input
                      id="notif-email"
                      type="email"
                      value={alertEmail}
                      onChange={(e) => setAlertEmail(e.target.value)}
                      placeholder="hiring-team@yourcompany.com"
                      className="w-full rounded-[6px] border border-[#CBD5E1] px-3 py-2 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={updateNotifMutation.isPending}
                    className="swiss-btn-primary"
                  >
                    {t.saveSettingsBtn}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
