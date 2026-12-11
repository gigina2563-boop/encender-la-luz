/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

export type LocaleCode =
  | "en"
  | "ja"
  | "zh-CN"
  | "zh-TW"
  | "zh-HK"
  | "ko"
  | "pt-BR"
  | "es-ES"
  | "es-LA";

export interface LocaleOption {
  code: LocaleCode;
  nativeLabel: string;
  englishLabel: string;
  htmlLang: string;
}

export const SUPPORTED_LOCALES: LocaleOption[] = [
  { code: "en", nativeLabel: "English", englishLabel: "English", htmlLang: "en" },
  { code: "ja", nativeLabel: "日本語", englishLabel: "Japanese", htmlLang: "ja" },
  { code: "zh-CN", nativeLabel: "简体中文", englishLabel: "Simplified Chinese", htmlLang: "zh-Hans" },
  { code: "zh-TW", nativeLabel: "繁體中文（台灣）", englishLabel: "Traditional Chinese (Taiwan)", htmlLang: "zh-Hant-TW" },
  { code: "zh-HK", nativeLabel: "繁體中文（香港）", englishLabel: "Traditional Chinese (Hong Kong)", htmlLang: "zh-Hant-HK" },
  { code: "ko", nativeLabel: "한국어", englishLabel: "Korean", htmlLang: "ko" },
  { code: "pt-BR", nativeLabel: "Português (Brasil)", englishLabel: "Portuguese (Brazil)", htmlLang: "pt-BR" },
  { code: "es-ES", nativeLabel: "Español (España)", englishLabel: "Spanish (Spain)", htmlLang: "es-ES" },
  { code: "es-LA", nativeLabel: "Español (Latinoamérica)", englishLabel: "Spanish (Latin America)", htmlLang: "es-419" },
];

export type RegionCode = "us" | "jp" | "ae";

export type ImageProvenance = "ai_generated" | "original" | "reference";

export interface MediaAssetMeta {
  id: string;
  url: string;
  title: string;
  usageSlot: string;
  provenance: ImageProvenance;
  sourceNote: string;
  dimensions: string;
}

export const SITE_MEDIA_ASSETS: Record<string, MediaAssetMeta> = {
  heroOffice: {
    id: "hero-office",
    url: "/manus-storage/public/async-images/B9DOOiEI4bHfUzcuraBFhW/image-1.webp",
    title: "Architectural Engineering Headquarters",
    usageSlot: "Homepage Hero",
    provenance: "ai_generated",
    sourceNote: "AI-generated editorial photography (WebP). Replace in Admin Media Settings with your original office photo.",
    dimensions: "1200 x 900 (4:3)",
  },
  teamSession: {
    id: "team-session",
    url: "/manus-storage/public/async-images/B9DOOiEI4bHfUzcuraBFhW/image-2.webp",
    title: "Cross-Functional Architecture Session",
    usageSlot: "Hiring Hub & Case Study",
    provenance: "ai_generated",
    sourceNote: "AI-generated documentary photography (WebP). Replace with an original team photo before launch.",
    dimensions: "1280 x 720 (16:9)",
  },
  interviewPortrait1: {
    id: "interview-portrait-1",
    url: "/manus-storage/public/async-images/B9DOOiEI4bHfUzcuraBFhW/image-3.webp",
    title: "Engineering Lead Editorial Portrait",
    usageSlot: "Employee Interview 01",
    provenance: "ai_generated",
    sourceNote: "AI-generated editorial portrait (WebP). Replace with original staff photography.",
    dimensions: "900 x 1200 (3:4)",
  },
  interviewPortrait2: {
    id: "interview-portrait-2",
    url: "/manus-storage/public/async-images/B9DOOiEI4bHfUzcuraBFhW/image-4.webp",
    title: "Principal Architect Editorial Portrait",
    usageSlot: "Employee Interview 02",
    provenance: "ai_generated",
    sourceNote: "AI-generated editorial portrait (WebP). Replace with original staff photography.",
    dimensions: "900 x 1200 (3:4)",
  },
  caseOperations: {
    id: "case-operations",
    url: "/manus-storage/public/async-images/B9DOOiEI4bHfUzcuraBFhW/image-5.webp",
    title: "Enterprise Operations Studio",
    usageSlot: "Featured Case Study",
    provenance: "ai_generated",
    sourceNote: "AI-generated architectural photograph (WebP). Replace with verified client project photography.",
    dimensions: "1280 x 720 (16:9)",
  },
};

export interface AttachmentMeta {
  name: string;
  sizeBytes: number;
  mimeType: string;
  sha256: string;
  storageKey?: string;
}

export interface DayScheduleEntry {
  time: string;
  activity: string;
}

export type ApplicationStage = "new" | "screening" | "interview" | "offer" | "archived";

export const APPLICATION_STAGES: ApplicationStage[] = [
  "new",
  "screening",
  "interview",
  "offer",
];

export interface RegionProfilePreset {
  code: RegionCode;
  cityLabel: string;
  countryLabel: string;
  companyName: string;
  companyTagline: string;
  headquarters: string;
  headquartersLat: string;
  headquartersLng: string;
  contactEmail: string;
  foundedYear: number;
  teamSize: number;
  currency: string;
  industryLabel: string;
}

export const REGION_PRESETS: Record<RegionCode, RegionProfilePreset> = {
  us: {
    code: "us",
    cityLabel: "Austin, TX",
    countryLabel: "United States",
    companyName: "Northline Industrial Systems",
    companyTagline: "Control software and field telemetry for North American manufacturers.",
    headquarters: "408 Congress Ave, Suite 600, Austin, TX 78701, USA",
    headquartersLat: "30.2672",
    headquartersLng: "-97.7431",
    contactEmail: "hello@northline-example.com",
    foundedYear: 2019,
    teamSize: 84,
    currency: "USD",
    industryLabel: "B2B Industrial Software",
  },
  jp: {
    code: "jp",
    cityLabel: "Tokyo",
    countryLabel: "Japan",
    companyName: "Kuroda Systems Integration",
    companyTagline: "Core enterprise systems, cloud migration, and dedicated engineering teams in Tokyo.",
    headquarters: "2-14-8 Toranomon, Minato-ku, Tokyo 105-0001, Japan",
    headquartersLat: "35.6684",
    headquartersLng: "139.7495",
    contactEmail: "recruit-info@kuroda-si-example.jp",
    foundedYear: 2014,
    teamSize: 162,
    currency: "JPY",
    industryLabel: "Enterprise Systems Integrator",
  },
  ae: {
    code: "ae",
    cityLabel: "Dubai",
    countryLabel: "UAE",
    companyName: "Meridian Gulf Advisory",
    companyTagline: "Operational infrastructure, regulatory setup, and digital transformation across the GCC.",
    headquarters: "Gate Village Building 8, Level 4, DIFC, Dubai, UAE",
    headquartersLat: "25.2114",
    headquartersLng: "55.2809",
    contactEmail: "advisory@meridiangulf-example.ae",
    foundedYear: 2018,
    teamSize: 68,
    currency: "AED",
    industryLabel: "Regional Corporate Advisory",
  },
};
