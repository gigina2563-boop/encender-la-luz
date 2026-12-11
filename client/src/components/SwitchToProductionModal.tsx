import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RocketLaunch, X } from "@phosphor-icons/react";
import { toast } from "sonner";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";
import { LocationPicker } from "./LocationPicker";

export function SwitchToProductionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const utils = trpc.useUtils();

  const [step, setStep] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const [companyTagline, setCompanyTagline] = useState("");
  const [headquarters, setHeadquarters] = useState("Austin, TX, USA");
  const [coords, setCoords] = useState({ lat: "30.2672", lng: "-97.7431" });
  const [contactEmail, setContactEmail] = useState("");
  const [clearSampleData, setClearSampleData] = useState(true);
  const [initialRoleTitle, setInitialRoleTitle] = useState("Senior Full-Stack Engineer");
  const [initialRoleDepartment, setInitialRoleDepartment] = useState("Engineering");
  const [initialRoleLocation, setInitialRoleLocation] = useState("Hybrid / Remote");
  const [notificationWebhookUrl, setNotificationWebhookUrl] = useState("");
  const [notificationEmailRecipient, setNotificationEmailRecipient] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const switchMutation = trpc.workspace.switchToProduction.useMutation({
    onSuccess: () => {
      toast.success(t.prodSuccessToast);
      utils.workspace.get.invalidate();
      utils.content.overview.invalidate();
      utils.applications.list.invalidate();
      setStep(0);
      onClose();
    },
    onError: (err) => {
      setErrorMsg(err.message);
    },
  });

  if (!open) return null;

  const stepLabels = [
    t.prodStep1Label,
    t.prodStep2Label,
    t.prodStep3Label,
    t.prodStep4Label,
  ];

  const handleNext = () => {
    setErrorMsg("");
    if (step === 0) {
      if (companyName.trim().length < 2) {
        setErrorMsg("Enter your company name (at least 2 characters).");
        return;
      }
      if (companyTagline.trim().length < 4) {
        setErrorMsg("Enter a short company summary.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
        setErrorMsg(t.validationEmailInvalid);
        return;
      }
    }
    setStep((prev) => Math.min(3, prev + 1));
  };

  const handleFinish = () => {
    setErrorMsg("");
    switchMutation.mutate({
      companyName: companyName.trim(),
      companyTagline: companyTagline.trim(),
      headquarters: headquarters.trim(),
      headquartersLat: coords.lat,
      headquartersLng: coords.lng,
      contactEmail: contactEmail.trim(),
      clearSampleData,
      initialRoleTitle: initialRoleTitle.trim(),
      initialRoleDepartment: initialRoleDepartment.trim(),
      initialRoleLocation: initialRoleLocation.trim(),
      notificationWebhookUrl: notificationWebhookUrl.trim(),
      notificationEmailRecipient: notificationEmailRecipient.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prod-wizard-heading"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#1D4ED8]">
              <RocketLaunch size={18} weight="bold" />
            </div>
            <div>
              <h2
                id="prod-wizard-heading"
                className="text-lg font-semibold text-[#0F172A]"
              >
                {t.prodWizardTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[#475569]">{t.prodWizardSub}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wizard"
            className="rounded-[6px] p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        {/* Stepper pills */}
        <div className="grid grid-cols-2 gap-2 border-b border-[#E2E8F0] bg-[#F8F9FA] px-6 py-3 sm:grid-cols-4">
          {stepLabels.map((label, idx) => (
            <div
              key={label}
              className={`rounded-[6px] border px-2.5 py-1.5 font-mono text-[11px] font-medium ${
                idx === step
                  ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                  : idx < step
                    ? "border-[#CBD5E1] bg-white text-[#0F172A]"
                    : "border-[#E2E8F0] bg-transparent text-[#64748B]"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="space-y-4 overflow-y-auto px-6 py-5">
          {step === 0 && (
            <>
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-company"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.fieldCompany}
                </label>
                <input
                  id="prod-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Precision Engineering"
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prod-tagline"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Company one-line description
                </label>
                <input
                  id="prod-tagline"
                  type="text"
                  value={companyTagline}
                  onChange={(e) => setCompanyTagline(e.target.value)}
                  placeholder="Enterprise logistics software and field engineering teams."
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prod-email"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.fieldEmail}
                </label>
                <input
                  id="prod-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="hello@yourcompany.com"
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prod-hq"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.heroHq}
                </label>
                <LocationPicker
                  id="prod-hq"
                  value={headquarters}
                  onChange={setHeadquarters}
                  onCoordsChange={(lat, lng) => setCoords({ lat, lng })}
                />
              </div>
            </>
          )}

          {step === 1 && (
            <div className="space-y-4 rounded-[8px] border border-[#E2E8F0] bg-[#F8F9FA] p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={clearSampleData}
                  onChange={(e) => setClearSampleData(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8]"
                />
                <div>
                  <span className="block text-sm font-semibold text-[#0F172A]">
                    {t.prodClearSampleCheckbox}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Recommended before publishing publicly. You can always return to the regional sample presets from Admin Settings.
                  </p>
                </div>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-[#475569]">
                Publish your first real opening immediately so your Hiring Hub is live from minute one. You can batch-import up to 50 additional roles in Admin.
              </p>
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-role-title"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Role title
                </label>
                <input
                  id="prod-role-title"
                  type="text"
                  value={initialRoleTitle}
                  onChange={(e) => setInitialRoleTitle(e.target.value)}
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-role-dept"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    {t.filterDepartment}
                  </label>
                  <input
                    id="prod-role-dept"
                    type="text"
                    value={initialRoleDepartment}
                    onChange={(e) => setInitialRoleDepartment(e.target.value)}
                    className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-role-loc"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    {t.filterLocation}
                  </label>
                  <input
                    id="prod-role-loc"
                    type="text"
                    value={initialRoleLocation}
                    onChange={(e) => setInitialRoleLocation(e.target.value)}
                    className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="rounded-[8px] border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-xs leading-relaxed text-[#1E3A8A]">
                Optional step: configure a Slack Incoming Webhook URL or hiring alert email so you are notified when candidates apply. If left empty, Production mode shows a non-blocking status bar linking directly to the setup guide until configured.
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-webhook"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.notifWebhookLabel}
                </label>
                <input
                  id="prod-webhook"
                  type="url"
                  value={notificationWebhookUrl}
                  onChange={(e) => setNotificationWebhookUrl(e.target.value)}
                  placeholder="https://hooks.slack.com/services/..."
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-alert-email"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.notifEmailLabel}
                </label>
                <input
                  id="prod-alert-email"
                  type="email"
                  value={notificationEmailRecipient}
                  onChange={(e) => setNotificationEmailRecipient(e.target.value)}
                  placeholder="hiring@yourcompany.com"
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
          )}

          {errorMsg && (
            <p className="text-xs font-medium text-[#B91C1C]">{errorMsg}</p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8F9FA] px-6 py-3.5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            className="swiss-btn-secondary py-2 text-xs disabled:opacity-40"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>{t.tourPrev}</span>
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="swiss-btn-primary py-2 text-xs"
            >
              <span>{t.tourNext}</span>
              <ArrowRight size={14} weight="bold" />
            </button>
          ) : (
            <button
              type="button"
              disabled={switchMutation.isPending}
              onClick={handleFinish}
              className="swiss-btn-primary py-2 text-xs"
            >
              <Check size={14} weight="bold" />
              <span>{t.prodCompleteBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
