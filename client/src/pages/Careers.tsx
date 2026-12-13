import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "wouter";
import { SITE_MEDIA_ASSETS } from "../../../shared/types";
import { Layout } from "@/components/Layout";
import { JobApplyModal } from "@/components/JobApplyModal";
import { ProvenanceTag } from "@/components/MediaProvenanceModal";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

export default function Careers() {
  const { t, term, sampleOverride } = useLocale();
  const contentQuery = trpc.content.overview.useQuery();
  const allJobs = (contentQuery.data?.jobs ?? []).filter(
    (j) => j.status === "open"
  );
  const interviews = contentQuery.data?.interviews ?? [];

  const [deptFilter, setDeptFilter] = useState("all");
  const [locFilter, setLocFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [applyJob, setApplyJob] = useState<{
    id: number;
    title: string;
    location: string;
    department: string;
  } | null>(null);

  const departmentCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const job of allJobs) {
      map.set(job.department, (map.get(job.department) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [allJobs]);

  const locations = useMemo(
    () => Array.from(new Set(allJobs.map((j) => j.location))),
    [allJobs]
  );
  const empTypes = useMemo(
    () => Array.from(new Set(allJobs.map((j) => j.employmentType))),
    [allJobs]
  );

  const filteredJobs = useMemo(
    () =>
      allJobs.filter((job) => {
        if (deptFilter !== "all" && job.department !== deptFilter) return false;
        if (locFilter !== "all" && job.location !== locFilter) return false;
        if (typeFilter !== "all" && job.employmentType !== typeFilter)
          return false;
        return true;
      }),
    [allJobs, deptFilter, locFilter, typeFilter]
  );

  const hasFilters =
    deptFilter !== "all" || locFilter !== "all" || typeFilter !== "all";

  const hiringSteps = [
    { num: "01", title: t.step1Title, desc: t.step1Desc },
    { num: "02", title: t.step2Title, desc: t.step2Desc },
    { num: "03", title: t.step3Title, desc: t.step3Desc },
    { num: "04", title: t.step4Title, desc: t.step4Desc },
  ];

  return (
    <Layout pageTitle="Hiring Hub & Open Roles | Careers Page & Team Stories">
      {/* Full-Width Editorial Careers Statement */}
      <section className="bg-[#FFFFFF] pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="swiss-container">
          <span className="swiss-index">03 · HIRING HUB</span>
          <h1 className="editorial-display mt-3 max-w-4xl text-4xl font-bold text-[#0F172A] sm:text-5xl lg:text-6xl">
            {t.sec03Heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.sec03Sub}
          </p>

          {/* Wellfound-style Department Count Bar + Minimal Inline Filters */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-b border-[#E2E8F0] py-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <button
                type="button"
                onClick={() => setDeptFilter("all")}
                className={`transition-colors ${
                  deptFilter === "all"
                    ? "font-semibold text-[#1D4ED8] underline underline-offset-4"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                {t.filterAll}{" "}
                <span className="font-mono text-xs">({allJobs.length})</span>
              </button>
              {departmentCounts.map(([dept, count]) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDeptFilter(dept)}
                  className={`transition-colors ${
                    deptFilter === dept
                      ? "font-semibold text-[#1D4ED8] underline underline-offset-4"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {term(dept)}{" "}
                  <span className="font-mono text-xs">({count})</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label={t.filterLocation}
                value={locFilter}
                onChange={(e) => setLocFilter(e.target.value)}
                className="rounded-[4px] border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">
                  {t.filterLocation}: {t.filterAll}
                </option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>

              <select
                aria-label={t.filterType}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-[4px] border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value="all">
                  {t.filterType}: {t.filterAll}
                </option>
                {empTypes.map((et) => (
                  <option key={et} value={et}>
                    {term(et)}
                  </option>
                ))}
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setDeptFilter("all");
                    setLocFilter("all");
                    setTypeFilter("all");
                  }}
                  className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  {t.clearFilters}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Hairline-Ruled Open Roles Index Table */}
      <section className="bg-[#FFFFFF] pb-16">
        <div className="swiss-container">
          {contentQuery.isLoading ? (
            <div className="space-y-4 border-t border-[#E2E8F0] py-6">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-16 w-full animate-pulse bg-[#F8FAFC]"
                />
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="border-t border-b border-[#E2E8F0] py-14 text-center">
              <p className="text-sm text-[#475569]">{t.noRolesMatch}</p>
            </div>
          ) : (
            <div className="border-t border-[#0F172A]">
              <div className="hidden grid-cols-12 border-b border-[#E2E8F0] py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] lg:grid lg:px-2">
                <span className="col-span-5">Position</span>
                <span className="col-span-2">{t.filterDepartment}</span>
                <span className="col-span-2">{t.filterLocation}</span>
                <span className="col-span-3 text-right">
                  {filteredJobs.length} {t.openRolesFound}
                </span>
              </div>

              <div className="divide-y divide-[#E2E8F0]">
                {filteredJobs.map((job) => {
                  const ov = sampleOverride(job.sampleKey, job.customized);
                  const title = ov?.title ?? job.title;
                  const summary = ov?.summary ?? job.summary;
                  return (
                    <article
                      key={job.id}
                      className="editorial-row grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-center lg:px-2"
                    >
                      <div className="lg:col-span-5">
                        <h2 className="text-lg font-semibold text-[#1D4ED8]">
                          <Link
                            href={`/careers/${job.slug}`}
                            className="hover:underline"
                          >
                            {title}
                          </Link>
                        </h2>
                        <p className="mt-1 line-clamp-2 text-sm text-[#475569]">
                          {summary}
                        </p>
                        <p className="mt-2 font-mono text-xs text-[#0F172A]">
                          {term(job.employmentType)} · {term(job.workMode)} ·{" "}
                          {job.compensationRange}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-[#334155] lg:col-span-2 lg:block">
                        <span className="font-medium">
                          {term(job.department)}
                        </span>
                        <span className="block font-mono text-xs text-[#64748B]">
                          {term(job.hiringTrack)}
                        </span>
                      </div>

                      <div className="text-sm text-[#475569] lg:col-span-2">
                        {job.location}
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 lg:col-span-3 lg:justify-end">
                        <Link
                          href={`/careers/${job.slug}`}
                          className="swiss-btn-secondary py-2 text-xs"
                        >
                          <span>{t.heroViewRole}</span>
                          <ArrowUpRight size={13} weight="bold" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setApplyJob({
                              id: job.id,
                              title,
                              location: job.location,
                              department: term(job.department),
                            })
                          }
                          className="swiss-btn-primary py-2 text-xs"
                        >
                          {t.ctaApply}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Edge-to-Edge Team Collaboration Photograph Band */}
      <section className="border-t border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <img
          src={SITE_MEDIA_ASSETS.teamSession.url}
          alt={SITE_MEDIA_ASSETS.teamSession.title}
          loading="lazy"
          className="h-[240px] w-full object-cover sm:h-[340px] lg:h-[420px]"
        />
        <div className="border-t border-[#E2E8F0] bg-white">
          <div className="swiss-container flex items-center justify-between py-2.5 text-xs text-[#64748B]">
            <span className="font-mono">{SITE_MEDIA_ASSETS.teamSession.title}</span>
            <ProvenanceTag provenance={SITE_MEDIA_ASSETS.teamSession.provenance} />
          </div>
        </div>
      </section>

      {/* Day-in-the-Life Employee Interviews (Borderless Hairline Editorial Columns) */}
      <section
        id="interviews"
        className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-20"
      >
        <div className="swiss-container">
          <div className="max-w-2xl pb-10">
            <span className="swiss-index">TEAM STORIES</span>
            <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              {t.interviewsHeading}
            </h2>
            <p className="mt-2 text-base text-[#475569]">{t.interviewsSub}</p>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-[#0F172A]">
            {interviews.map((person) => {
              const ov = sampleOverride(person.sampleKey, person.customized);
              return (
                <article
                  key={person.id}
                  className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12"
                >
                  <div className="lg:col-span-3">
                    <div className="overflow-hidden border border-[#E2E8F0]">
                      <img
                        src={person.portraitUrl}
                        alt={person.employeeName}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono">
                        {term(person.department)}
                      </span>
                      <ProvenanceTag provenance={person.imageProvenance} />
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs text-[#1D4ED8]">
                      {ov?.tenure ?? person.tenure}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0F172A]">
                      {person.employeeName}
                    </h3>
                    <p className="text-sm font-medium text-[#475569]">
                      {ov?.roleTitle ?? person.roleTitle}
                    </p>
                    <blockquote className="mt-5 border-l-2 border-[#1D4ED8] pl-4 text-base font-medium leading-relaxed text-[#0F172A]">
                      “{ov?.quote ?? person.quote}”
                    </blockquote>
                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {person.storyBody}
                    </p>
                  </div>

                  <div className="border-t border-[#E2E8F0] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {t.dayScheduleLabel}
                    </p>
                    <ol className="mt-4 divide-y divide-[#F1F5F9]">
                      {person.daySchedule.map((entry) => (
                        <li
                          key={entry.time}
                          className="flex items-start gap-4 py-2.5 text-xs text-[#334155]"
                        >
                          <span className="w-12 shrink-0 font-mono font-semibold text-[#1D4ED8]">
                            {entry.time}
                          </span>
                          <span>{entry.activity}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Hiring Process Timeline (Borderless Top-Ruled Architectural Strip) */}
      <section className="bg-[#F8FAFC] py-20">
        <div className="swiss-container">
          <span className="swiss-index">PROCESS</span>
          <h2 className="mt-2 text-3xl font-bold text-[#0F172A]">
            {t.hiringTimelineHeading}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-4">
            {hiringSteps.map((step) => (
              <div key={step.num} className="border-t-2 border-[#0F172A] pt-5">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                  {step.num}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JobApplyModal job={applyJob} onClose={() => setApplyJob(null)} />
    </Layout>
  );
}
