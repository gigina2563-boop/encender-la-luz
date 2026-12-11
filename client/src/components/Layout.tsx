import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  GlobeSimple,
  List,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { Link, useLocation } from "wouter";
import {
  SUPPORTED_LOCALES,
  type LocaleCode,
  type RegionCode,
} from "../../../shared/types";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";
import { BrandMark } from "./BrandMark";
import { MediaProvenanceModal } from "./MediaProvenanceModal";
import { OnboardingTour } from "./OnboardingTour";
import { SwitchToProductionModal } from "./SwitchToProductionModal";

export function Layout({
  children,
  pageTitle,
}: {
  children: React.ReactNode;
  pageTitle?: string;
}) {
  const { locale, setLocale, t, regionProfile } = useLocale();
  const [location, setLocation] = useLocation();
  const utils = trpc.useUtils();

  const workspaceQuery = trpc.workspace.get.useQuery();
  const settings = workspaceQuery.data?.settings;
  const missingNotificationConfig =
    workspaceQuery.data?.missingNotificationConfig ?? false;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [prodWizardOpen, setProdWizardOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const switchRegion = trpc.workspace.switchRegion.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      utils.content.overview.invalidate();
      utils.applications.list.invalidate();
    },
  });

  const updateOnboarding = trpc.workspace.updateOnboarding.useMutation();

  useEffect(() => {
    if (pageTitle && typeof document !== "undefined") {
      document.title = pageTitle;
    }
  }, [pageTitle]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (settings) {
      setTourStep(settings.onboardingStep ?? 0);
    }
  }, [settings?.onboardingStep]);

  const activeRegion: RegionCode = settings?.activeRegion ?? "us";
  const isDemo = (settings?.mode ?? "demo") === "demo";
  const localizedRegion = regionProfile(activeRegion);
  const displayCompanyName = isDemo
    ? localizedRegion.companyName
    : settings?.companyName || t.siteTitle;

  const navItems = [
    { href: "/", label: t.navHome },
    { href: "/cases", label: t.navCases },
    { href: "/careers", label: t.navCareers },
    { href: "/news", label: t.navNews },
    { href: "/contact", label: t.navContact },
    { href: "/admin", label: t.navAdmin },
    { href: "/mcp", label: t.navMcp },
  ];

  const handleTourStepChange = (nextStep: number, completed?: boolean) => {
    setTourStep(nextStep);
    updateOnboarding.mutate({ step: nextStep, completed });
  };

  const currentLocaleObj =
    SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#FFFFFF] text-[#0F172A]">
      {/* Ultra-slim fixed primary navigation bar (56px <= 60px, clean hairline, zero pill clutter) */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="swiss-container flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 text-[#0F172A] no-underline"
          >
            <BrandMark size={24} />
            <span className="truncate text-sm font-semibold tracking-[-0.02em]">
              {displayCompanyName}
            </span>
          </Link>

          {/* Desktop restrained editorial links (underline indicator, zero pill boxes) */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-6 lg:flex"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? location === "/"
                  : location.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex h-full items-center whitespace-nowrap text-[13px] transition-colors ${
                    active
                      ? "font-semibold text-[#0F172A]"
                      : "font-medium text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#1D4ED8]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Borderless Globe Language Selector + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-1.5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-label={t.languageSelectorLabel}
                aria-expanded={langMenuOpen}
                className="inline-flex h-8 items-center gap-1.5 rounded-[4px] px-2 text-xs font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
              >
                <GlobeSimple size={15} weight="regular" className="text-[#1D4ED8]" />
                <span className="hidden sm:inline">
                  {currentLocaleObj.nativeLabel}
                </span>
                <span className="font-mono text-[11px] uppercase sm:hidden">
                  {currentLocaleObj.code}
                </span>
              </button>

              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div
                    role="menu"
                    className="absolute right-0 z-40 mt-2 w-56 rounded-[4px] border border-[#E2E8F0] bg-white py-1 shadow-lg"
                  >
                    {SUPPORTED_LOCALES.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setLocale(opt.code as LocaleCode);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                          opt.code === locale
                            ? "bg-[#F8FAFC] font-semibold text-[#1D4ED8]"
                            : "text-[#0F172A] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span>{opt.nativeLabel}</span>
                        <span className="font-mono text-[10px] text-[#64748B]">
                          {opt.code}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-[#0F172A] hover:bg-[#F8FAFC] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X size={18} weight="bold" />
              ) : (
                <List size={18} weight="bold" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E2E8F0] bg-white lg:hidden">
          <nav className="swiss-container divide-y divide-[#F1F5F9] py-2">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? location === "/"
                  : location.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-3 text-sm ${
                    active
                      ? "font-semibold text-[#1D4ED8]"
                      : "font-medium text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Midday-style ultra-slim monochrome hairline utility strip (non-fixed, zero pill clutter) */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="swiss-container flex h-9 items-center justify-between gap-4 overflow-x-auto whitespace-nowrap text-[11px] text-[#475569]">
          <div className="flex shrink-0 items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#0F172A]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isDemo ? "bg-[#1D4ED8]" : "bg-[#059669]"
                }`}
              />
              {isDemo ? t.demoWorkspaceLabel : t.productionWorkspaceLabel}
            </span>

            {isDemo && (
              <>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  |
                </span>
                <div
                  className="inline-flex items-center gap-2.5"
                  role="group"
                  aria-label={t.regionPresetLabel}
                >
                  {(
                    [
                      { code: "us", label: t.regionUsShort },
                      { code: "jp", label: t.regionJpShort },
                      { code: "ae", label: t.regionAeShort },
                    ] as const
                  ).map((preset, idx) => (
                    <React.Fragment key={preset.code}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#CBD5E1]">
                          /
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={switchRegion.isPending}
                        onClick={() =>
                          switchRegion.mutate({ region: preset.code })
                        }
                        className={`transition-colors ${
                          activeRegion === preset.code
                            ? "font-semibold text-[#1D4ED8] underline underline-offset-4"
                            : "text-[#475569] hover:text-[#0F172A]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setTourOpen(true)}
              className="font-medium text-[#334155] transition-colors hover:text-[#0F172A]"
            >
              {t.startTourBtn}
            </button>
            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="font-medium text-[#334155] transition-colors hover:text-[#0F172A]"
            >
              {t.mediaInspectorBtn}
            </button>
            {isDemo && (
              <button
                type="button"
                onClick={() => setProdWizardOpen(true)}
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
              >
                <span>{t.switchToProdBtn}</span>
                <ArrowRight size={11} weight="bold" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Automatic Missing-Config Status Banner in Production Mode (disappears once configured) */}
      {missingNotificationConfig && (
        <div role="status" className="border-b border-[#BFDBFE] bg-[#EFF6FF]">
          <div className="swiss-container flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs">
            <div className="flex items-start gap-2 text-[#1E3A8A]">
              <WarningCircle
                size={15}
                weight="bold"
                className="mt-0.5 shrink-0 text-[#1D4ED8]"
              />
              <div>
                <span className="font-semibold">{t.missingConfigTitle}: </span>
                <span>{t.missingConfigDesc}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLocation("/admin?tab=settings")}
              className="shrink-0 rounded-[4px] bg-[#1D4ED8] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              {t.missingConfigAction}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Hairline Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="swiss-container py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <BrandMark size={22} />
                <span className="text-sm font-semibold text-[#0F172A]">
                  {displayCompanyName}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#475569]">
                {isDemo ? localizedRegion.companyTagline : settings?.companyTagline}
              </p>
              <p className="mt-2 font-mono text-xs text-[#64748B]">
                {isDemo ? localizedRegion.headquarters : settings?.headquarters}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div className="space-y-2.5 text-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                  {t.navHome}
                </p>
                <ul className="space-y-2 text-[#334155]">
                  <li>
                    <Link href="/cases" className="hover:text-[#1D4ED8]">
                      {t.navCases}
                    </Link>
                  </li>
                  <li>
                    <Link href="/careers" className="hover:text-[#1D4ED8]">
                      {t.navCareers}
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="hover:text-[#1D4ED8]">
                      {t.navNews}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 text-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                  {t.navAdmin}
                </p>
                <ul className="space-y-2 text-[#334155]">
                  <li>
                    <Link href="/admin" className="hover:text-[#1D4ED8]">
                      {t.adminHeading}
                    </Link>
                  </li>
                  <li>
                    <Link href="/mcp" className="hover:text-[#1D4ED8]">
                      {t.navMcp}
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-[#1D4ED8]">
                      {t.navContact}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 text-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                  {t.mediaInspectorBtn}
                </p>
                <ul className="space-y-2 text-[#334155]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setMediaOpen(true)}
                      className="text-left hover:text-[#1D4ED8]"
                    >
                      {t.mediaInspectorTitle}
                    </button>
                  </li>
                  <li>
                    <a href="/sitemap.xml" className="hover:text-[#1D4ED8]">
                      sitemap.xml
                    </a>
                  </li>
                  <li>
                    <a href="/robots.txt" className="hover:text-[#1D4ED8]">
                      robots.txt
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B]">
            <p>
              © {new Date().getFullYear()} {displayCompanyName}. {t.footerCopyright}
            </p>
            <p className="font-mono">{settings?.contactEmail}</p>
          </div>
        </div>
      </footer>

      <MediaProvenanceModal open={mediaOpen} onClose={() => setMediaOpen(false)} />
      <SwitchToProductionModal
        open={prodWizardOpen}
        onClose={() => setProdWizardOpen(false)}
      />
      <OnboardingTour
        open={tourOpen}
        step={tourStep}
        onStepChange={handleTourStepChange}
        onClose={() => setTourOpen(false)}
        onOpenMediaInspector={() => setMediaOpen(true)}
      />
    </div>
  );
}
