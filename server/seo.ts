import { and, desc, eq, or } from "drizzle-orm";
import type { Express, Request } from "express";
import {
  caseStudies,
  companyNews,
  employeeInterviews,
  jobPostings,
  services,
} from "../drizzle/schema";
import { SITE_MEDIA_ASSETS } from "../shared/types";
import { getDb } from "./db";
import { ensureSeeded, getActiveSettings } from "./seedData";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getConfiguredPublicOrigin(): string | null {
  const candidate =
    process.env.PUBLIC_SITE_URL ||
    process.env.SITE_ORIGIN ||
    process.env.VITE_PUBLIC_ORIGIN ||
    "";
  const trimmed = candidate.trim().replace(/\/+$/, "");
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return null;
  if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(trimmed)) return null;
  return trimmed;
}

export interface SeoRoutePayload {
  status: number;
  title: string;
  description: string;
  keywords: string;
  ogType: "website" | "article";
  ogImage: string;
  noindex?: boolean;
  canonicalPath: string;
  jsonLd: Record<string, unknown>[];
  crawlerHtml: string;
}

const SSR_SHELL_CSS = `
.ssr-shell {
  min-height: 100vh;
  background: #FFFFFF;
  color: #0F172A;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
.ssr-shell *, .ssr-shell *::before, .ssr-shell *::after {
  box-sizing: border-box;
}
.ssr-shell a {
  color: inherit;
  text-decoration: none;
}
.ssr-shell ul, .ssr-shell ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
.ssr-shell h1, .ssr-shell h2, .ssr-shell h3, .ssr-shell p {
  margin: 0;
}
.ssr-shell .ssr-wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 20px;
}
.ssr-shell .ssr-header {
  position: sticky;
  top: 0;
  z-index: 30;
  min-height: 56px;
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid #E2E8F0;
}
.ssr-shell .ssr-header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 56px;
  padding-top: 10px;
  padding-bottom: 10px;
}
.ssr-shell .ssr-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #0F172A;
  white-space: nowrap;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ssr-shell .ssr-nav {
  order: 3;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  overflow-x: auto;
  padding-top: 8px;
  border-top: 1px solid #F1F5F9;
  scrollbar-width: none;
}
.ssr-shell .ssr-nav a {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 4px 0;
  font-size: 13px;
  font-weight: 500;
  color: #475569;
  white-space: nowrap;
  flex-shrink: 0;
}
.ssr-shell .ssr-nav a.ssr-active {
  color: #0F172A;
  font-weight: 600;
  box-shadow: inset 0 -2px 0 #1D4ED8;
}
.ssr-shell .ssr-lang-pill {
  order: 2;
  font-size: 12px;
  font-weight: 500;
  color: #334155;
  white-space: nowrap;
}
.ssr-shell .ssr-strip {
  border-bottom: 1px solid #E2E8F0;
  background: #F8FAFC;
  font-size: 11px;
  color: #475569;
}
.ssr-shell .ssr-strip-inner {
  min-height: 36px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 16px;
  padding-top: 8px;
  padding-bottom: 8px;
}
.ssr-shell .ssr-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #1D4ED8;
  margin-right: 6px;
  vertical-align: middle;
}
.ssr-shell .ssr-hero {
  padding: 48px 0 40px;
  background: #FFFFFF;
}
.ssr-shell .ssr-index {
  display: inline-block;
  font-family: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #64748B;
  margin-bottom: 10px;
}
.ssr-shell .ssr-h1 {
  max-width: 960px;
  font-size: clamp(2.15rem, 4.8vw, 4.35rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.04em;
  color: #0F172A;
}
.ssr-shell .ssr-sub {
  margin-top: 20px;
  max-width: 660px;
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  line-height: 1.6;
  color: #475569;
}
.ssr-shell .ssr-actions {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.ssr-shell .ssr-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #0F172A;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 600;
  padding: 11px 20px;
  border-radius: 4px;
}
.ssr-shell .ssr-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #FFFFFF;
  color: #0F172A;
  border: 1px solid #CBD5E1;
  font-size: 14px;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 4px;
}
.ssr-shell .ssr-band {
  border-top: 1px solid #E2E8F0;
  border-bottom: 1px solid #E2E8F0;
  background: #F8FAFC;
}
.ssr-shell .ssr-hero-img {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
  object-position: center;
}
.ssr-shell .ssr-caption {
  border-top: 1px solid #E2E8F0;
  background: #FFFFFF;
  padding: 10px 0;
  font-size: 12px;
  color: #475569;
}
.ssr-shell .ssr-caption-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}
.ssr-shell .ssr-metrics {
  border-bottom: 1px solid #E2E8F0;
  background: #FFFFFF;
}
.ssr-shell .ssr-metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.ssr-shell .ssr-metric-cell {
  padding: 24px 16px 24px 0;
  border-bottom: 1px solid #E2E8F0;
}
.ssr-shell .ssr-metric-val {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #0F172A;
}
.ssr-shell .ssr-metric-val-accent {
  color: #1D4ED8;
}
.ssr-shell .ssr-metric-label {
  margin-top: 6px;
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #64748B;
}
.ssr-shell .ssr-section {
  padding: 56px 0;
  border-bottom: 1px solid #E2E8F0;
  background: #FFFFFF;
}
.ssr-shell .ssr-section-alt {
  background: #F8FAFC;
}
.ssr-shell .ssr-h2 {
  font-size: clamp(1.5rem, 2.6vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #0F172A;
  margin-bottom: 24px;
}
.ssr-shell .ssr-list {
  border-top: 1px solid #0F172A;
}
.ssr-shell .ssr-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 20px 0;
  border-bottom: 1px solid #E2E8F0;
}
.ssr-shell .ssr-row-title {
  font-size: 16px;
  font-weight: 600;
  color: #1D4ED8;
}
.ssr-shell .ssr-row-title-ink {
  font-size: 17px;
  font-weight: 700;
  color: #0F172A;
}
.ssr-shell .ssr-row-meta {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 12px;
  color: #64748B;
}
.ssr-shell .ssr-row-copy {
  font-size: 14px;
  color: #475569;
  line-height: 1.6;
}
.ssr-shell .ssr-prose {
  max-width: 780px;
  display: grid;
  gap: 16px;
  font-size: 15px;
  color: #334155;
  line-height: 1.7;
}
.ssr-shell .ssr-bullet-list {
  display: grid;
  gap: 10px;
  margin-top: 12px;
}
.ssr-shell .ssr-bullet-list li {
  padding-left: 16px;
  position: relative;
  font-size: 14px;
  color: #334155;
}
.ssr-shell .ssr-bullet-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 9px;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: #1D4ED8;
}
.ssr-shell .ssr-footer {
  padding: 36px 0;
  background: #FFFFFF;
  font-size: 12px;
  color: #64748B;
}
.ssr-shell .ssr-footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}
@media (min-width: 640px) {
  .ssr-shell .ssr-wrap { padding: 0 32px; }
  .ssr-shell .ssr-hero { padding: 64px 0 52px; }
  .ssr-shell .ssr-hero-img { height: 400px; }
  .ssr-shell .ssr-metrics-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .ssr-shell .ssr-metric-cell {
    padding: 32px 24px;
    border-bottom: 0;
    border-right: 1px solid #E2E8F0;
  }
  .ssr-shell .ssr-metric-cell:first-child { padding-left: 0; }
  .ssr-shell .ssr-metric-cell:last-child { border-right: 0; }
  .ssr-shell .ssr-metric-val { font-size: 34px; }
}
@media (min-width: 1024px) {
  .ssr-shell .ssr-wrap { padding: 0 48px; }
  .ssr-shell .ssr-header-inner {
    flex-wrap: nowrap;
    height: 56px;
    padding-top: 0;
    padding-bottom: 0;
  }
  .ssr-shell .ssr-nav {
    order: 0;
    width: auto;
    height: 100%;
    gap: 24px;
    padding-top: 0;
    border-top: 0;
    overflow-x: visible;
  }
  .ssr-shell .ssr-nav a {
    height: 100%;
    padding: 0;
  }
  .ssr-shell .ssr-lang-pill {
    order: 0;
  }
  .ssr-shell .ssr-hero { padding: 76px 0 60px; }
  .ssr-shell .ssr-hero-img { height: 490px; }
  .ssr-shell .ssr-row-cols {
    grid-template-columns: 5fr 2fr 2fr 3fr;
    align-items: baseline;
    gap: 16px;
  }
  .ssr-shell .ssr-row-service {
    grid-template-columns: 2fr 4fr 6fr;
    align-items: start;
    gap: 24px;
  }
}
`;

function wrapStyledSsrShell(options: {
  companyName: string;
  headquarters: string;
  contactEmail: string;
  activePath: string;
  isProd: boolean;
  bodyHtml: string;
}): string {
  const {
    companyName,
    headquarters,
    contactEmail,
    activePath,
    isProd,
    bodyHtml,
  } = options;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/cases", label: "Case Studies" },
    { href: "/careers", label: "Hiring Hub" },
    { href: "/news", label: "Company Updates" },
    { href: "/contact", label: "Contact" },
    { href: "/admin", label: "Admin" },
    { href: "/mcp", label: "Let Manus use it for me" },
  ];

  const navHtml = navLinks
    .map((item) => {
      const isActive =
        item.href === "/"
          ? activePath === "/"
          : activePath.startsWith(item.href);
      return `<a href="${item.href}"${isActive ? ' class="ssr-active"' : ""}>${item.label}</a>`;
    })
    .join("");

  return `<style data-ssr-shell="true">${SSR_SHELL_CSS}</style>
<div class="ssr-shell" data-ssr-shell="true">
  <header class="ssr-header">
    <div class="ssr-wrap ssr-header-inner">
      <a href="/" class="ssr-brand">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="4" fill="#0F172A"></rect>
          <rect x="6" y="6" width="8" height="20" rx="1" fill="#FFFFFF"></rect>
          <rect x="17" y="6" width="9" height="9" rx="1" fill="#1D4ED8"></rect>
          <rect x="17" y="18" width="9" height="8" rx="1" fill="#FFFFFF"></rect>
        </svg>
        <span>${escapeHtml(companyName)}</span>
      </a>
      <nav class="ssr-nav" aria-label="Primary navigation">${navHtml}</nav>
      <span class="ssr-lang-pill">English</span>
    </div>
  </header>
  <div class="ssr-strip">
    <div class="ssr-wrap ssr-strip-inner">
      <span><span class="ssr-dot"></span>${isProd ? "Production Workspace" : "Demo Workspace | US · Austin / Japan · Tokyo / UAE · Dubai"}</span>
      <span>${escapeHtml(headquarters)}</span>
    </div>
  </div>
  <main>${bodyHtml}</main>
  <footer class="ssr-footer">
    <div class="ssr-wrap ssr-footer-inner">
      <span>${escapeHtml(companyName)} — ${escapeHtml(headquarters)}</span>
      <span>${escapeHtml(contactEmail)}</span>
    </div>
  </footer>
</div>`;
}

function buildOrganizationJsonLd(
  companyName: string,
  description: string,
  headquarters: string,
  contactEmail: string,
  origin: string | null
) {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyName,
    description,
    address: {
      "@type": "PostalAddress",
      streetAddress: headquarters,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: contactEmail,
      contactType: "customer service",
    },
  };
  if (origin) {
    org.url = origin;
  }
  return org;
}

function buildJobPostingJsonLd(
  job: typeof jobPostings.$inferSelect,
  companyName: string,
  origin: string | null
) {
  const empMap: Record<string, string> = {
    "Full-time": "FULL_TIME",
    "Part-time": "PART_TIME",
    Contract: "CONTRACTOR",
    Internship: "INTERN",
  };
  const payload: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    datePosted: job.publishedAt,
    employmentType: empMap[job.employmentType] || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: companyName,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
      },
    },
  };
  if (job.workMode.toLowerCase().includes("remote")) {
    payload.jobLocationType = "TELECOMMUTE";
  }
  if (origin) {
    payload.url = `${origin}/careers/${job.slug}`;
  }
  return payload;
}

/**
 * Resolves the exact HTTP status, SEO head tags, JSON-LD, and crawler-visible
 * styled initial HTML body for any incoming public or unknown route.
 */
export async function resolveSeoForRoute(
  pathname: string
): Promise<SeoRoutePayload> {
  const cleanPath = pathname.split("?")[0].replace(/\/+$/, "") || "/";
  await ensureSeeded();
  const db = await getDb();
  const settings = await getActiveSettings();
  const origin = getConfiguredPublicOrigin();

  const region = settings?.activeRegion ?? "us";
  const isProd = settings?.mode === "production";
  const companyName = settings?.companyName ?? "Northline Industrial Systems";
  const headquarters =
    settings?.headquarters ?? "408 Congress Ave, Suite 600, Austin, TX";
  const contactEmail = settings?.contactEmail ?? "hello@northline-example.com";
  const foundedYear = settings?.foundedYear ?? 2019;
  const teamSize = settings?.teamSize ?? 84;
  const responseSlaHours = settings?.responseSlaHours ?? 24;

  const regionFilter = (col: any, sampleCol: any) =>
    isProd ? eq(sampleCol, false) : or(eq(col, region), eq(col, "all"));

  const orgLd = buildOrganizationJsonLd(
    companyName,
    "Launch a responsive corporate website and hiring hub with open roles, case studies, team stories, and applicant tracking. Ready for US, Japan, and UAE.",
    headquarters,
    contactEmail,
    origin
  );

  // 1. Homepage: /
  if (cleanPath === "/") {
    const activeServices = db
      ? await db
          .select()
          .from(services)
          .where(regionFilter(services.region, services.isSample))
          .orderBy(services.sortOrder)
      : [];
    const activeCases = db
      ? await db
          .select()
          .from(caseStudies)
          .where(regionFilter(caseStudies.region, caseStudies.isSample))
          .orderBy(desc(caseStudies.publishedAt))
      : [];
    const activeJobs = db
      ? await db
          .select()
          .from(jobPostings)
          .where(
            and(
              regionFilter(jobPostings.region, jobPostings.isSample),
              eq(jobPostings.status, "open")
            )
          )
          .orderBy(desc(jobPostings.publishedAt))
      : [];
    const activeNews = db
      ? await db
          .select()
          .from(companyNews)
          .where(regionFilter(companyNews.region, companyNews.isSample))
          .orderBy(desc(companyNews.publishedAt))
      : [];

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <h1 class="ssr-h1">A company website built to win clients and hire talent.</h1>
          <p class="ssr-sub">Present your services, verified client outcomes, and open roles in one fast, mobile-ready workspace.</p>
          <div class="ssr-actions">
            <a href="/careers" class="ssr-btn-primary">Explore open roles &rarr;</a>
            <a href="/contact" class="ssr-btn-secondary">Contact our team</a>
          </div>
        </div>
      </section>

      <section class="ssr-band">
        <img
          src="${escapeHtml(SITE_MEDIA_ASSETS.heroOffice.url)}"
          alt="${escapeHtml(SITE_MEDIA_ASSETS.heroOffice.title)}"
          class="ssr-hero-img"
        />
        <div class="ssr-caption">
          <div class="ssr-wrap ssr-caption-inner">
            <span><strong>${escapeHtml(companyName)}</strong> &mdash; ${escapeHtml(headquarters)}</span>
            <span>AI-generated</span>
          </div>
        </div>
      </section>

      <section class="ssr-metrics">
        <div class="ssr-wrap">
          <div class="ssr-metrics-grid">
            <div class="ssr-metric-cell">
              <div class="ssr-metric-val">${foundedYear}</div>
              <div class="ssr-metric-label">Founded</div>
            </div>
            <div class="ssr-metric-cell">
              <div class="ssr-metric-val">${teamSize}</div>
              <div class="ssr-metric-label">Team Members</div>
            </div>
            <div class="ssr-metric-cell">
              <div class="ssr-metric-val">${responseSlaHours}h</div>
              <div class="ssr-metric-label">Response SLA</div>
            </div>
            <div class="ssr-metric-cell">
              <div class="ssr-metric-val ssr-metric-val-accent">${activeJobs.length}</div>
              <div class="ssr-metric-label">Open Positions</div>
            </div>
          </div>
        </div>
      </section>

      <section class="ssr-section">
        <div class="ssr-wrap">
          <span class="ssr-index">01 · Capabilities</span>
          <h2 class="ssr-h2">What We Deliver</h2>
          <ul class="ssr-list">
            ${activeServices
              .map(
                (s, idx) => `
              <li class="ssr-row ssr-row-service">
                <div class="ssr-row-meta">01.${idx + 1} · ${escapeHtml(s.turnaround)}</div>
                <div class="ssr-row-title-ink">${escapeHtml(s.title)}</div>
                <div class="ssr-row-copy">${escapeHtml(s.summary)}</div>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>

      <section class="ssr-section ssr-section-alt">
        <div class="ssr-wrap">
          <span class="ssr-index">02 · Client Outcomes</span>
          <h2 class="ssr-h2">Verified Client Work</h2>
          <ul class="ssr-list">
            ${activeCases
              .map(
                (c) => `
              <li class="ssr-row ssr-row-cols">
                <a href="/cases/${encodeURIComponent(c.slug)}" class="ssr-row-title">${escapeHtml(c.title)}</a>
                <span class="ssr-row-copy">${escapeHtml(c.clientName)}</span>
                <span class="ssr-row-meta">${escapeHtml(c.primaryMetricCount)}</span>
                <span class="ssr-row-meta">(${escapeHtml(c.secondaryMetricPct)})</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>

      <section class="ssr-section">
        <div class="ssr-wrap">
          <span class="ssr-index">03 · Hiring Hub</span>
          <h2 class="ssr-h2">Open Positions (${activeJobs.length} Live Roles)</h2>
          <ul class="ssr-list">
            ${activeJobs
              .map(
                (j) => `
              <li class="ssr-row ssr-row-cols">
                <a href="/careers/${encodeURIComponent(j.slug)}" class="ssr-row-title">${escapeHtml(j.title)}</a>
                <span class="ssr-row-copy">${escapeHtml(j.department)}</span>
                <span class="ssr-row-copy">${escapeHtml(j.location)}</span>
                <span class="ssr-row-meta">${escapeHtml(j.compensationRange)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>

      <section class="ssr-section">
        <div class="ssr-wrap">
          <span class="ssr-index">04 · Updates</span>
          <h2 class="ssr-h2">Company Updates</h2>
          <ul class="ssr-list">
            ${activeNews
              .map(
                (n) => `
              <li class="ssr-row">
                <span class="ssr-row-meta">${escapeHtml(n.publishedAt)} / ${escapeHtml(n.category)}</span>
                <div class="ssr-row-title-ink">${escapeHtml(n.title)}</div>
                <p class="ssr-row-copy">${escapeHtml(n.summary)}</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Corporate Website & Hiring Hub | Responsive Company Site",
      description:
        "Launch a responsive corporate website and hiring hub with open roles, case studies, team stories, and applicant tracking. Ready for US, Japan, and UAE.",
      keywords:
        "responsive corporate website, small business company website, hiring hub, careers page, company profile, case studies",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
      canonicalPath: "/",
      jsonLd: [
        orgLd,
        ...activeJobs
          .slice(0, 6)
          .map((job) => buildJobPostingJsonLd(job, companyName, origin)),
      ],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 2. Careers / Hiring Hub: /careers
  if (cleanPath === "/careers") {
    const activeJobs = db
      ? await db
          .select()
          .from(jobPostings)
          .where(
            and(
              regionFilter(jobPostings.region, jobPostings.isSample),
              eq(jobPostings.status, "open")
            )
          )
          .orderBy(desc(jobPostings.publishedAt))
      : [];
    const activeInterviews = db
      ? await db
          .select()
          .from(employeeInterviews)
          .where(
            regionFilter(
              employeeInterviews.region,
              employeeInterviews.isSample
            )
          )
      : [];

    const deptCounts = new Map<string, number>();
    for (const j of activeJobs) {
      deptCounts.set(j.department, (deptCounts.get(j.department) ?? 0) + 1);
    }

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">03 · Hiring Hub</span>
          <h1 class="ssr-h1">Hiring Hub &amp; Open Roles at ${escapeHtml(companyName)}</h1>
          <p class="ssr-sub">Explore open roles across Engineering, Client Delivery, Product, Commercial, and Operations. Read candid employee interviews and our four-step hiring timeline.</p>
          <div class="ssr-actions" style="border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0;padding:14px 0;margin-top:32px;font-size:13px;color:#475569;">
            <strong style="color:#1D4ED8;">All (${activeJobs.length})</strong>
            ${Array.from(deptCounts.entries())
              .map(
                ([dept, count]) =>
                  `<span>${escapeHtml(dept)} (${count})</span>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="ssr-section" style="padding-top:0;">
        <div class="ssr-wrap">
          <h2 class="ssr-h2" style="font-size:18px;margin-bottom:16px;">Open Positions (${activeJobs.length})</h2>
          <ul class="ssr-list">
            ${activeJobs
              .map(
                (j) => `
              <li class="ssr-row ssr-row-cols">
                <div>
                  <a href="/careers/${encodeURIComponent(j.slug)}" class="ssr-row-title">${escapeHtml(j.title)}</a>
                  <p class="ssr-row-copy" style="margin-top:4px;">${escapeHtml(j.summary)}</p>
                </div>
                <span class="ssr-row-copy">${escapeHtml(j.department)}</span>
                <span class="ssr-row-copy">${escapeHtml(j.location)}</span>
                <span class="ssr-row-meta">${escapeHtml(j.compensationRange)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>

      <section class="ssr-band">
        <img
          src="${escapeHtml(SITE_MEDIA_ASSETS.teamSession.url)}"
          alt="${escapeHtml(SITE_MEDIA_ASSETS.teamSession.title)}"
          class="ssr-hero-img"
        />
      </section>

      <section class="ssr-section">
        <div class="ssr-wrap">
          <span class="ssr-index">Team Stories</span>
          <h2 class="ssr-h2">Day-in-the-Life Employee Interviews</h2>
          <ul class="ssr-list">
            ${activeInterviews
              .map(
                (i) => `
              <li class="ssr-row">
                <div class="ssr-row-title-ink">${escapeHtml(i.employeeName)} &mdash; ${escapeHtml(i.roleTitle)}</div>
                <p class="ssr-row-copy">&ldquo;${escapeHtml(i.quote)}&rdquo;</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Hiring Hub & Open Roles | Careers Page & Team Stories",
      description:
        "Browse open roles by department and location, read candid day-in-the-life employee interviews, review our 4-step hiring timeline, and apply online.",
      keywords:
        "hiring hub, careers page, open positions, employee interviews, recruitment portal, job application",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.teamSession.url,
      canonicalPath: "/careers",
      jsonLd: [
        orgLd,
        ...activeJobs.map((job) =>
          buildJobPostingJsonLd(job, companyName, origin)
        ),
      ],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/careers",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 3. Job detail: /careers/:slug
  if (cleanPath.startsWith("/careers/")) {
    const slug = decodeURIComponent(cleanPath.slice("/careers/".length));
    const found = db
      ? await db
          .select()
          .from(jobPostings)
          .where(eq(jobPostings.slug, slug))
          .limit(1)
      : [];
    const job = found[0];
    if (!job) {
      return buildNotFoundPayload(
        cleanPath,
        companyName,
        headquarters,
        contactEmail,
        isProd
      );
    }

    const responsibilities: string[] = JSON.parse(
      job.responsibilitiesJson || "[]"
    );
    const requirements: string[] = JSON.parse(job.requirementsJson || "[]");

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <a href="/careers" class="ssr-index" style="color:#1D4ED8;">&larr; Back to Hiring Hub</a>
          <h1 class="ssr-h1" style="margin-top:8px;">${escapeHtml(job.title)}</h1>
          <p class="ssr-row-meta" style="margin-top:16px;">${escapeHtml(job.department)} · ${escapeHtml(job.location)} · ${escapeHtml(job.employmentType)} · ${escapeHtml(job.compensationRange)}</p>
          <p class="ssr-sub">${escapeHtml(job.summary)}</p>
        </div>
      </section>
      <section class="ssr-section" style="padding-top:32px;">
        <div class="ssr-wrap ssr-prose">
          <div>
            <h2 class="ssr-h2" style="font-size:20px;margin-bottom:8px;">Core Responsibilities</h2>
            <ul class="ssr-bullet-list">${responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
          </div>
          <div style="margin-top:24px;">
            <h2 class="ssr-h2" style="font-size:20px;margin-bottom:8px;">What We Look For</h2>
            <ul class="ssr-bullet-list">${requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
          </div>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: `${job.title.slice(0, 40)} | Hiring Hub`.slice(0, 60),
      description: `${job.title} in ${job.location} (${job.employmentType}). ${job.summary}`.slice(
        0,
        158
      ),
      keywords: `${job.department}, ${job.location}, ${job.employmentType}, hiring hub, careers page, open role`,
      ogType: "article",
      ogImage: SITE_MEDIA_ASSETS.teamSession.url,
      canonicalPath: `/careers/${job.slug}`,
      jsonLd: [orgLd, buildJobPostingJsonLd(job, companyName, origin)],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/careers",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 4. Case Studies: /cases
  if (cleanPath === "/cases") {
    const activeCases = db
      ? await db
          .select()
          .from(caseStudies)
          .where(regionFilter(caseStudies.region, caseStudies.isSample))
          .orderBy(desc(caseStudies.publishedAt))
      : [];

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">02 · Case Studies</span>
          <h1 class="ssr-h1">Verified Client Work &amp; Case Studies</h1>
          <p class="ssr-sub">Real engagements structured around concrete operational problems, execution discipline, and verified outcomes.</p>
        </div>
      </section>
      <section class="ssr-section" style="padding-top:0;">
        <div class="ssr-wrap">
          <ul class="ssr-list">
            ${activeCases
              .map(
                (c) => `
              <li class="ssr-row">
                <span class="ssr-row-meta">${escapeHtml(c.clientName)} · ${escapeHtml(c.industry)} · ${escapeHtml(c.primaryMetricCount)} (${escapeHtml(c.secondaryMetricPct)})</span>
                <h2 style="font-size:20px;font-weight:700;"><a href="/cases/${encodeURIComponent(c.slug)}" class="ssr-row-title">${escapeHtml(c.title)}</a></h2>
                <p class="ssr-row-copy">${escapeHtml(c.outcomeSummary)}</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Verified Client Case Studies | Measurable B2B Outcomes",
      description:
        "Inspect verified client engagements structured by problem, execution, and measurable outcome metrics across manufacturing, logistics, and GCC advisory.",
      keywords:
        "case studies, verified client work, enterprise deployments, company profile, responsive corporate website",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.caseOperations.url,
      canonicalPath: "/cases",
      jsonLd: [orgLd],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/cases",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 5. Case detail: /cases/:slug
  if (cleanPath.startsWith("/cases/")) {
    const slug = decodeURIComponent(cleanPath.slice("/cases/".length));
    const found = db
      ? await db
          .select()
          .from(caseStudies)
          .where(eq(caseStudies.slug, slug))
          .limit(1)
      : [];
    const item = found[0];
    if (!item) {
      return buildNotFoundPayload(
        cleanPath,
        companyName,
        headquarters,
        contactEmail,
        isProd
      );
    }

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <a href="/cases" class="ssr-index" style="color:#1D4ED8;">&larr; Back to Case Studies</a>
          <h1 class="ssr-h1" style="margin-top:8px;">${escapeHtml(item.title)}</h1>
          <p class="ssr-row-meta" style="margin-top:16px;">${escapeHtml(item.clientName)} · ${escapeHtml(item.industry)}</p>
        </div>
      </section>
      <section class="ssr-section" style="padding-top:32px;">
        <div class="ssr-wrap ssr-prose">
          <div><h2 class="ssr-h2" style="font-size:20px;margin-bottom:8px;">Problem</h2><p>${escapeHtml(item.problem)}</p></div>
          <div><h2 class="ssr-h2" style="font-size:20px;margin-bottom:8px;">Execution</h2><p>${escapeHtml(item.execution)}</p></div>
          <div><h2 class="ssr-h2" style="font-size:20px;margin-bottom:8px;">Measurable Outcome</h2><p><strong>${escapeHtml(item.primaryMetricCount)}</strong> (${escapeHtml(item.secondaryMetricPct)}) &mdash; ${escapeHtml(item.outcomeSummary)}</p></div>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: `${item.clientName.slice(0, 36)} Case Study | Outcomes`.slice(
        0,
        60
      ),
      description: `${item.title}. ${item.outcomeSummary}`.slice(0, 158),
      keywords: `case studies, ${item.industry}, ${item.clientName}, company profile, enterprise delivery`,
      ogType: "article",
      ogImage: item.imageUrl || SITE_MEDIA_ASSETS.caseOperations.url,
      canonicalPath: `/cases/${item.slug}`,
      jsonLd: [orgLd],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/cases",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 6. News: /news
  if (cleanPath === "/news") {
    const activeNews = db
      ? await db
          .select()
          .from(companyNews)
          .where(regionFilter(companyNews.region, companyNews.isSample))
          .orderBy(desc(companyNews.publishedAt))
      : [];

    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">04 · Updates</span>
          <h1 class="ssr-h1">Company Updates &amp; Announcements</h1>
          <p class="ssr-sub">Official company announcements, compliance milestones, and regional expansion updates.</p>
        </div>
      </section>
      <section class="ssr-section" style="padding-top:0;">
        <div class="ssr-wrap">
          <ul class="ssr-list">
            ${activeNews
              .map(
                (n) => `
              <li class="ssr-row">
                <span class="ssr-row-meta">${escapeHtml(n.publishedAt)} / ${escapeHtml(n.category)}</span>
                <h2 class="ssr-row-title-ink" style="font-size:20px;">${escapeHtml(n.title)}</h2>
                <p class="ssr-row-copy">${escapeHtml(n.summary)}</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Company Updates & Press Releases | Newsroom",
      description:
        "Read official company announcements, security compliance reports, office expansions, and annual engineering workstyle metrics.",
      keywords:
        "company updates, press releases, corporate newsroom, company profile, responsive corporate website",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
      canonicalPath: "/news",
      jsonLd: [orgLd],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/news",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 7. Contact: /contact
  if (cleanPath === "/contact") {
    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">04 · Contact</span>
          <h1 class="ssr-h1">Contact ${escapeHtml(companyName)}</h1>
          <p class="ssr-sub">Headquarters: ${escapeHtml(headquarters)}. Direct email: ${escapeHtml(contactEmail)}. Typical response within ${responseSlaHours} business hours.</p>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Contact Our Team | Project Scoping & Office Locations",
      description:
        "Reach our delivery and recruiting teams directly with transparent 24-hour response times, interactive office location lookup, and validated inquiry forms.",
      keywords:
        "contact company, small business company website, project scoping, office locations, B2B inquiry",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
      canonicalPath: "/contact",
      jsonLd: [orgLd],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/contact",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 8. MCP Connector page: /mcp
  if (cleanPath === "/mcp") {
    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">MCP JSON-RPC 2.0 · /api/mcp</span>
          <h1 class="ssr-h1">Let Manus use it for me</h1>
          <p class="ssr-sub">Connect this workspace to Manus via Custom MCP JSON to list or publish job postings, summarize new applicants, publish company updates, and update case studies.</p>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Let Manus Use It For Me | MCP Connector Setup",
      description:
        "Connect your Corporate Website & Hiring Hub to Manus with a role-based MCP endpoint. Copy JSON config to manage jobs, applicants, and company updates.",
      keywords:
        "Manus MCP connector, hiring hub automation, job postings API, applicant summaries, agent native",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
      canonicalPath: "/mcp",
      jsonLd: [orgLd],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/mcp",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 9. Admin Workspace: /admin (private management surface — noindex)
  if (cleanPath === "/admin") {
    const bodyHtml = `
      <section class="ssr-hero">
        <div class="ssr-wrap">
          <span class="ssr-index">Workspace Admin</span>
          <h1 class="ssr-h1">Admin Workspace</h1>
          <p class="ssr-sub">Manage services, verified case studies, open roles, and applicant pipelines across New, Screening, Interview, and Offer stages.</p>
        </div>
      </section>
    `;

    return {
      status: 200,
      title: "Admin Workspace | Corporate Website & Hiring Hub",
      description:
        "Manage services, verified case studies, open roles, applicant pipeline stages, and production workspace settings.",
      keywords:
        "admin workspace, applicant tracking, hiring pipeline, company CMS, role management",
      ogType: "website",
      ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
      noindex: true,
      canonicalPath: "/admin",
      jsonLd: [],
      crawlerHtml: wrapStyledSsrShell({
        companyName,
        headquarters,
        contactEmail,
        activePath: "/admin",
        isProd,
        bodyHtml,
      }),
    };
  }

  // 10. Explicit /404 or unknown path -> real HTTP 404
  return buildNotFoundPayload(
    cleanPath,
    companyName,
    headquarters,
    contactEmail,
    isProd
  );
}

function buildNotFoundPayload(
  cleanPath: string,
  companyName = "Corporate Website & Hiring Hub",
  headquarters = "Austin, TX, USA",
  contactEmail = "hello@northline-example.com",
  isProd = false
): SeoRoutePayload {
  const bodyHtml = `
    <section class="ssr-hero">
      <div class="ssr-wrap">
        <span class="ssr-index" style="color:#1D4ED8;">HTTP 404</span>
        <h1 class="ssr-h1">Page not found</h1>
        <p class="ssr-sub">The requested URL does not match an active page, case study, or open role.</p>
        <div class="ssr-actions">
          <a href="/" class="ssr-btn-primary">Return to Homepage</a>
        </div>
      </div>
    </section>
  `;

  return {
    status: 404,
    title: "Page Not Found (404) | Corporate Website & Hiring Hub",
    description:
      "The requested page or record could not be found. Return to the homepage or browse open positions in the Hiring Hub.",
    keywords: "404, page not found, corporate website, hiring hub, careers page",
    ogType: "website",
    ogImage: SITE_MEDIA_ASSETS.heroOffice.url,
    noindex: true,
    canonicalPath: cleanPath,
    jsonLd: [],
    crawlerHtml: wrapStyledSsrShell({
      companyName,
      headquarters,
      contactEmail,
      activePath: cleanPath,
      isProd,
      bodyHtml,
    }),
  };
}

/**
 * Injects route-specific <title>, SEO meta tags, Open Graph, Twitter Card,
 * JSON-LD scripts, and styled crawler-visible initial HTML into the template.
 */
export function injectSeoIntoHtml(
  template: string,
  payload: SeoRoutePayload
): string {
  const origin = getConfiguredPublicOrigin();
  const absoluteImage =
    origin && payload.ogImage.startsWith("/")
      ? `${origin}${payload.ogImage}`
      : payload.ogImage;

  const headTags: string[] = [
    `<title>${escapeHtml(payload.title)}</title>`,
    `<meta name="description" content="${escapeHtml(payload.description)}" />`,
    `<meta name="keywords" content="${escapeHtml(payload.keywords)}" />`,
    `<meta property="og:type" content="${payload.ogType}" />`,
    `<meta property="og:site_name" content="Corporate Website &amp; Hiring Hub" />`,
    `<meta property="og:title" content="${escapeHtml(payload.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(payload.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(payload.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(payload.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(absoluteImage)}" />`,
  ];

  if (payload.noindex) {
    headTags.push(`<meta name="robots" content="noindex, nofollow" />`);
  }

  if (origin && !payload.noindex) {
    const canonicalUrl = `${origin}${payload.canonicalPath === "/" ? "/" : payload.canonicalPath}`;
    headTags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    headTags.push(
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    );
  }

  for (const ld of payload.jsonLd) {
    const safeJson = JSON.stringify(ld).replace(/</g, "\\u003c");
    headTags.push(`<script type="application/ld+json">${safeJson}</script>`);
  }

  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    headTags.join("\n    ")
  );
  html = html.replace(
    `<div id="root"></div>`,
    `<div id="root">${payload.crawlerHtml}</div>`
  );
  return html;
}

/**
 * Registers /robots.txt and /sitemap.xml endpoints directly on Express.
 */
export function registerSeoDocumentRoutes(app: Express) {
  app.get("/robots.txt", (_req: Request, res) => {
    const origin = getConfiguredPublicOrigin();
    const lines = [
      "User-agent: *",
      "Allow: /",
      "Disallow: /api/",
      "Disallow: /admin",
    ];
    if (origin) {
      lines.push(`Sitemap: ${origin}/sitemap.xml`);
    }
    res.type("text/plain; charset=utf-8").send(lines.join("\n") + "\n");
  });

  app.get("/sitemap.xml", async (_req: Request, res) => {
    await ensureSeeded();
    const db = await getDb();
    const origin = getConfiguredPublicOrigin();
    const base = origin ?? "";
    const today = new Date().toISOString().slice(0, 10);

    const staticPaths = ["/", "/careers", "/cases", "/news", "/contact", "/mcp"];
    const jobRows = db
      ? await db
          .select({
            slug: jobPostings.slug,
            publishedAt: jobPostings.publishedAt,
          })
          .from(jobPostings)
          .where(eq(jobPostings.status, "open"))
      : [];
    const caseRows = db
      ? await db
          .select({
            slug: caseStudies.slug,
            publishedAt: caseStudies.publishedAt,
          })
          .from(caseStudies)
      : [];

    const entries = [
      ...staticPaths.map((p) => ({ loc: `${base}${p}`, lastmod: today })),
      ...jobRows.map((j) => ({
        loc: `${base}/careers/${encodeURIComponent(j.slug)}`,
        lastmod: j.publishedAt || today,
      })),
      ...caseRows.map((c) => ({
        loc: `${base}/cases/${encodeURIComponent(c.slug)}`,
        lastmod: c.publishedAt || today,
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) =>
      `  <url>\n    <loc>${escapeHtml(entry.loc)}</loc>\n    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>\n  </url>`
  )
  .join("\n")}
</urlset>`;

    res.type("application/xml; charset=utf-8").send(xml);
  });
}
