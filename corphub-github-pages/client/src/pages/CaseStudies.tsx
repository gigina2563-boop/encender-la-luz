import React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { ProvenanceTag } from "@/components/MediaProvenanceModal";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

export default function CaseStudies() {
  const { t, sampleOverride } = useLocale();
  const contentQuery = trpc.content.overview.useQuery();
  const items = contentQuery.data?.caseStudies ?? [];

  return (
    <Layout pageTitle="Verified Client Case Studies | Measurable B2B Outcomes">
      <section className="bg-[#FFFFFF] pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="swiss-container">
          <span className="swiss-index">02 · CASE STUDIES</span>
          <h1 className="editorial-display mt-3 max-w-4xl text-4xl font-bold text-[#0F172A] sm:text-5xl lg:text-6xl">
            {t.sec02Heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.sec02Sub}
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] pb-20">
        <div className="swiss-container">
          <div className="divide-y divide-[#E2E8F0] border-t border-[#0F172A]">
            {items.map((item) => {
              const ov = sampleOverride(item.sampleKey, item.customized);
              return (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-5">
                    <div className="overflow-hidden border border-[#E2E8F0]">
                      <img
                        src={item.imageUrl}
                        alt={ov?.title ?? item.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono">
                        {item.clientName} · {item.industry}
                      </span>
                      <ProvenanceTag provenance={item.imageProvenance} />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <time className="font-mono text-xs text-[#64748B]">
                        {item.publishedAt}
                      </time>
                      <h2 className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                        <Link
                          href={`/cases/${item.slug}`}
                          className="hover:text-[#1D4ED8]"
                        >
                          {ov?.title ?? item.title}
                        </Link>
                      </h2>

                      <div className="mt-5 border-t border-b border-[#CBD5E1] py-4">
                        <p className="font-mono text-xl font-semibold text-[#1D4ED8] sm:text-2xl">
                          {ov?.primaryMetricCount ?? item.primaryMetricCount}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#475569]">
                          {ov?.secondaryMetricPct ?? item.secondaryMetricPct}
                        </p>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-6 text-sm sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                            {t.caseProblemLabel}
                          </p>
                          <p className="mt-1.5 leading-relaxed text-[#334155]">
                            {item.problem}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                            {t.caseExecutionLabel}
                          </p>
                          <p className="mt-1.5 leading-relaxed text-[#334155]">
                            {item.execution}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/cases/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#1D4ED8]"
                      >
                        <span>{t.caseReadFull}</span>
                        <ArrowRight size={15} weight="bold" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
