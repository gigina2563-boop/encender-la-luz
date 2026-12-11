import React from "react";
import { Layout } from "@/components/Layout";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

export default function News() {
  const { t, term, sampleOverride } = useLocale();
  const contentQuery = trpc.content.overview.useQuery();
  const newsItems = contentQuery.data?.news ?? [];

  return (
    <Layout pageTitle="Company Updates & Press Releases | Newsroom">
      <section className="bg-[#FFFFFF] pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="swiss-container">
          <span className="swiss-index">04 · UPDATES</span>
          <h1 className="editorial-display mt-3 max-w-4xl text-4xl font-bold text-[#0F172A] sm:text-5xl lg:text-6xl">
            {t.sec04Heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {t.sec04Sub}
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] pb-20">
        <div className="swiss-container">
          <div className="divide-y divide-[#E2E8F0] border-t border-[#0F172A]">
            {newsItems.map((item) => {
              const ov = sampleOverride(item.sampleKey, item.customized);
              return (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-3">
                    <time className="block font-mono text-xs text-[#64748B]">
                      {item.publishedAt}
                    </time>
                    <p className="mt-1.5 font-mono text-xs font-semibold text-[#1D4ED8]">
                      {term(item.category)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                      {item.isSample
                        ? t.dataSourceSampleBadge
                        : t.dataSourceLiveBadge}
                    </p>
                  </div>
                  <div className="lg:col-span-9">
                    <h2 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
                      {ov?.title ?? item.title}
                    </h2>
                    <p className="mt-2.5 text-base font-medium leading-relaxed text-[#334155]">
                      {ov?.summary ?? item.summary}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {item.body}
                    </p>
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
