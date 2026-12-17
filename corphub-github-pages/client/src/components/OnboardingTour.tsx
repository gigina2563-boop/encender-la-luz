import React from "react";
import { ArrowLeft, ArrowRight, Check, Compass, X } from "@phosphor-icons/react";
import { useLocation } from "wouter";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";

export function OnboardingTour({
  open,
  step,
  onStepChange,
  onClose,
  onOpenMediaInspector,
}: {
  open: boolean;
  step: number;
  onStepChange: (nextStep: number, completed?: boolean) => void;
  onClose: () => void;
  onOpenMediaInspector: () => void;
}) {
  const { t } = useLocale();
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();
  const switchRegion = trpc.workspace.switchRegion.useMutation({
    onSuccess: () => {
      utils.workspace.get.invalidate();
      utils.content.overview.invalidate();
      utils.applications.list.invalidate();
    },
  });

  if (!open) return null;

  const steps = [
    {
      title: t.tourStep1Title,
      body: t.tourStep1Body,
      actionLabel: t.tourStep1Action,
      onAction: () => {
        switchRegion.mutate({ region: "jp" });
        setLocation("/");
      },
    },
    {
      title: t.tourStep2Title,
      body: t.tourStep2Body,
      actionLabel: t.tourStep2Action,
      onAction: () => {
        onOpenMediaInspector();
      },
    },
    {
      title: t.tourStep3Title,
      body: t.tourStep3Body,
      actionLabel: t.tourStep3Action,
      onAction: () => {
        setLocation("/careers");
      },
    },
    {
      title: t.tourStep4Title,
      body: t.tourStep4Body,
      actionLabel: t.tourStep4Action,
      onAction: () => {
        setLocation("/admin");
      },
    },
    {
      title: t.tourStep5Title,
      body: t.tourStep5Body,
      actionLabel: t.tourStep5Action,
      onAction: () => {
        setLocation("/mcp");
      },
    },
  ];

  const clamped = Math.max(0, Math.min(steps.length - 1, step));
  const current = steps[clamped];

  return (
    <div
      className="fixed right-4 bottom-4 z-40 w-[calc(100%-2rem)] max-w-md rounded-[8px] border border-[#CBD5E1] bg-white shadow-2xl"
      role="region"
      aria-label={t.tourTitle}
    >
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
        <div className="flex items-center gap-2">
          <Compass size={18} weight="bold" className="text-[#1D4ED8]" />
          <span className="text-sm font-semibold text-[#0F172A]">{t.tourTitle}</span>
          <span className="rounded-[4px] bg-[#EFF6FF] px-2 py-0.5 font-mono text-xs font-medium text-[#1D4ED8]">
            {clamped + 1} {t.tourStepOf} {steps.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guided tour"
          className="rounded-[4px] p-1 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
        >
          <X size={16} weight="bold" />
        </button>
      </div>

      {/* Progress track */}
      <div className="h-1 w-full bg-[#F1F5F9]">
        <div
          className="h-full bg-[#1D4ED8] transition-all duration-200"
          style={{ width: `${((clamped + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="space-y-3 p-4">
        <h3 className="text-base font-semibold text-[#0F172A]">{current.title}</h3>
        <p className="text-sm leading-relaxed text-[#475569]">{current.body}</p>
        <div>
          <button
            type="button"
            onClick={current.onAction}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#1D4ED8] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
          >
            <span>{current.actionLabel}</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8F9FA] px-4 py-2.5">
        <button
          type="button"
          disabled={clamped === 0}
          onClick={() => onStepChange(clamped - 1, false)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#0F172A] disabled:opacity-40"
        >
          <ArrowLeft size={14} weight="bold" />
          <span>{t.tourPrev}</span>
        </button>

        {clamped < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => onStepChange(clamped + 1, false)}
            className="swiss-btn-primary py-1.5 text-xs"
          >
            <span>{t.tourNext}</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onStepChange(clamped, true);
              onClose();
            }}
            className="swiss-btn-primary py-1.5 text-xs"
          >
            <Check size={14} weight="bold" />
            <span>{t.tourFinish}</span>
          </button>
        )}
      </div>
    </div>
  );
}
