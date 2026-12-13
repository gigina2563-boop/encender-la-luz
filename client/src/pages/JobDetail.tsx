import React, { useState } from "react";
import { ArrowLeft, Check, MapPin } from "@phosphor-icons/react";
import { Link, useParams } from "wouter";
import { Layout } from "@/components/Layout";
import { JobApplyModal } from "@/components/JobApplyModal";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";
import NotFound from "./NotFound";

export default function JobDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t, term, sampleOverride } = useLocale();
  const [applyOpen, setApplyOpen] = useState(false);

  const query = trpc.content.jobBySlug.useQuery(
    { slug: slug || "" },
    { retry: false }
  );

  if (query.isLoading) {
    return (
      <Layout>
        <div className="swiss-container py-16">
          <div className="h-8 w-64 animate-pulse rounded bg-[#E2E8F0]" />
          <div className="mt-4 h-48 w-full animate-pulse rounded bg-[#E2E8F0]" />
        </div>
      </Layout>
    );
  }

  if (query.error?.data?.code === "NOT_FOUND" || !query.data) {
    return <NotFound />;
  }

  const job = query.data;
  const ov = sampleOverride(job.sampleKey, job.customized);
  const title = ov?.title ?? job.title;
  const summary = ov?.summary ?? job.summary;

  return (
    <Layout pageTitle={`${title.slice(0, 42)} | Hiring Hub`}>
      <article className="py-12">
        <div className="swiss-container max-w-4xl">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>{t.navCareers}</span>
          </Link>

          <div className="mt-6 rounded-[8px] border border-[#E2E8F0] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-[4px] bg-[#EFF6FF] px-2 py-0.5 font-semibold text-[#1D4ED8]">
                {term(job.department)}
              </span>
              <span className="rounded-[4px] bg-[#F1F5F9] px-2 py-0.5 text-[#334155]">
                {term(job.employmentType)}
              </span>
              <span className="rounded-[4px] bg-[#F1F5F9] px-2 py-0.5 text-[#334155]">
                {term(job.workMode)}
              </span>
              <span className="inline-flex items-center gap-1 text-[#475569]">
                <MapPin size={13} />
                {job.location}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-bold text-[#0F172A] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 font-mono text-sm font-semibold text-[#1D4ED8]">
              {job.compensationRange}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {summary}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="swiss-btn-primary"
              >
                {t.ctaApply}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-8 md:grid-cols-2">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  {t.responsibilitiesHeading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {job.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[#1D4ED8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  {t.requirementsHeading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {job.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[#1D4ED8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </article>

      <JobApplyModal
        job={
          applyOpen
            ? {
                id: job.id,
                title,
                location: job.location,
                department: term(job.department),
              }
            : null
        }
        onClose={() => setApplyOpen(false)}
      />
    </Layout>
  );
}
