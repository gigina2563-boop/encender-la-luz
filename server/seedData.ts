import crypto from "crypto";
import { eq } from "drizzle-orm";
import {
  caseStudies,
  companyNews,
  contactInquiries,
  employeeInterviews,
  jobApplications,
  jobPostings,
  services,
  users,
  workspaceSettings,
} from "../drizzle/schema";
import { REGION_PRESETS, SITE_MEDIA_ASSETS } from "../shared/types";
import { getDb } from "./db";

export function generateMcpKey(): string {
  return `ch_mcp_${crypto.randomBytes(20).toString("hex")}`;
}

export const SAMPLE_SERVICES = [
  // US — Austin B2B Industrial Software
  {
    sampleKey: "us-srv-1",
    region: "us" as const,
    sortOrder: 1,
    slug: "plant-telemetry-integration",
    title: "Plant Telemetry & PLC Integration",
    summary:
      "Connect legacy Siemens, Rockwell, and Modbus equipment into a single auditable cloud pipeline without halting floor production.",
    deliverablesJson: JSON.stringify([
      "Edge gateway architecture and protocol mapping",
      "Zero-downtime sensor ingestion across active lines",
      "Automated anomaly alerting with sub-second logs",
    ]),
    turnaround: "6–8 weeks",
    relatedCaseSlug: "us-case-precision-machining",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-srv-2",
    region: "us" as const,
    sortOrder: 2,
    slug: "enterprise-deployment-ops",
    title: "Multi-Site ERP & Inventory Sync",
    summary:
      "Unify warehouse counts, supplier lead times, and regional dispatch schedules so operations managers act on verified numbers.",
    deliverablesJson: JSON.stringify([
      "Bidirectional ERP connectors (SAP, NetSuite, custom SQL)",
      "Site-by-site role permissions and audit trails",
      "Operator onboarding and field runbooks",
    ]),
    turnaround: "8–12 weeks",
    relatedCaseSlug: "us-case-cold-chain-fleet",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-srv-3",
    region: "us" as const,
    sortOrder: 3,
    slug: "reliability-modernization",
    title: "Legacy Software Modernization",
    summary:
      "Replace brittle on-premise dispatch tools with maintainable web applications backed by strict SLA monitoring and automated tests.",
    deliverablesJson: JSON.stringify([
      "Phased migration plan with parallel verification",
      "Responsive web portal for desktop and rugged tablets",
      "Dedicated US engineering handover and documentation",
    ]),
    turnaround: "10–14 weeks",
    relatedCaseSlug: "us-case-grid-maintenance",
    isSample: true,
    customized: false,
  },

  // JP — Tokyo Mid-size Systems Integrator
  {
    sampleKey: "jp-srv-1",
    region: "jp" as const,
    sortOrder: 1,
    slug: "core-system-modernization",
    title: "Core Enterprise System Modernization",
    summary:
      "Migrate mission-critical mainframe and on-premise accounting, logistics, and order workflows to resilient cloud infrastructure with zero data loss.",
    deliverablesJson: JSON.stringify([
      "Current-state architecture audit and risk matrix",
      "Staged AWS / Azure migration with dual-run testing",
      "24/7 Japanese-language operations runbook",
    ]),
    turnaround: "3–6 months",
    relatedCaseSlug: "jp-case-kanto-logistics",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-srv-2",
    region: "jp" as const,
    sortOrder: 2,
    slug: "b2b-portal-development",
    title: "B2B Ordering & Partner Portals",
    summary:
      "Replace fax and spreadsheet workflows with clear, mobile-ready ordering portals built for Japanese wholesalers and regional dealers.",
    deliverablesJson: JSON.stringify([
      "Custom SKU pricing and approval workflows",
      "Automated invoice PDF generation and EDI links",
      "Direct training for branch sales teams",
    ]),
    turnaround: "8–12 weeks",
    relatedCaseSlug: "jp-case-medtech-portal",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-srv-3",
    region: "jp" as const,
    sortOrder: 3,
    slug: "security-compliance-engineering",
    title: "Security Governance & ISMS Readiness",
    summary:
      "Harden enterprise web applications, identity controls, and audit logging to meet Japanese enterprise procurement and ISO 27001 standards.",
    deliverablesJson: JSON.stringify([
      "SSO integration and least-privilege role modeling",
      "Automated vulnerability scanning in CI pipelines",
      "Audit evidence packaging for enterprise clients",
    ]),
    turnaround: "4–6 weeks",
    relatedCaseSlug: "jp-case-regional-bank-ops",
    isSample: true,
    customized: false,
  },

  // AE — Dubai Regional Corporate Advisory
  {
    sampleKey: "ae-srv-1",
    region: "ae" as const,
    sortOrder: 1,
    slug: "gcc-market-entry-structuring",
    title: "GCC Market Entry & Entity Structuring",
    summary:
      "Establish mainland, DIFC, or ADGM operating entities with compliant licensing, banking readiness, and local governance frameworks.",
    deliverablesJson: JSON.stringify([
      "Jurisdiction comparison across UAE and Saudi Arabia",
      "Commercial licensing and shareholder documentation",
      "Corporate bank onboarding dossier preparation",
    ]),
    turnaround: "4–6 weeks",
    relatedCaseSlug: "ae-case-difc-fintech-entry",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-srv-2",
    region: "ae" as const,
    sortOrder: 2,
    slug: "regional-finance-operations",
    title: "Cross-Border Finance & Tax Operations",
    summary:
      "Implement UAE Corporate Tax reporting, multi-currency treasury controls, and board-ready monthly close processes across Gulf subsidiaries.",
    deliverablesJson: JSON.stringify([
      "FTA corporate tax readiness and filing calendar",
      "Multi-entity chart of accounts harmonization",
      "Automated monthly executive reporting packs",
    ]),
    turnaround: "6–8 weeks",
    relatedCaseSlug: "ae-case-maritime-group-treasury",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-srv-3",
    region: "ae" as const,
    sortOrder: 3,
    slug: "executive-hiring-infrastructure",
    title: "Regional Talent & Hub Launch",
    summary:
      "Build permanent Dubai and Riyadh operating teams with structured hiring pipelines, visa coordination, and compliant employment contracts.",
    deliverablesJson: JSON.stringify([
      "Role scorecards and compensation benchmarks",
      "Direct candidate sourcing and technical screening",
      "MOHRE / DIFC onboarding compliance checklist",
    ]),
    turnaround: "5–8 weeks",
    relatedCaseSlug: "ae-case-riyadh-dubai-hub",
    isSample: true,
    customized: false,
  },
];

export const SAMPLE_CASE_STUDIES = [
  // US Cases
  {
    sampleKey: "us-case-1",
    region: "us" as const,
    slug: "us-case-precision-machining",
    clientName: "RedRiver Precision Components",
    industry: "Aerospace & CNC Manufacturing",
    title: "Unified machine telemetry across 14 Texas and Ohio plants",
    problem:
      "Production leads tracked spindle downtime on shift-end spreadsheets, delaying maintenance dispatch by up to 19 hours across 14 facilities.",
    execution:
      "Deployed lightweight edge collectors on 310 CNC units, normalized alarm codes into a central PostgreSQL store, and rolled out tablet shift dashboards.",
    primaryMetricCount: "42 enterprise deployments",
    secondaryMetricPct: "38% faster onboarding",
    outcomeSummary:
      "42 enterprise deployments completed on schedule (38% faster onboarding), cutting unplanned line stoppages by 114 hours per quarter.",
    imageUrl: SITE_MEDIA_ASSETS.caseOperations.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.caseOperations.sourceNote,
    publishedAt: "2026-09-14",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-case-2",
    region: "us" as const,
    slug: "us-case-cold-chain-fleet",
    clientName: "Brazos Cold Logistics",
    industry: "Temperature-Controlled Freight",
    title: "Real-time dock and trailer reconciliation for 280 refrigerated routes",
    problem:
      "Manual temperature check-ins caused 640 monthly compliance exceptions and delayed customer proof-of-delivery billing by 5 days.",
    execution:
      "Integrated trailer IoT sensors with NetSuite dispatch records and built an operator review queue with automated exception sign-off.",
    primaryMetricCount: "280 active fleet routes",
    secondaryMetricPct: "61% fewer billing delays",
    outcomeSummary:
      "280 active fleet routes synced live (61% fewer billing delays), recovering $480,000 in annual detention fees.",
    imageUrl: SITE_MEDIA_ASSETS.teamSession.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.teamSession.sourceNote,
    publishedAt: "2026-07-22",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-case-3",
    region: "us" as const,
    slug: "us-case-grid-maintenance",
    clientName: "Highland Utility Services",
    industry: "Energy Field Operations",
    title: "Offline-capable field inspection platform for 190 substation technicians",
    problem:
      "Technicians lost inspection photos in low-signal rural counties, forcing 28 repeat truck rolls every month.",
    execution:
      "Built an offline-first mobile web app with queued photo compression, GPS pin verification, and automatic HQ sync on reconnect.",
    primaryMetricCount: "190 field technicians onboarded",
    secondaryMetricPct: "44% faster audit closeout",
    outcomeSummary:
      "190 field technicians onboarded in 3 weeks (44% faster audit closeout), reducing repeat site visits from 28 to 3 per month.",
    imageUrl: SITE_MEDIA_ASSETS.heroOffice.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.heroOffice.sourceNote,
    publishedAt: "2026-05-09",
    isSample: true,
    customized: false,
  },

  // JP Cases
  {
    sampleKey: "jp-case-1",
    region: "jp" as const,
    slug: "jp-case-kanto-logistics",
    clientName: "Kanto Freight Network Co., Ltd.",
    industry: "Wholesale Distribution & Logistics",
    title: "Zero-downtime migration of 18 regional warehouse order systems",
    problem:
      "A 16-year-old on-premise order server experienced peak-season slowdowns every December, threatening same-day shipment cutoffs for 1,200 retail stores.",
    execution:
      "Ran a 6-week shadow-traffic verification against an automated cloud cluster in Tokyo, migrating 18 depots over two scheduled Sunday windows.",
    primaryMetricCount: "18 warehouses migrated",
    secondaryMetricPct: "52% lower batch runtime",
    outcomeSummary:
      "18 warehouses migrated with zero missed cutoffs (52% lower batch runtime), processing 94,000 daily order lines reliably.",
    imageUrl: SITE_MEDIA_ASSETS.caseOperations.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.caseOperations.sourceNote,
    publishedAt: "2026-10-02",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-case-2",
    region: "jp" as const,
    slug: "jp-case-medtech-portal",
    clientName: "Shonan Medical Supply Corp.",
    industry: "Healthcare Equipment Distribution",
    title: "Self-service B2B ordering portal replacing 3,400 monthly fax orders",
    problem:
      "Sales clerks re-keyed over 3,400 handwritten fax orders monthly, leading to a 4.8% transcription error rate and late-evening overtime.",
    execution:
      "Designed a high-contrast web ordering hub tailored for hospital procurement desks with saved recurring kits and direct ERP validation.",
    primaryMetricCount: "640 clinics active weekly",
    secondaryMetricPct: "79% reduction in manual entry",
    outcomeSummary:
      "640 clinics active weekly within 90 days (79% reduction in manual entry), saving 420 staff hours every month.",
    imageUrl: SITE_MEDIA_ASSETS.teamSession.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.teamSession.sourceNote,
    publishedAt: "2026-08-18",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-case-3",
    region: "jp" as const,
    slug: "jp-case-regional-bank-ops",
    clientName: "Tokai Business Credit Union",
    industry: "Regional Financial Services",
    title: "Audit-ready identity governance across 26 internal loan workflows",
    problem:
      "Quarterly access reviews required manual CSV reconciliation across 26 branch applications, taking compliance staff 11 business days.",
    execution:
      "Consolidated role definitions into a central SAML directory with automated quarterly manager attestations and immutable export logs.",
    primaryMetricCount: "26 core apps unified",
    secondaryMetricPct: "68% faster audit preparation",
    outcomeSummary:
      "26 core apps unified under single sign-on (68% faster audit preparation), passing annual security inspection with zero findings.",
    imageUrl: SITE_MEDIA_ASSETS.heroOffice.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.heroOffice.sourceNote,
    publishedAt: "2026-06-11",
    isSample: true,
    customized: false,
  },

  // AE Cases
  {
    sampleKey: "ae-case-1",
    region: "ae" as const,
    slug: "ae-case-difc-fintech-entry",
    clientName: "Al-Mizan Trade Finance",
    industry: "Cross-Border Payments & Trade",
    title: "DIFC licensing and regional headquarters launch in 9 weeks",
    problem:
      "An expanding European B2B payments provider faced fragmented licensing guidance and a 6-month backlog on UAE corporate bank onboarding.",
    execution:
      "Prepared the complete DIFC regulatory dossier, structured local governance policies, and coordinated three Tier-1 UAE bank reviews in parallel.",
    primaryMetricCount: "14 regulatory milestones cleared",
    secondaryMetricPct: "47% faster market launch",
    outcomeSummary:
      "14 regulatory milestones cleared in 9 weeks (47% faster market launch), enabling live GCC merchant settlement in Q3.",
    imageUrl: SITE_MEDIA_ASSETS.caseOperations.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.caseOperations.sourceNote,
    publishedAt: "2026-09-28",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-case-2",
    region: "ae" as const,
    slug: "ae-case-maritime-group-treasury",
    clientName: "Crescent Port & Maritime Holdings",
    industry: "Maritime Logistics & Energy",
    title: "Unified UAE Corporate Tax and multi-currency close for 9 subsidiaries",
    problem:
      "Nine operating entities across Dubai, Abu Dhabi, and Jeddah closed books on inconsistent schedules, delaying consolidated reporting by 18 days.",
    execution:
      "Standardized the group chart of accounts, implemented automated AED/SAR/USD intercompany eliminations, and trained local finance leads.",
    primaryMetricCount: "9 GCC entities consolidated",
    secondaryMetricPct: "55% shorter monthly close",
    outcomeSummary:
      "9 GCC entities consolidated on a single calendar (55% shorter monthly close), cutting close cycles from 18 days to 8 business days.",
    imageUrl: SITE_MEDIA_ASSETS.teamSession.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.teamSession.sourceNote,
    publishedAt: "2026-07-30",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-case-3",
    region: "ae" as const,
    slug: "ae-case-riyadh-dubai-hub",
    clientName: "Helios Industrial Robotics",
    industry: "Automation & Supply Chain",
    title: "Built a 22-person Dubai and Riyadh commercial engineering hub",
    problem:
      "Enterprise contracts across the Gulf stalled because pre-sales engineering and after-sales support were staffed solely from Frankfurt.",
    execution:
      "Scoped 6 core role bands, executed structured technical hiring across UAE and Saudi Arabia, and completed full visa and onboarding compliance.",
    primaryMetricCount: "22 regional specialists hired",
    secondaryMetricPct: "34% shorter sales cycle",
    outcomeSummary:
      "22 regional specialists hired in 14 weeks (34% shorter sales cycle), lifting on-site support SLA attainment to 98.4%.",
    imageUrl: SITE_MEDIA_ASSETS.heroOffice.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.heroOffice.sourceNote,
    publishedAt: "2026-05-19",
    isSample: true,
    customized: false,
  },
];

export const SAMPLE_JOBS = [
  // US Jobs (6 live roles)
  {
    sampleKey: "us-job-1",
    region: "us" as const,
    slug: "senior-backend-engineer-telemetry",
    title: "Senior Backend Engineer, Telemetry Pipelines",
    department: "Engineering",
    location: "Austin, TX",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "$155,000 – $185,000 USD",
    hiringTrack: "Experienced",
    summary:
      "Own high-throughput ingestion services processing real-time PLC and sensor streams for 40+ North American manufacturing facilities.",
    responsibilitiesJson: JSON.stringify([
      "Design resilient Go / TypeScript ingestion pipelines with strict delivery guarantees",
      "Partner with field solutions engineers to onboard new industrial protocols",
      "Lead architecture reviews and maintain sub-200ms P99 query latency",
    ]),
    requirementsJson: JSON.stringify([
      "5+ years building production distributed systems or data pipelines",
      "Strong fluency in SQL performance tuning and time-series workloads",
      "Clear written communication for cross-team RFCs and customer postmortems",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-18",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-job-2",
    region: "us" as const,
    slug: "staff-frontend-engineer-ops-ui",
    title: "Staff Frontend Engineer, Operator Interfaces",
    department: "Engineering",
    location: "Austin, TX / Remote US",
    employmentType: "Full-time",
    workMode: "Remote",
    compensationRange: "$165,000 – $195,000 USD",
    hiringTrack: "Experienced",
    summary:
      "Build fast, accessible plant floor dashboards and tablet workflows used daily by shift supervisors and maintenance teams.",
    responsibilitiesJson: JSON.stringify([
      "Architect shared React and TypeScript component libraries with WCAG AA contrast",
      "Optimize offline state synchronization for rugged field tablets",
      "Mentor 4 frontend engineers through code reviews and design critiques",
    ]),
    requirementsJson: JSON.stringify([
      "6+ years shipping complex data-heavy web applications in React and TypeScript",
      "Demonstrated discipline in web performance profiling and accessibility",
      "Experience collaborating directly with industrial or B2B end users",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-22",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-job-3",
    region: "us" as const,
    slug: "solutions-architect-industrial-erp",
    title: "Solutions Architect, Industrial ERP",
    department: "Client Delivery",
    location: "Chicago, IL / Austin, TX",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "$145,000 – $170,000 USD",
    hiringTrack: "Experienced",
    summary:
      "Lead technical discovery and rollout architecture for multi-plant ERP synchronization engagements.",
    responsibilitiesJson: JSON.stringify([
      "Translate plant operations requirements into concrete integration blueprints",
      "Coordinate cutover schedules with client IT and floor managers",
      "Author deployment runbooks and repeatable implementation templates",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years in B2B solutions engineering, ERP integration, or technical consulting",
      "Hands-on familiarity with SAP, NetSuite, or industrial MES APIs",
      "Willingness to travel up to 20% for on-site factory kickoffs",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-25",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-job-4",
    region: "us" as const,
    slug: "product-designer-b2b-systems",
    title: "Senior Product Designer, Systems",
    department: "Product",
    location: "Austin, TX",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "$135,000 – $160,000 USD",
    hiringTrack: "Experienced",
    summary:
      "Shape clear, high-legibility operational tools and documentation surfaces for industrial customers.",
    responsibilitiesJson: JSON.stringify([
      "Run field research interviews with plant engineers and dispatch coordinators",
      "Produce structured prototypes, interaction specs, and design tokens",
      "Work alongside engineers in weekly shipping cycles",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years designing B2B workflows, developer tools, or operational software",
      "Portfolio showing clear problem framing and measurable usability gains",
      "Strong command of typography, hierarchy, and responsive layout systems",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-28",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-job-5",
    region: "us" as const,
    slug: "account-executive-manufacturing",
    title: "Enterprise Account Executive, Manufacturing",
    department: "Commercial",
    location: "Remote US",
    employmentType: "Full-time",
    workMode: "Remote",
    compensationRange: "$130,000 – $155,000 Base + Commission",
    hiringTrack: "Experienced",
    summary:
      "Manage full-cycle enterprise agreements with mid-market US manufacturers modernizing plant telemetry.",
    responsibilitiesJson: JSON.stringify([
      "Lead consultative discovery with VPs of Operations and Plant Directors",
      "Co-present technical pilots alongside Solutions Architects",
      "Maintain accurate pipeline forecasts and transparent pricing proposals",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years closing $100K+ B2B software or industrial technology contracts",
      "Comfort navigating technical evaluations and procurement security reviews",
      "Consistent track record built on direct customer references",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-01",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-job-6",
    region: "us" as const,
    slug: "site-reliability-engineer-cloud",
    title: "Site Reliability Engineer",
    department: "Operations",
    location: "Austin, TX",
    employmentType: "Contract",
    workMode: "Hybrid",
    compensationRange: "$90 – $115 / hr USD",
    hiringTrack: "Contract",
    summary:
      "Strengthen observability, disaster recovery drills, and multi-region failover across customer production clusters.",
    responsibilitiesJson: JSON.stringify([
      "Maintain Terraform infrastructure modules and automated backup checks",
      "Build clear incident runbooks and on-call alert hygiene",
      "Execute quarterly failover verification exercises",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years managing Linux, Kubernetes, or managed cloud databases",
      "Experience with Prometheus, OpenTelemetry, and incident response",
      "Security-first mindset for regulated enterprise deployments",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-03",
    isSample: true,
    customized: false,
  },

  // JP Jobs (6 live roles — authentic 新卒・中途採用 structure)
  {
    sampleKey: "jp-job-1",
    region: "jp" as const,
    slug: "jp-cloud-architect-midcareer",
    title: "Cloud Systems Architect (Mid-Career)",
    department: "Engineering",
    location: "Minato-ku, Tokyo",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "¥8,500,000 – ¥12,000,000 JPY",
    hiringTrack: "Mid-Career",
    summary:
      "Lead AWS and Azure modernization blueprints for enterprise distribution, finance, and manufacturing clients across Japan.",
    responsibilitiesJson: JSON.stringify([
      "Own technical proposals, security architecture, and staged migration plans",
      "Guide 5–8 delivery engineers from requirements definition to production cutover",
      "Standardize reusable IaC templates for enterprise governance",
    ]),
    requirementsJson: JSON.stringify([
      "5+ years designing or migrating enterprise systems in Japan",
      "Business-level Japanese (JLPT N1 or native) and clear technical writing",
      "Deep practical knowledge of cloud networking, IAM, and relational databases",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-19",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-job-2",
    region: "jp" as const,
    slug: "jp-new-grad-software-engineer-2027",
    title: "Software Engineer — 2027 New Graduate Track",
    department: "Engineering",
    location: "Minato-ku, Tokyo",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "¥5,200,000 – ¥6,000,000 JPY",
    hiringTrack: "New Graduate",
    summary:
      "Join our 3-month structured engineering onboarding program before rotating onto cloud web applications and B2B client delivery teams.",
    responsibilitiesJson: JSON.stringify([
      "Complete mentored TypeScript, SQL, and cloud infrastructure training",
      "Pair with senior engineers on production features and automated tests",
      "Participate in monthly internal architecture study sessions",
    ]),
    requirementsJson: JSON.stringify([
      "Expected graduation between March 2026 and March 2027 (all majors welcome)",
      "Hands-on coding experience through coursework, internships, or personal projects",
      "Curiosity about enterprise systems and collaborative team engineering",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-20",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-job-3",
    region: "jp" as const,
    slug: "jp-frontend-lead-b2b-portals",
    title: "Senior Frontend Engineer, B2B Portals",
    department: "Engineering",
    location: "Tokyo / Remote Japan",
    employmentType: "Full-time",
    workMode: "Remote",
    compensationRange: "¥7,500,000 – ¥10,200,000 JPY",
    hiringTrack: "Mid-Career",
    summary:
      "Build responsive ordering and operations interfaces replacing legacy fax and spreadsheet workflows for Japanese enterprises.",
    responsibilitiesJson: JSON.stringify([
      "Implement React / TypeScript design systems with strict keyboard and mobile usability",
      "Collaborate directly with client operations teams during usability trials",
      "Maintain automated UI regression coverage and fast bundle budgets",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years shipping production TypeScript web applications",
      "Attention to Japanese typography, form ergonomics, and table clarity",
      "Strong communication with product managers and backend engineers",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-24",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-job-4",
    region: "jp" as const,
    slug: "jp-enterprise-project-manager",
    title: "Enterprise Project Manager (PM / PMO)",
    department: "Client Delivery",
    location: "Minato-ku, Tokyo",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "¥8,000,000 – ¥11,000,000 JPY",
    hiringTrack: "Mid-Career",
    summary:
      "Steer multi-quarter core system migrations with clear milestone governance, transparent risk tracking, and sustainable team pacing.",
    responsibilitiesJson: JSON.stringify([
      "Manage scope, budget, and cutover checklists across client and internal leads",
      "Facilitate weekly executive status briefings with concrete delivery metrics",
      "Protect engineering focus by resolving requirement ambiguity early",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years leading B2B software delivery or systems integration projects",
      "Track record of on-schedule production launches without chronic overtime",
      "Fluency in Japanese enterprise stakeholder communication",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-27",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-job-5",
    region: "jp" as const,
    slug: "jp-security-compliance-specialist",
    title: "Security & ISMS Compliance Engineer",
    department: "Operations",
    location: "Minato-ku, Tokyo",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "¥7,800,000 – ¥10,500,000 JPY",
    hiringTrack: "Mid-Career",
    summary:
      "Own application security reviews, ISO 27001 controls, and automated audit evidence across client and internal environments.",
    responsibilitiesJson: JSON.stringify([
      "Run threat modeling and pre-release security checklists with product squads",
      "Manage vulnerability remediation SLAs and SSO governance",
      "Support enterprise client security questionnaires and annual audits",
    ]),
    requirementsJson: JSON.stringify([
      "3+ years in cloud security engineering, DevSecOps, or ISMS operations",
      "Practical knowledge of OWASP controls, IAM, and audit logging",
      "Clear documentation skills in Japanese (English reading a plus)",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-02",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-job-6",
    region: "jp" as const,
    slug: "jp-technical-recruiter-hr",
    title: "Technical Recruiter & Hiring Operations",
    department: "People",
    location: "Minato-ku, Tokyo",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "¥6,000,000 – ¥8,000,000 JPY",
    hiringTrack: "Mid-Career",
    summary:
      "Partner with engineering managers to run fair, fast hiring processes across both our New Graduate and Mid-Career tracks.",
    responsibilitiesJson: JSON.stringify([
      "Coordinate candidate interviews, feedback calibration, and 3-day response SLAs",
      "Publish authentic engineer interviews and transparent compensation guides",
      "Track funnel conversion metrics inside our Hiring Hub workspace",
    ]),
    requirementsJson: JSON.stringify([
      "3+ years recruiting software engineers or technical consultants in Japan",
      "Strong organizational habits and candidate-first communication",
      "Interest in structured interviewing and transparent employer branding",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-04",
    isSample: true,
    customized: false,
  },

  // AE Jobs (6 live roles — Dubai / GCC Advisory)
  {
    sampleKey: "ae-job-1",
    region: "ae" as const,
    slug: "ae-senior-manager-gcc-structuring",
    title: "Senior Manager, GCC Corporate Structuring",
    department: "Advisory",
    location: "DIFC, Dubai, UAE",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "AED 36,000 – 44,000 / mo",
    hiringTrack: "Experienced",
    summary:
      "Lead DIFC, ADGM, and Saudi MISA entity launches for international technology and industrial groups entering the Gulf.",
    responsibilitiesJson: JSON.stringify([
      "Advise C-suite clients on licensing jurisdiction, ownership, and governance",
      "Coordinate legal counsel, regulators, and corporate banking partners",
      "Mentor a team of 4 associates on regulatory dossier quality",
    ]),
    requirementsJson: JSON.stringify([
      "6+ years in UAE / GCC corporate structuring, regulatory advisory, or legal ops",
      "Direct experience with DIFC, ADGM, or Saudi MISA licensing workflows",
      "Crisp executive writing in English (Arabic fluency strongly valued)",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-17",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-job-2",
    region: "ae" as const,
    slug: "ae-corporate-tax-director",
    title: "Manager, UAE Corporate Tax & Treasury",
    department: "Finance Advisory",
    location: "DIFC, Dubai, UAE",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "AED 30,000 – 38,000 / mo",
    hiringTrack: "Experienced",
    summary:
      "Design compliant UAE Corporate Tax frameworks and multi-currency close calendars for regional holding groups.",
    responsibilitiesJson: JSON.stringify([
      "Review FTA registration, transfer pricing documentation, and filing controls",
      "Standardize monthly consolidation reporting across UAE and KSA entities",
      "Deliver practical workshops for client finance directors",
    ]),
    requirementsJson: JSON.stringify([
      "5+ years in corporate tax, IFRS consolidation, or Big 4 regional advisory",
      "ACA, ACCA, CPA, or equivalent professional finance qualification",
      "Proven command of UAE Federal Decree-Law on Corporate Tax",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-21",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-job-3",
    region: "ae" as const,
    slug: "ae-operations-systems-consultant",
    title: "Operations & Digital Systems Consultant",
    department: "Client Delivery",
    location: "Dubai / Riyadh",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "AED 24,000 – 31,000 / mo",
    hiringTrack: "Experienced",
    summary:
      "Implement ERP reporting, approval governance, and operational KPI workflows for multi-entity GCC enterprises.",
    responsibilitiesJson: JSON.stringify([
      "Map cross-border procurement and finance bottlenecks on site",
      "Configure clean reporting pipelines and operator SOP manuals",
      "Track post-launch adoption metrics for 90 days after handover",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years in management consulting, ERP rollout, or business operations",
      "Strong data modeling habits in SQL, BI tools, or financial systems",
      "Availability for periodic client travel between Dubai, Abu Dhabi, and Riyadh",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-26",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-job-4",
    region: "ae" as const,
    slug: "ae-talent-partner-gulf-hubs",
    title: "Regional Talent & Mobility Partner",
    department: "People",
    location: "DIFC, Dubai, UAE",
    employmentType: "Full-time",
    workMode: "Hybrid",
    compensationRange: "AED 22,000 – 28,000 / mo",
    hiringTrack: "Experienced",
    summary:
      "Build client launch teams across Dubai and Riyadh with structured scorecards, transparent pipelines, and compliant relocation.",
    responsibilitiesJson: JSON.stringify([
      "Run end-to-end hiring for senior engineering and commercial roles",
      "Coordinate MOHRE, DIFC, and Golden Visa onboarding timelines",
      "Maintain hiring conversion dashboards for client founders",
    ]),
    requirementsJson: JSON.stringify([
      "4+ years in executive or technical recruiting across the MENA region",
      "Working knowledge of UAE employment law and visa processing",
      "High responsiveness and structured candidate communication",
    ]),
    status: "open" as const,
    publishedAt: "2026-11-29",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-job-5",
    region: "ae" as const,
    slug: "ae-research-analyst-gcc-policy",
    title: "Regulatory & Market Research Analyst",
    department: "Advisory",
    location: "Dubai, UAE",
    employmentType: "Full-time",
    workMode: "On-site",
    compensationRange: "AED 16,000 – 21,000 / mo",
    hiringTrack: "Early Career",
    summary:
      "Produce factual sector briefs, licensing matrices, and macroeconomic benchmarks for market-entry engagements.",
    responsibilitiesJson: JSON.stringify([
      "Track UAE and Saudi commercial, tax, and free-zone regulatory updates",
      "Build verifiable market sizing models and partner shortlists",
      "Prepare crisp board-ready briefs with zero filler prose",
    ]),
    requirementsJson: JSON.stringify([
      "2+ years in commercial research, advisory analysis, or policy review",
      "Strong quantitative accuracy and primary-source verification habits",
      "Fluent English; Arabic reading and writing is a strong advantage",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-01",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-job-6",
    region: "ae" as const,
    slug: "ae-client-engagement-director",
    title: "Commercial Partnerships Director",
    department: "Commercial",
    location: "DIFC, Dubai, UAE",
    employmentType: "Contract",
    workMode: "Hybrid",
    compensationRange: "AED 32,000 – 40,000 / mo",
    hiringTrack: "Experienced",
    summary:
      "Cultivate institutional relationships with family offices, free-zone authorities, and international founders expanding into the UAE.",
    responsibilitiesJson: JSON.stringify([
      "Represent the firm at DIFC, ADGM, and international trade briefings",
      "Scope multi-workstream advisory proposals with delivery partners",
      "Lead quarterly executive roundtables in Dubai and Abu Dhabi",
    ]),
    requirementsJson: JSON.stringify([
      "7+ years in B2B advisory business development across the Gulf",
      "Established network with enterprise leaders and institutional partners",
      "Track record of transparent, long-term client retention",
    ]),
    status: "open" as const,
    publishedAt: "2026-12-04",
    isSample: true,
    customized: false,
  },
];

export const SAMPLE_INTERVIEWS = [
  // US Interviews
  {
    sampleKey: "us-int-1",
    region: "us" as const,
    slug: "daniel-brooks-principal-architect",
    employeeName: "Daniel Brooks",
    roleTitle: "Principal Systems Architect",
    department: "Engineering",
    tenure: "4 years at Northline",
    quote:
      "We ship software that runs on real factory floors. When a telemetry update saves a shift supervisor two hours of manual checks, you hear about it the next morning.",
    dayScheduleJson: JSON.stringify([
      { time: "08:45", activity: "Review overnight edge-collector latency logs from 14 client plants" },
      { time: "10:00", activity: "Architecture design review for bidirectional NetSuite sync" },
      { time: "13:30", activity: "Pairing session with two backend engineers on ingestion retries" },
      { time: "16:00", activity: "Customer check-in with an Ohio plant operations lead" },
    ]),
    storyBody:
      "Before joining Northline in Austin, Daniel spent six years building consumer web backends where impact felt abstract. Here, every deployment connects directly to physical operations. Teams write concise RFCs, keep meetings under four hours a week, and protect uninterrupted afternoon engineering blocks.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait2.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait2.sourceNote,
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-int-2",
    region: "us" as const,
    slug: "hannah-sato-delivery-lead",
    employeeName: "Hannah Sato",
    roleTitle: "Engineering Manager, Field Platforms",
    department: "Client Delivery",
    tenure: "3 years at Northline",
    quote:
      "No one here hides behind ticket queues. Engineers sit with operators during rollout week so edge cases are fixed in hours instead of quarters.",
    dayScheduleJson: JSON.stringify([
      { time: "09:00", activity: "15-minute delivery standup across Austin and Chicago squads" },
      { time: "10:30", activity: "1:1 career calibration with a senior frontend engineer" },
      { time: "14:00", activity: "Usability walkthrough of offline tablet inspection forms" },
      { time: "16:30", activity: "Wrap weekly release notes and verify zero open P1 alerts" },
    ]),
    storyBody:
      "Hannah joined as a staff engineer and stepped into management after leading our Highland Utility rollout. She credits transparent scope planning and realistic deadlines for the team's 94% annual retention rate.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait1.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait1.sourceNote,
    isSample: true,
    customized: false,
  },

  // JP Interviews
  {
    sampleKey: "jp-int-1",
    region: "jp" as const,
    slug: "haruka-takahashi-eng-manager",
    employeeName: "Haruka Takahashi",
    roleTitle: "Engineering Manager, Cloud Modernization",
    department: "Engineering",
    tenure: "5 years at Kuroda SI",
    quote:
      "We do not treat overtime as dedication. Clear specifications, automated dual-run checks, and honest schedules let our teams launch major migrations calmly.",
    dayScheduleJson: JSON.stringify([
      { time: "09:30", activity: "Check automated nightly test suite and cloud cost telemetry" },
      { time: "11:00", activity: "Technical specification review with Kanto Logistics IT leads" },
      { time: "14:00", activity: "Code review and mentorship with two 2026 New Graduate engineers" },
      { time: "17:30", activity: "Update sprint risk board and close out by 18:15" },
    ]),
    storyBody:
      "Haruka joined Kuroda Systems Integration mid-career after working at a large traditional vendor where engineers rarely spoke directly with clients. At Kuroda, prime-contract teams own architecture end to end, with average monthly overtime held under 11 hours.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait1.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait1.sourceNote,
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-int-2",
    region: "jp" as const,
    slug: "kenji-morita-principal-architect",
    employeeName: "Kenji Morita",
    roleTitle: "Principal Infrastructure Architect",
    department: "Engineering",
    tenure: "7 years at Kuroda SI",
    quote:
      "New graduates and mid-career specialists sit on the same design table here. Good architecture arguments win regardless of seniority.",
    dayScheduleJson: JSON.stringify([
      { time: "09:15", activity: "Review pull requests for Terraform IAM baseline modules" },
      { time: "10:30", activity: "Internal bi-weekly cloud reliability clinic" },
      { time: "13:30", activity: "Load-testing rehearsal for seasonal retail order peaks" },
      { time: "16:30", activity: "Interview candidate on system trade-offs and database design" },
    ]),
    storyBody:
      "Kenji designed our standardized AWS migration playbook now used across 18 enterprise warehouses. He actively mentors the New Graduate engineering cohort every spring.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait2.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait2.sourceNote,
    isSample: true,
    customized: false,
  },

  // AE Interviews
  {
    sampleKey: "ae-int-1",
    region: "ae" as const,
    slug: "nadia-mansour-advisory-director",
    employeeName: "Nadia Mansour",
    roleTitle: "Director, Regulatory & Market Entry",
    department: "Advisory",
    tenure: "4 years at Meridian Gulf",
    quote:
      "Founders expanding to Dubai want verified timelines, not vague optimism. We map every regulatory dependency on day one so launch dates hold.",
    dayScheduleJson: JSON.stringify([
      { time: "08:30", activity: "Review DIFC licensing submissions and bank compliance feedback" },
      { time: "10:30", activity: "Kickoff workshop with an incoming European logistics CFO" },
      { time: "14:00", activity: "Cross-check Saudi MISA commercial registration updates" },
      { time: "16:30", activity: "Brief associate analysts on weekly client status memos" },
    ]),
    storyBody:
      "Nadia has overseen 38 market-entry mandates across DIFC, ADGM, and Riyadh. Her team operates with strict written checklists and direct partner access on every account.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait1.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait1.sourceNote,
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-int-2",
    region: "ae" as const,
    slug: "tariq-al-haddad-operations-lead",
    employeeName: "Tariq Al-Haddad",
    roleTitle: "Principal, Finance Operations",
    department: "Finance Advisory",
    tenure: "3 years at Meridian Gulf",
    quote:
      "When you shorten a nine-entity monthly close from eighteen days to eight, executive teams finally make capital decisions with current data.",
    dayScheduleJson: JSON.stringify([
      { time: "09:00", activity: "Audit multi-currency intercompany reconciliation logs" },
      { time: "11:00", activity: "Working session with a maritime client's Abu Dhabi controller" },
      { time: "14:30", activity: "Technical interview for a Corporate Tax Manager candidate" },
      { time: "17:00", activity: "Publish quarterly GCC tax compliance bulletin" },
    ]),
    storyBody:
      "Tariq leads our cross-border finance practice between Dubai and Riyadh, combining statutory tax rigor with hands-on ERP implementation.",
    portraitUrl: SITE_MEDIA_ASSETS.interviewPortrait2.url,
    imageProvenance: "ai_generated" as const,
    imageSourceNote: SITE_MEDIA_ASSETS.interviewPortrait2.sourceNote,
    isSample: true,
    customized: false,
  },
];

export const SAMPLE_NEWS = [
  // US News
  {
    sampleKey: "us-news-1",
    region: "us" as const,
    slug: "us-news-soc2-type-ii-2026",
    category: "Compliance",
    title: "Northline Completes Annual SOC 2 Type II Audit With Zero Exceptions",
    summary:
      "Independent auditors verified security, availability, and processing integrity controls across all 42 active industrial deployments.",
    body:
      "Our annual SOC 2 Type II report is now available to enterprise security teams under NDA. Key upgrades in 2026 include automated key rotation across edge collectors and immutable deployment audit logs.",
    publishedAt: "2026-11-12",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-news-2",
    region: "us" as const,
    slug: "us-news-chicago-delivery-office",
    category: "Expansion",
    title: "Opening Our Midwest Solutions Engineering Office in Chicago",
    summary:
      "New client delivery hub reduces on-site travel time for Great Lakes manufacturing customers and adds 12 technical roles.",
    body:
      "Following rapid adoption across Ohio, Michigan, and Illinois plants, Northline has opened a dedicated solutions engineering hub in downtown Chicago to support on-site PLC commissioning and operator training.",
    publishedAt: "2026-10-04",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "us-news-3",
    region: "us" as const,
    slug: "us-news-q3-reliability-report",
    category: "Operations",
    title: "Q3 2026 Platform Uptime Report: 99.98% Telemetry Ingestion Availability",
    summary:
      "Published quarterly metrics covering 1.4 billion industrial sensor events processed with zero data loss.",
    body:
      "Every quarter we publish transparent operational metrics for clients and prospective engineers. During Q3 2026, median ingestion latency held at 118ms across all regional clusters.",
    publishedAt: "2026-09-01",
    isSample: true,
    customized: false,
  },

  // JP News
  {
    sampleKey: "jp-news-1",
    region: "jp" as const,
    slug: "jp-news-2027-new-grad-recruiting",
    category: "Recruitment",
    title: "2027 New Graduate & Mid-Career Engineering Track Applications Now Open",
    summary:
      "Published full compensation bands, 3-month technical training curriculum, and team interview guides on our Hiring Hub.",
    body:
      "Kuroda Systems Integration has opened applications for our 2027 New Graduate Software Engineer track alongside six mid-career specialist positions in Tokyo and remote Japan.",
    publishedAt: "2026-11-15",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-news-2",
    region: "jp" as const,
    slug: "jp-news-iso27001-renewal",
    category: "Compliance",
    title: "Renewed ISO/IEC 27001:2022 Certification Across All Delivery Divisions",
    summary:
      "Completed transition to the latest international information security management standard covering cloud migration squads.",
    body:
      "The renewal validates our internal development security controls, zero-trust repository governance, and client data handling standards for enterprise finance and logistics engagements.",
    publishedAt: "2026-10-08",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "jp-news-3",
    region: "jp" as const,
    slug: "jp-news-workstyle-metrics-2026",
    category: "Company",
    title: "Annual Engineering Workstyle Report: 10.6 Hours Average Monthly Overtime",
    summary:
      "Released verified FY2026 numbers covering paid leave usage (86%), remote work ratio, and training stipends.",
    body:
      "We publish internal workstyle figures publicly every autumn so prospective candidates can evaluate engineering sustainability with verifiable facts rather than slogans.",
    publishedAt: "2026-09-10",
    isSample: true,
    customized: false,
  },

  // AE News
  {
    sampleKey: "ae-news-1",
    region: "ae" as const,
    slug: "ae-news-gcc-tax-guide-2026",
    category: "Briefing",
    title: "2026 UAE Corporate Tax & Free-Zone Qualifying Income Practical Guide",
    summary:
      "Downloadable compliance calendar and multi-entity transfer pricing checklist compiled by our DIFC finance team.",
    body:
      "Meridian Gulf Advisory released its updated 2026 operational briefing detailing substance requirements, FTA filing deadlines, and common multi-currency consolidation pitfalls across Dubai and Abu Dhabi.",
    publishedAt: "2026-11-10",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-news-2",
    region: "ae" as const,
    slug: "ae-news-riyadh-corridor-desk",
    category: "Expansion",
    title: "Launched Dedicated Dubai–Riyadh Dual-Hub Advisory Desk",
    summary:
      "Streamlined cross-border licensing and executive mobility support for companies operating simultaneously in UAE and Saudi Arabia.",
    body:
      "With 64% of our enterprise clients now operating across both Dubai and Riyadh, our dedicated corridor desk consolidates MISA licensing, RHQ compliance, and regional recruitment under one engagement lead.",
    publishedAt: "2026-10-03",
    isSample: true,
    customized: false,
  },
  {
    sampleKey: "ae-news-3",
    region: "ae" as const,
    slug: "ae-news-difc-roundtable-summary",
    category: "Events",
    title: "Key Takeaways From Our Q3 DIFC Operations & CFO Roundtable",
    summary:
      "Twenty-eight regional finance directors shared concrete benchmarks on ERP close speed and cross-border treasury visibility.",
    body:
      "Participants highlighted automated intercompany reconciliation and local hiring pipelines as the top two operational bottlenecks for scaling enterprises in the Gulf.",
    publishedAt: "2026-09-05",
    isSample: true,
    customized: false,
  },
];

let seededInProcess = false;

/**
 * Ensures initial workspace settings and multi-region sample data exist.
 * Idempotent: never overwrites user edits or production mode data.
 */
export async function ensureSeeded(): Promise<void> {
  if (seededInProcess) return;
  const db = await getDb();
  if (!db) return;

  const existingSettings = await db.select().from(workspaceSettings).limit(1);
  if (existingSettings.length > 0) {
    seededInProcess = true;
    return;
  }

  const defaultPreset = REGION_PRESETS.us;

  await db.insert(workspaceSettings).values({
    mode: "demo",
    activeRegion: "us",
    companyName: defaultPreset.companyName,
    companyTagline: defaultPreset.companyTagline,
    headquarters: defaultPreset.headquarters,
    headquartersLat: defaultPreset.headquartersLat,
    headquartersLng: defaultPreset.headquartersLng,
    contactEmail: defaultPreset.contactEmail,
    responseSlaHours: 24,
    foundedYear: defaultPreset.foundedYear,
    teamSize: defaultPreset.teamSize,
    notificationWebhookUrl: "",
    notificationEmailRecipient: "",
    autoDigestEnabled: true,
    autoDigestSchedule: "Daily at 09:00 UTC",
    mcpApiKey: generateMcpKey(),
    onboardingStep: 0,
    onboardingCompleted: false,
    seedVersion: 1,
  });

  await seedSampleRecords();
  seededInProcess = true;
}

/**
 * Inserts sample content for all 3 regions if not already present.
 */
export async function seedSampleRecords(): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const existingServices = await db.select({ id: services.id }).from(services).limit(1);
  if (existingServices.length === 0) {
    await db.insert(services).values(SAMPLE_SERVICES);
  }

  const existingCases = await db.select({ id: caseStudies.id }).from(caseStudies).limit(1);
  if (existingCases.length === 0) {
    await db.insert(caseStudies).values(SAMPLE_CASE_STUDIES);
  }

  const existingJobs = await db.select({ id: jobPostings.id }).from(jobPostings).limit(1);
  if (existingJobs.length === 0) {
    await db.insert(jobPostings).values(SAMPLE_JOBS);
  }

  const existingInterviews = await db
    .select({ id: employeeInterviews.id })
    .from(employeeInterviews)
    .limit(1);
  if (existingInterviews.length === 0) {
    await db.insert(employeeInterviews).values(SAMPLE_INTERVIEWS);
  }

  const existingNews = await db.select({ id: companyNews.id }).from(companyNews).limit(1);
  if (existingNews.length === 0) {
    await db.insert(companyNews).values(SAMPLE_NEWS);
  }

  const existingApps = await db
    .select({ id: jobApplications.id })
    .from(jobApplications)
    .limit(1);
  if (existingApps.length === 0) {
    const insertedJobs = await db.select().from(jobPostings);
    const findJob = (key: string) =>
      insertedJobs.find((j) => j.sampleKey === key) ?? insertedJobs[0];

    const sampleApps = [
      // US sample applicants across pipeline
      {
        region: "us" as const,
        job: findJob("us-job-1"),
        applicantName: "Marcus Vance",
        applicantEmail: "m.vance@example-candidate.com",
        location: "Austin, TX",
        portfolioUrl: "https://github.com/example-mvance",
        coverNote:
          "7 years building Go telemetry pipelines for oilfield and manufacturing IoT gateways. Reduced ingestion tail latency by 45% at my current team.",
        status: "new" as const,
      },
      {
        region: "us" as const,
        job: findJob("us-job-2"),
        applicantName: "Elena Kowalski",
        applicantEmail: "elena.k@example-candidate.com",
        location: "Denver, CO (Remote US)",
        portfolioUrl: "https://ekowalski-work.example.com",
        coverNote:
          "Staff frontend engineer focused on offline-first tablet apps and WCAG AA operational dashboards in React and TypeScript.",
        status: "screening" as const,
      },
      {
        region: "us" as const,
        job: findJob("us-job-3"),
        applicantName: "Devon Morales",
        applicantEmail: "devon.m@example-candidate.com",
        location: "Chicago, IL",
        portfolioUrl: "https://linkedin.com/in/example-dmorales",
        coverNote:
          "Led 12 NetSuite and SAP plant rollouts across Midwest industrial distributors.",
        status: "interview" as const,
      },
      {
        region: "us" as const,
        job: findJob("us-job-4"),
        applicantName: "Claire Lindholm",
        applicantEmail: "claire.l@example-candidate.com",
        location: "Austin, TX",
        portfolioUrl: "https://claire-systems.example.com",
        coverNote:
          "B2B systems designer specializing in Swiss typographic clarity and field-tested industrial UI kits.",
        status: "offer" as const,
      },

      // JP sample applicants
      {
        region: "jp" as const,
        job: findJob("jp-job-1"),
        applicantName: "Daiki Watanabe",
        applicantEmail: "d.watanabe@example-candidate.jp",
        location: "Setagaya-ku, Tokyo",
        portfolioUrl: "https://github.com/example-dwatanabe",
        coverNote:
          "AWS Solutions Architect with 6 years migrating enterprise logistics workloads with zero-downtime blue/green cutovers.",
        status: "new" as const,
      },
      {
        region: "jp" as const,
        job: findJob("jp-job-2"),
        applicantName: "Yui Nakamura",
        applicantEmail: "y.nakamura@example-candidate.jp",
        location: "Yokohama, Kanagawa",
        portfolioUrl: "https://github.com/example-ynakamura",
        coverNote:
          "Computer Science graduate (2027) with internship experience building TypeScript order management APIs.",
        status: "screening" as const,
      },
      {
        region: "jp" as const,
        job: findJob("jp-job-4"),
        applicantName: "Satoshi Fujimoto",
        applicantEmail: "s.fujimoto@example-candidate.jp",
        location: "Minato-ku, Tokyo",
        portfolioUrl: "https://example-fujimoto.jp",
        coverNote:
          "Enterprise PM experienced in 15+ person prime-contract modernization programs for regional banks.",
        status: "interview" as const,
      },
      {
        region: "jp" as const,
        job: findJob("jp-job-3"),
        applicantName: "Rina Kobayashi",
        applicantEmail: "r.kobayashi@example-candidate.jp",
        location: "Osaka (Remote Japan)",
        portfolioUrl: "https://rkobayashi.example.jp",
        coverNote:
          "Senior frontend engineer focused on Japanese B2B form accessibility and high-density operational tables.",
        status: "offer" as const,
      },

      // AE sample applicants
      {
        region: "ae" as const,
        job: findJob("ae-job-1"),
        applicantName: "Omar Al-Mansoori",
        applicantEmail: "omar.m@example-candidate.ae",
        location: "Dubai, UAE",
        portfolioUrl: "https://linkedin.com/in/example-omalmansoori",
        coverNote:
          "8 years advising international SaaS and industrial firms on DIFC, ADGM, and Saudi MISA market entry.",
        status: "new" as const,
      },
      {
        region: "ae" as const,
        job: findJob("ae-job-2"),
        applicantName: "Priya Nair",
        applicantEmail: "priya.n@example-candidate.ae",
        location: "Abu Dhabi, UAE",
        portfolioUrl: "https://linkedin.com/in/example-pnair",
        coverNote:
          "ACCA-qualified corporate tax manager with 6 years overseeing IFRS consolidation across Gulf subsidiaries.",
        status: "screening" as const,
      },
      {
        region: "ae" as const,
        job: findJob("ae-job-3"),
        applicantName: "Lukas Meyer",
        applicantEmail: "lukas.m@example-candidate.ae",
        location: "Dubai, UAE",
        portfolioUrl: "https://example-lmeyer.ae",
        coverNote:
          "Operations consultant experienced in cross-border ERP harmonization between Dubai and Riyadh.",
        status: "interview" as const,
      },
      {
        region: "ae" as const,
        job: findJob("ae-job-4"),
        applicantName: "Layla Haddad",
        applicantEmail: "layla.h@example-candidate.ae",
        location: "Dubai, UAE",
        portfolioUrl: "https://linkedin.com/in/example-lhaddad",
        coverNote:
          "Regional talent partner who scaled engineering and advisory hubs across MENA with structured scorecards.",
        status: "offer" as const,
      },
    ];

    await db.insert(jobApplications).values(
      sampleApps.map((item, idx) => ({
        region: item.region,
        jobId: item.job?.id ?? 1,
        jobSlug: item.job?.slug ?? "senior-backend-engineer-telemetry",
        jobTitle: item.job?.title ?? "Senior Backend Engineer",
        applicantName: item.applicantName,
        applicantEmail: item.applicantEmail,
        location: item.location,
        portfolioUrl: item.portfolioUrl,
        coverNote: item.coverNote,
        attachmentsJson: JSON.stringify([
          {
            name: `${item.applicantName.toLowerCase().replace(/\s+/g, "_")}_cv.pdf`,
            sizeBytes: 184200 + idx * 14300,
            mimeType: "application/pdf",
            sha256: crypto
              .createHash("sha256")
              .update(`sample-cv-${idx}`)
              .digest("hex")
              .slice(0, 16),
          },
        ]),
        status: item.status,
        isSample: true,
      }))
    );
  }

  const existingInquiries = await db
    .select({ id: contactInquiries.id })
    .from(contactInquiries)
    .limit(1);
  if (existingInquiries.length === 0) {
    await db.insert(contactInquiries).values([
      {
        senderName: "Robert Chen",
        senderEmail: "r.chen@mesa-manufacturing-example.com",
        companyName: "Mesa Precision Manufacturing",
        topic: "Project Scoping",
        location: "Dallas, TX",
        message:
          "We operate 6 CNC plants across Texas and want to evaluate edge telemetry integration for Q2.",
        status: "new",
      },
    ]);
  }
}

export async function getActiveSettings() {
  await ensureSeeded();
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(workspaceSettings).limit(1);
  return rows[0] ?? null;
}

export async function promoteFirstUserIfNoAdmin(userId: number) {
  const db = await getDb();
  if (!db) return;
  const existingAdmins = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.role, "admin"))
    .limit(1);
  if (existingAdmins.length === 0) {
    await db.update(users).set({ role: "admin" }).where(eq(users.id, userId));
  }
}
