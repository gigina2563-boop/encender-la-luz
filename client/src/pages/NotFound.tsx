import React, { useEffect } from "react";
import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { useLocale } from "@/i18n/LocaleContext";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

// Render for unknown routes and for items the server confirmed missing (e.g. `/page/:id`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  const { t } = useLocale();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <Layout pageTitle="Page Not Found (404) | Corporate Website & Hiring Hub">
      <section className="py-24">
        <div className="swiss-container max-w-xl text-center">
          <p className="font-mono text-sm font-bold text-[#1D4ED8]">HTTP 404</p>
          <h1 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
            {t.notFoundHeading}
          </h1>
          <p className="mt-3 text-base text-[#475569]">{t.notFoundDesc}</p>
          <div className="mt-8">
            <Link href="/" className="swiss-btn-primary">
              <ArrowLeft size={16} weight="bold" />
              <span>{t.returnHomeBtn}</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
