import React from "react";
import { Image, X } from "@phosphor-icons/react";
import { SITE_MEDIA_ASSETS, type ImageProvenance } from "../../../shared/types";
import { useLocale } from "@/i18n/LocaleContext";

export function ProvenanceTag({
  provenance,
  onClick,
}: {
  provenance: ImageProvenance;
  onClick?: () => void;
}) {
  const { t } = useLocale();
  const label =
    provenance === "original"
      ? t.provenanceOriginal
      : provenance === "reference"
        ? t.provenanceReference
        : t.provenanceAi;

  const badgeStyle =
    provenance === "original"
      ? "bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]"
      : provenance === "reference"
        ? "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]"
        : "bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]";

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 font-mono text-[11px] font-medium transition-colors hover:border-[#0F172A] ${badgeStyle}`}
      >
        <Image size={12} weight="bold" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 font-mono text-[11px] font-medium ${badgeStyle}`}
    >
      <Image size={12} weight="bold" />
      <span>{label}</span>
    </span>
  );
}

export function MediaProvenanceModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLocale();
  if (!open) return null;

  const assets = Object.values(SITE_MEDIA_ASSETS);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-inspector-heading"
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <h2
              id="media-inspector-heading"
              className="text-lg font-semibold text-[#0F172A]"
            >
              {t.mediaInspectorTitle}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">{t.mediaInspectorSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media inspector"
            className="rounded-[6px] p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0] overflow-y-auto px-6 py-2">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
            >
              <img
                src={asset.url}
                alt={asset.title}
                loading="lazy"
                className="h-24 w-36 shrink-0 rounded-[6px] border border-[#E2E8F0] bg-[#F1F5F9] object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0F172A]">
                    {asset.title}
                  </span>
                  <ProvenanceTag provenance={asset.provenance} />
                </div>
                <p className="mt-1 font-mono text-xs text-[#475569]">
                  {asset.usageSlot} · {asset.dimensions}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {asset.sourceNote}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-[#E2E8F0] bg-[#F8F9FA] px-6 py-3">
          <button type="button" onClick={onClose} className="swiss-btn-primary">
            {t.tourFinish}
          </button>
        </div>
      </div>
    </div>
  );
}
