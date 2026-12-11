import React from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { Link, useParams } from "wouter";
import { Layout } from "@/components/Layout";
import { ProvenanceTag } from "@/components/MediaProvenanceModal";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";
import NotFound from "./NotFound";

export default function CaseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t, sampleOverride } = useLocale();

  const query = trpc.content.caseBySlug.useQuery(
    { slug: slug || "" },
    { retry: false }
  );

  if (query.isLoading) {
    return (
      <Layout>
        <div className="swiss-container py-16">
          <div className="h-8 w-64 animate-pulse rounded bg-[#E2E8F0]" />
          <div className="mt-4 h-64 w-full animate-pulse rounded bg-[#E2E8F0]" />
        </div>
      </Layout>
    );
  }

  if (query.error?.data?.code === "NOT_FOUND" || !query.data) {
    return <NotFound />;
  }

  const item = query.data;
  const ov = sampleOverride(item.sampleKey, item.customized);
  const title = ov?.title ?? item.title;

  return (
    <Layout pageTitle={`${item.clientName.slice(0, 36)} Case Study | Outcomes`}>
      <article className="py-12">
        <div className="swiss-container max-w-4xl">
          <Link
            href="/cases"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>{t.navCases}</span>
          </Link>

          <div className="mt-6 overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white">
            <div className="relative">
              <img
                src={item.imageUrl}
                alt={title}
                className="h-72 w-full object-cover sm:h-96"
              />
              <div className="absolute bottom-3 left-3">
                <ProvenanceTag provenance={item.imageProvenance} />
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-[#475569]">
                {item.clientName} · {item.industry} · {item.publishedAt}
              </p>
              <h1 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-4xl">
                {title}
              </h1>

              <div className="mt-6 rounded-[8px] border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                <p className="font-mono text-xs font-semibold text-[#1E3A8A]">
                  {t.caseOutcomeLabel}
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-[#1D4ED8] sm:text-2xl">
                  {ov?.primaryMetricCount ?? item.primaryMetricCount}{" "}
                  <span className="text-base font-medium text-[#1E3A8A]">
                    ({ov?.secondaryMetricPct ?? item.secondaryMetricPct})
                  </span>
                </p>
                <p className="mt-2 text-sm text-[#1E3A8A]">
                  {ov?.outcomeSummary ?? item.outcomeSummary}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-8 md:grid-cols-2">
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    {t.caseProblemLabel}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.problem}
                  </p>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    {t.caseExecutionLabel}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.execution}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                <p className="font-mono text-xs text-[#64748B]">
                  {item.imageSourceNote}
                </p>
                <Link href="/contact" className="swiss-btn-primary">
                  <span>{t.ctaContact}</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
