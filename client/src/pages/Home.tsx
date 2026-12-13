import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "@phosphor-icons/react";
import { Link } from "wouter";
import { SITE_MEDIA_ASSETS, type RegionCode } from "../../../shared/types";
import { Layout } from "@/components/Layout";
import { ProvenanceTag } from "@/components/MediaProvenanceModal";
import { JobApplyModal } from "@/components/JobApplyModal";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { t, term, sampleOverride, regionProfile } = useLocale();
  const [heroMode, setHeroMode] = useState<"client" | "hiring">("client");
  const [applyJob, setApplyJob] = useState<{
    id: number;
    title: string;
    location: string;
    department: string;
  } | null>(null);

  const workspaceQuery = trpc.workspace.get.useQuery();
  const contentQuery = trpc.content.overview.useQuery();

  const settings = workspaceQuery.data?.settings;
  const activeRegion: RegionCode = settings?.activeRegion ?? "us";
  const isDemo = (settings?.mode ?? "demo") === "demo";
  const localizedRegion = regionProfile(activeRegion);

  const services = contentQuery.data?.services ?? [];
  const caseStudies = contentQuery.data?.caseStudies ?? [];
  const openJobs = (contentQuery.data?.jobs ?? []).filter(
    (j) => j.status === "open"
  );
  const interviews = contentQuery.data?.interviews ?? [];
  const news = contentQuery.data?.news ?? [];

  const featuredCase = caseStudies[0];
  const secondaryCases = caseStudies.slice(1, 3);
  const spotlightInterview = interviews[0];

  const companyName = isDemo
    ? localizedRegion.companyName
    : settings?.companyName || t.siteTitle;
  const companyTagline = isDemo
    ? localizedRegion.companyTagline
    : settings?.companyTagline || "";
  const headquarters = isDemo
    ? localizedRegion.headquarters
    : settings?.headquarters || "";

  return (
    <Layout pageTitle="Corporate Website & Hiring Hub | Responsive Company Site">
      {/* FULL-WIDTH TYPOGRAPHIC EDITORIAL STATEMENT HERO (Braintrust / Midday / Claude Architecture) */}
      <section className="bg-[#FFFFFF] pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="swiss-container">
          <div className="max-w-5xl">
            <h1 className="editorial-display text-[2.35rem] font-bold text-[#0F172A] sm:text-6xl lg:text-[4.5rem]">
              {t.heroH1}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-xl sm:leading-relaxed">
              {t.heroSubtext}
            </p>
          </div>

          {/* Clean Action Pair + Inline Hairline Mode Switcher */}
          <div className="mt-8 flex flex-col justify-between gap-6 sm:mt-10 lg:flex-row lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/careers" className="swiss-btn-primary">
                <span>{t.ctaExploreRoles}</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link href="/contact" className="swiss-btn-secondary">
                <span>{t.ctaContact}</span>
              </Link>
            </div>

            {/* Minimalist Hairline Underlined Switcher (no chunky card container) */}
            <div
              role="tablist"
              aria-label="Hero mode switcher"
              className="flex items-center gap-6 border-b border-[#E2E8F0]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === "client"}
                onClick={() => setHeroMode("client")}
                className={`relative pb-2.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  heroMode === "client"
                    ? "text-[#0F172A]"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {t.heroTabClient}
                {heroMode === "client" && (
                  <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-[#1D4ED8]" />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === "hiring"}
                onClick={() => setHeroMode("hiring")}
                className={`relative pb-2.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  heroMode === "hiring"
                    ? "text-[#0F172A]"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {t.heroTabHiring}{" "}
                <span className="font-mono text-[#1D4ED8]">
                  ({openJobs.length})
                </span>
                {heroMode === "hiring" && (
                  <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-[#1D4ED8]" />
                )}
              </button>
            </div>
          </div>

          {/* Inline Editorial Mode Drawer (borderless hairline reveal when toggled to Open Positions) */}
          {heroMode === "hiring" && (
            <div className="mt-8 border-t border-[#0F172A]">
              <div className="divide-y divide-[#E2E8F0]">
                {openJobs.slice(0, 4).map((job) => {
                  const ov = sampleOverride(job.sampleKey, job.customized);
                  const jobTitle = ov?.title ?? job.title;
                  return (
                    <div
                      key={job.id}
                      className="editorial-row flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center sm:px-2"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/careers/${job.slug}`}
                          className="text-sm font-semibold text-[#0F172A] hover:text-[#1D4ED8] sm:text-base"
                        >
                          {jobTitle}
                        </Link>
                        <p className="mt-0.5 font-mono text-xs text-[#64748B]">
                          {term(job.department)} · {job.location} ·{" "}
                          {term(job.employmentType)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#0F172A]">
                          {job.compensationRange}
                        </span>
                        <Link
                          href={`/careers/${job.slug}`}
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
                        >
                          <span>{t.heroViewRole}</span>
                          <ArrowUpRight size={13} weight="bold" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end border-t border-[#E2E8F0] pt-3">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>
                    {t.heroAllRolesLink} ({openJobs.length})
                  </span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* EDGE-TO-EDGE FULL-BLEED ARCHITECTURAL PHOTOGRAPH BAND */}
      <section className="border-t border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="relative w-full overflow-hidden">
          <img
            src={SITE_MEDIA_ASSETS.heroOffice.url}
            alt={SITE_MEDIA_ASSETS.heroOffice.title}
            width={1600}
            height={900}
            className="h-[260px] w-full object-cover object-center sm:h-[400px] lg:h-[500px]"
          />
        </div>
        <div className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
          <div className="swiss-container flex flex-wrap items-center justify-between gap-3 py-3 text-xs text-[#475569]">
            <div className="flex min-w-0 items-center gap-2">
              <MapPin
                size={14}
                weight="bold"
                className="shrink-0 text-[#1D4ED8]"
              />
              <span className="truncate font-medium text-[#0F172A]">
                {companyName}
              </span>
              <span className="hidden text-[#CBD5E1] sm:inline">—</span>
              <span className="hidden truncate sm:inline">{headquarters}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[11px] text-[#64748B] md:inline">
                {isDemo ? localizedRegion.industryLabel : "Enterprise"}
              </span>
              <ProvenanceTag provenance={SITE_MEDIA_ASSETS.heroOffice.provenance} />
            </div>
          </div>
        </div>
      </section>

      {/* STARK HORIZONTAL HAIRLINE METRIC STRIP (Claude-inspired, borderless tabular clarity) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="swiss-container">
          <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="py-7 pr-4 sm:py-9 sm:pr-6">
              <p className="font-mono text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                {settings?.foundedYear ?? 2019}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                {t.heroFounded}
              </p>
            </div>
            <div className="py-7 pl-4 sm:px-6 sm:py-9">
              <p className="font-mono text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                {settings?.teamSize ?? 84}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                {t.heroTeamSize}
              </p>
            </div>
            <div className="py-7 pr-4 sm:px-6 sm:py-9">
              <p className="font-mono text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                {settings?.responseSlaHours ?? 24}h
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                {t.heroSla}
              </p>
            </div>
            <div className="py-7 pl-4 sm:py-9 sm:pl-6">
              <p className="font-mono text-3xl font-semibold tracking-tight text-[#1D4ED8] sm:text-4xl">
                {openJobs.length}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                {t.heroTabHiring}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: WHAT WE DELIVER (Borderless Full-Width Architectural Index Rows — Zero Card Grid) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-20 lg:py-24">
        <div className="swiss-container">
          <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="swiss-index">01 · CAPABILITIES</span>
              <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.sec01Heading}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                {companyTagline || t.sec01Sub}
              </p>
            </div>
          </div>

          <div className="border-t border-[#0F172A]">
            {services.map((srv, idx) => {
              const ov = sampleOverride(srv.sampleKey, srv.customized);
              const deliverables = ov?.deliverables ?? srv.deliverables;
              return (
                <article
                  key={srv.id}
                  className="editorial-row grid grid-cols-1 gap-5 border-b border-[#E2E8F0] py-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-2"
                >
                  <div className="flex items-baseline justify-between lg:col-span-2 lg:block">
                    <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                      01.{idx + 1}
                    </span>
                    <p className="font-mono text-xs text-[#64748B] lg:mt-2">
                      {ov?.turnaround ?? srv.turnaround}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="text-xl font-bold text-[#0F172A]">
                      {ov?.title ?? srv.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {ov?.summary ?? srv.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {t.deliverablesLabel}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#334155]">
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center lg:col-span-2 lg:justify-end">
                    {srv.relatedCaseSlug && (
                      <Link
                        href={`/cases/${srv.relatedCaseSlug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        <span>{t.readRelatedCase}</span>
                        <ArrowUpRight size={14} weight="bold" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02: VERIFIED CLIENT WORK (Editorial Feature Spread + Hairline Ledger) */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
        <div className="swiss-container">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
            <div className="max-w-2xl">
              <span className="swiss-index">02 · CLIENT OUTCOMES</span>
              <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.sec02Heading}
              </h2>
            </div>
            <Link
              href="/cases"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>{t.caseAllLink}</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>

          {/* Lead Case Study — Unboxed Asymmetric Editorial Spread */}
          {featuredCase &&
            (() => {
              const ov = sampleOverride(
                featuredCase.sampleKey,
                featuredCase.customized
              );
              return (
                <div className="grid grid-cols-1 gap-8 border-t border-[#0F172A] pt-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-6">
                    <div className="relative overflow-hidden border border-[#E2E8F0] bg-white">
                      <img
                        src={featuredCase.imageUrl}
                        alt={ov?.title ?? featuredCase.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono">
                        {featuredCase.clientName} · {featuredCase.industry}
                      </span>
                      <ProvenanceTag provenance={featuredCase.imageProvenance} />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <h3 className="text-2xl font-bold leading-snug text-[#0F172A] sm:text-3xl">
                        <Link
                          href={`/cases/${featuredCase.slug}`}
                          className="hover:text-[#1D4ED8]"
                        >
                          {ov?.title ?? featuredCase.title}
                        </Link>
                      </h3>

                      {/* Raw count first, percentage second — stark typographic callout */}
                      <div className="mt-6 border-t border-b border-[#CBD5E1] py-5">
                        <p className="font-mono text-2xl font-semibold tracking-tight text-[#1D4ED8] sm:text-3xl">
                          {ov?.primaryMetricCount ??
                            featuredCase.primaryMetricCount}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#475569]">
                          {ov?.secondaryMetricPct ??
                            featuredCase.secondaryMetricPct}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                            {t.caseProblemLabel}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                            {featuredCase.problem}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                            {t.caseExecutionLabel}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                            {featuredCase.execution}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8">
                      <Link
                        href={`/cases/${featuredCase.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#1D4ED8]"
                      >
                        <span>{t.caseReadFull}</span>
                        <ArrowRight size={15} weight="bold" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* Secondary Cases — Hairline Index Ledger */}
          {secondaryCases.length > 0 && (
            <div className="mt-14 border-t border-[#CBD5E1]">
              {secondaryCases.map((item) => {
                const ov = sampleOverride(item.sampleKey, item.customized);
                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-1 gap-4 border-b border-[#E2E8F0] py-6 transition-colors hover:bg-white/70 lg:grid-cols-12 lg:items-baseline lg:px-2"
                  >
                    <div className="lg:col-span-3">
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {item.clientName}
                      </p>
                      <p className="font-mono text-xs text-[#64748B]">
                        {item.industry}
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <h3 className="text-base font-bold text-[#0F172A]">
                        <Link
                          href={`/cases/${item.slug}`}
                          className="hover:text-[#1D4ED8]"
                        >
                          {ov?.title ?? item.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        {ov?.outcomeSummary ?? item.outcomeSummary}
                      </p>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="font-mono text-sm font-semibold text-[#1D4ED8]">
                        {ov?.primaryMetricCount ?? item.primaryMetricCount}
                      </p>
                      <p className="font-mono text-xs text-[#64748B]">
                        ({ov?.secondaryMetricPct ?? item.secondaryMetricPct})
                      </p>
                    </div>
                    <div className="lg:col-span-1 lg:text-right">
                      <Link
                        href={`/cases/${item.slug}`}
                        aria-label={t.caseReadFull}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0F172A] hover:text-[#1D4ED8]"
                      >
                        <ArrowUpRight size={16} weight="bold" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 03: HIRING HUB (Wellfound / Linear Hairline Index Table + Editorial Quote Spread) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-20 lg:py-24">
        <div className="swiss-container">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
            <div className="max-w-2xl">
              <span className="swiss-index">03 · HIRING HUB</span>
              <h2 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.sec03Heading}
              </h2>
              <p className="mt-2 text-base text-[#475569]">{t.sec03Sub}</p>
            </div>
            <Link href="/careers" className="swiss-btn-primary">
              <span>
                {t.ctaExploreRoles} ({openJobs.length})
              </span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>

          {/* Borderless Swiss/Wellfound Hairline Index Table */}
          <div className="border-t border-[#0F172A]">
            <div className="hidden grid-cols-12 border-b border-[#E2E8F0] py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] lg:grid lg:px-2">
              <span className="col-span-5">Role</span>
              <span className="col-span-2">{t.filterDepartment}</span>
              <span className="col-span-2">{t.filterLocation}</span>
              <span className="col-span-2">Compensation</span>
              <span className="col-span-1 text-right">Action</span>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {openJobs.slice(0, 6).map((job) => {
                const ov = sampleOverride(job.sampleKey, job.customized);
                const title = ov?.title ?? job.title;
                return (
                  <div
                    key={job.id}
                    className="editorial-row grid grid-cols-1 items-center gap-3 py-5 lg:grid-cols-12 lg:px-2"
                  >
                    <div className="lg:col-span-5">
                      <Link
                        href={`/careers/${job.slug}`}
                        className="text-base font-semibold text-[#1D4ED8] hover:underline"
                      >
                        {title}
                      </Link>
                      <p className="mt-0.5 font-mono text-xs text-[#64748B] lg:hidden">
                        {term(job.department)} · {job.location} ·{" "}
                        {job.compensationRange}
                      </p>
                    </div>
                    <div className="hidden text-sm text-[#334155] lg:col-span-2 lg:block">
                      {term(job.department)}
                    </div>
                    <div className="hidden text-sm text-[#475569] lg:col-span-2 lg:block">
                      {job.location}
                    </div>
                    <div className="hidden font-mono text-xs text-[#0F172A] lg:col-span-2 lg:block">
                      {job.compensationRange}
                    </div>
                    <div className="flex items-center justify-between lg:col-span-1 lg:justify-end">
                      <span className="font-mono text-xs text-[#64748B] lg:hidden">
                        {term(job.employmentType)}
                      </span>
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
                        className="rounded-[4px] border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                      >
                        {t.ctaApply}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Unboxed Editorial Team Spotlight Strip */}
          {spotlightInterview &&
            (() => {
              const ov = sampleOverride(
                spotlightInterview.sampleKey,
                spotlightInterview.customized
              );
              return (
                <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-[#E2E8F0] pt-14 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="relative overflow-hidden border border-[#E2E8F0]">
                      <img
                        src={spotlightInterview.portraitUrl}
                        alt={spotlightInterview.employeeName}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover object-top"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono">
                        {spotlightInterview.employeeName}
                      </span>
                      <ProvenanceTag
                        provenance={spotlightInterview.imageProvenance}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-8 lg:pl-6">
                    <p className="swiss-index text-[#1D4ED8]">
                      {t.interviewsHeading}
                    </p>
                    <blockquote className="mt-4 border-l-2 border-[#1D4ED8] pl-6 text-xl font-medium leading-snug text-[#0F172A] sm:text-2xl">
                      “{ov?.quote ?? spotlightInterview.quote}”
                    </blockquote>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">
                          {spotlightInterview.employeeName}
                        </p>
                        <p className="font-mono text-xs text-[#64748B]">
                          {ov?.roleTitle ?? spotlightInterview.roleTitle} ·{" "}
                          {ov?.tenure ?? spotlightInterview.tenure}
                        </p>
                      </div>
                      <Link
                        href="/careers#interviews"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                      >
                        <span>{t.dayScheduleLabel}</span>
                        <ArrowRight size={14} weight="bold" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })()}
        </div>
      </section>

      {/* SECTION 04: COMPANY UPDATES LEDGER & DIRECT CONTACT STATEMENT */}
      <section className="bg-[#FFFFFF] py-20 lg:py-24">
        <div className="swiss-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left 7 cols: Hairline Company Updates Ledger */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 pb-6">
                <div>
                  <span className="swiss-index">04 · UPDATES</span>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                    {t.sec04Heading}
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>{t.allUpdatesLink}</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>

              <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {news.slice(0, 3).map((item) => {
                  const ov = sampleOverride(item.sampleKey, item.customized);
                  return (
                    <article key={item.id} className="py-5">
                      <div className="flex items-center gap-3 font-mono text-xs text-[#64748B]">
                        <time>{item.publishedAt}</time>
                        <span>/</span>
                        <span className="text-[#1D4ED8]">
                          {term(item.category)}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-[#0F172A]">
                        {ov?.title ?? item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        {ov?.summary ?? item.summary}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right 5 cols: Stark Editorial Contact Block */}
            <div className="flex flex-col justify-between border-t border-[#0F172A] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-[#E2E8F0] lg:pt-0 lg:pl-12">
              <div>
                <span className="swiss-index">DIRECT INQUIRY</span>
                <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  {t.contactHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {t.contactSub}
                </p>
                <p className="mt-4 font-mono text-xs text-[#0F172A]">
                  {t.slaGuaranteeNote}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="swiss-btn-cobalt">
                  <span>{t.ctaContact}</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <Link href="/mcp" className="swiss-btn-secondary">
                  <span>{t.navMcp}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JobApplyModal job={applyJob} onClose={() => setApplyJob(null)} />
    </Layout>
  );
}
