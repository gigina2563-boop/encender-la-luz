import {
  boolean,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing Manus OAuth auth flow.
 * Deployer / first owner automatically receives admin role (never hardcode admin emails).
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Workspace-level configuration for demo vs production mode, regional preset,
 * company profile, notification channels, onboarding progress, and Manus MCP auth.
 */
export const workspaceSettings = mysqlTable("workspaceSettings", {
  id: int("id").autoincrement().primaryKey(),
  mode: mysqlEnum("mode", ["demo", "production"]).default("demo").notNull(),
  activeRegion: mysqlEnum("activeRegion", ["us", "jp", "ae"]).default("us").notNull(),
  companyName: varchar("companyName", { length: 160 }).notNull(),
  companyTagline: varchar("companyTagline", { length: 240 }).notNull(),
  headquarters: varchar("headquarters", { length: 180 }).notNull(),
  headquartersLat: varchar("headquartersLat", { length: 32 }).default("30.2672").notNull(),
  headquartersLng: varchar("headquartersLng", { length: 32 }).default("-97.7431").notNull(),
  contactEmail: varchar("contactEmail", { length: 320 }).notNull(),
  responseSlaHours: int("responseSlaHours").default(24).notNull(),
  foundedYear: int("foundedYear").default(2019).notNull(),
  teamSize: int("teamSize").default(84).notNull(),
  notificationWebhookUrl: varchar("notificationWebhookUrl", { length: 512 }).default("").notNull(),
  notificationEmailRecipient: varchar("notificationEmailRecipient", { length: 320 }).default("").notNull(),
  autoDigestEnabled: boolean("autoDigestEnabled").default(true).notNull(),
  autoDigestSchedule: varchar("autoDigestSchedule", { length: 64 }).default("Daily at 09:00 UTC").notNull(),
  mcpApiKey: varchar("mcpApiKey", { length: 128 }).notNull(),
  onboardingStep: int("onboardingStep").default(0).notNull(),
  onboardingCompleted: boolean("onboardingCompleted").default(false).notNull(),
  seedVersion: int("seedVersion").default(1).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WorkspaceSetting = typeof workspaceSettings.$inferSelect;

/**
 * Service pillars shown on Homepage section 01 and managed in Admin.
 */
export const services = mysqlTable("services", {
  id: int("id").autoincrement().primaryKey(),
  sampleKey: varchar("sampleKey", { length: 64 }),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  sortOrder: int("sortOrder").default(1).notNull(),
  slug: varchar("slug", { length: 120 }).notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  summary: text("summary").notNull(),
  deliverablesJson: text("deliverablesJson").notNull(),
  turnaround: varchar("turnaround", { length: 80 }).notNull(),
  relatedCaseSlug: varchar("relatedCaseSlug", { length: 120 }).default("").notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  customized: boolean("customized").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ServiceItem = typeof services.$inferSelect;

/**
 * Verified client case studies structured as Problem -> Execution -> Measurable Outcome.
 */
export const caseStudies = mysqlTable("caseStudies", {
  id: int("id").autoincrement().primaryKey(),
  sampleKey: varchar("sampleKey", { length: 64 }),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  clientName: varchar("clientName", { length: 160 }).notNull(),
  industry: varchar("industry", { length: 120 }).notNull(),
  title: varchar("title", { length: 180 }).notNull(),
  problem: text("problem").notNull(),
  execution: text("execution").notNull(),
  primaryMetricCount: varchar("primaryMetricCount", { length: 120 }).notNull(),
  secondaryMetricPct: varchar("secondaryMetricPct", { length: 120 }).notNull(),
  outcomeSummary: text("outcomeSummary").notNull(),
  imageUrl: varchar("imageUrl", { length: 512 }).notNull(),
  imageProvenance: mysqlEnum("imageProvenance", ["ai_generated", "original", "reference"])
    .default("ai_generated")
    .notNull(),
  imageSourceNote: varchar("imageSourceNote", { length: 240 }).default("").notNull(),
  publishedAt: varchar("publishedAt", { length: 32 }).notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  customized: boolean("customized").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CaseStudyItem = typeof caseStudies.$inferSelect;

/**
 * Open roles powering the Hero switcher, Hiring Hub (/careers), Job Detail JSON-LD,
 * Admin management, and Manus MCP tools.
 */
export const jobPostings = mysqlTable("jobPostings", {
  id: int("id").autoincrement().primaryKey(),
  sampleKey: varchar("sampleKey", { length: 64 }),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  title: varchar("title", { length: 160 }).notNull(),
  department: varchar("department", { length: 100 }).notNull(),
  location: varchar("location", { length: 140 }).notNull(),
  employmentType: varchar("employmentType", { length: 64 }).notNull(),
  workMode: varchar("workMode", { length: 64 }).default("Hybrid").notNull(),
  compensationRange: varchar("compensationRange", { length: 120 }).notNull(),
  hiringTrack: varchar("hiringTrack", { length: 80 }).default("Mid-Career").notNull(),
  summary: text("summary").notNull(),
  responsibilitiesJson: text("responsibilitiesJson").notNull(),
  requirementsJson: text("requirementsJson").notNull(),
  status: mysqlEnum("status", ["open", "paused", "closed"]).default("open").notNull(),
  publishedAt: varchar("publishedAt", { length: 32 }).notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  customized: boolean("customized").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JobPostingItem = typeof jobPostings.$inferSelect;

/**
 * Day-in-the-Life Employee Interviews for the Hiring Hub.
 */
export const employeeInterviews = mysqlTable("employeeInterviews", {
  id: int("id").autoincrement().primaryKey(),
  sampleKey: varchar("sampleKey", { length: 64 }),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  slug: varchar("slug", { length: 120 }).notNull(),
  employeeName: varchar("employeeName", { length: 120 }).notNull(),
  roleTitle: varchar("roleTitle", { length: 140 }).notNull(),
  department: varchar("department", { length: 100 }).notNull(),
  tenure: varchar("tenure", { length: 64 }).notNull(),
  quote: text("quote").notNull(),
  dayScheduleJson: text("dayScheduleJson").notNull(),
  storyBody: text("storyBody").notNull(),
  portraitUrl: varchar("portraitUrl", { length: 512 }).notNull(),
  imageProvenance: mysqlEnum("imageProvenance", ["ai_generated", "original", "reference"])
    .default("ai_generated")
    .notNull(),
  imageSourceNote: varchar("imageSourceNote", { length: 240 }).default("").notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  customized: boolean("customized").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EmployeeInterviewItem = typeof employeeInterviews.$inferSelect;

/**
 * Press releases and company announcements (/news).
 */
export const companyNews = mysqlTable("companyNews", {
  id: int("id").autoincrement().primaryKey(),
  sampleKey: varchar("sampleKey", { length: 64 }),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  category: varchar("category", { length: 64 }).notNull(),
  title: varchar("title", { length: 180 }).notNull(),
  summary: text("summary").notNull(),
  body: text("body").notNull(),
  publishedAt: varchar("publishedAt", { length: 32 }).notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  customized: boolean("customized").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CompanyNewsItem = typeof companyNews.$inferSelect;

/**
 * Job applications with multi-file attachments (SHA-256 deduplicated)
 * and 4-stage pipeline tracking in Admin.
 */
export const jobApplications = mysqlTable("jobApplications", {
  id: int("id").autoincrement().primaryKey(),
  region: mysqlEnum("region", ["us", "jp", "ae", "all"]).default("us").notNull(),
  jobId: int("jobId").notNull(),
  jobSlug: varchar("jobSlug", { length: 140 }).notNull(),
  jobTitle: varchar("jobTitle", { length: 160 }).notNull(),
  applicantName: varchar("applicantName", { length: 140 }).notNull(),
  applicantEmail: varchar("applicantEmail", { length: 320 }).notNull(),
  location: varchar("location", { length: 160 }).default("").notNull(),
  portfolioUrl: varchar("portfolioUrl", { length: 512 }).default("").notNull(),
  coverNote: text("coverNote").notNull(),
  attachmentsJson: text("attachmentsJson").notNull(),
  status: mysqlEnum("status", ["new", "screening", "interview", "offer", "archived"])
    .default("new")
    .notNull(),
  isSample: boolean("isSample").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type JobApplicationItem = typeof jobApplications.$inferSelect;

/**
 * Direct client & partnership inquiries (/contact).
 */
export const contactInquiries = mysqlTable("contactInquiries", {
  id: int("id").autoincrement().primaryKey(),
  senderName: varchar("senderName", { length: 140 }).notNull(),
  senderEmail: varchar("senderEmail", { length: 320 }).notNull(),
  companyName: varchar("companyName", { length: 160 }).default("").notNull(),
  topic: varchar("topic", { length: 80 }).notNull(),
  location: varchar("location", { length: 160 }).default("").notNull(),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "replied", "archived"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactInquiryItem = typeof contactInquiries.$inferSelect;
