import React, { useRef, useState } from "react";
import { CheckCircle, FileText, Trash, UploadSimple, X } from "@phosphor-icons/react";
import { trpc } from "@/lib/trpc";
import { useLocale } from "@/i18n/LocaleContext";
import { LocationPicker } from "./LocationPicker";
import type { AttachmentMeta } from "../../../shared/types";

async function hashFileSha256(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, 24);
  }
  return `${file.name}-${file.size}-${file.lastModified}`;
}

export function JobApplyModal({
  job,
  onClose,
}: {
  job: { id: number; title: string; location: string; department: string } | null;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const utils = trpc.useUtils();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [location, setLocation] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [attachments, setAttachments] = useState<AttachmentMeta[]>([]);
  const [duplicatesSkipped, setDuplicatesSkipped] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.applications.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      utils.applications.list.invalidate();
    },
  });

  if (!job) return null;

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const existingHashes = new Set(attachments.map((a) => a.sha256));
    const added: AttachmentMeta[] = [];
    let skipped = 0;

    for (const file of Array.from(fileList)) {
      if (attachments.length + added.length >= 10) break;
      const sha256 = await hashFileSha256(file);
      if (existingHashes.has(sha256)) {
        skipped += 1;
        continue;
      }
      existingHashes.add(sha256);
      added.push({
        name: file.name,
        sizeBytes: file.size,
        mimeType: file.type || "application/octet-stream",
        sha256,
      });
    }

    if (skipped > 0) {
      setDuplicatesSkipped((prev) => prev + skipped);
    }
    if (added.length > 0) {
      setAttachments((prev) => [...prev, ...added]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (applicantName.trim().length < 2) {
      nextErrors.applicantName = t.validationNameRequired;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      nextErrors.applicantEmail = t.validationEmailInvalid;
    }
    if (coverNote.trim().length < 10) {
      nextErrors.coverNote = t.validationNoteShort;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submitMutation.mutate({
      jobId: job.id,
      applicantName: applicantName.trim(),
      applicantEmail: applicantEmail.trim(),
      location: location.trim(),
      portfolioUrl: portfolioUrl.trim(),
      coverNote: coverNote.trim(),
      attachments,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-heading"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <p className="font-mono text-xs text-[#475569]">{t.applyRoleLabel}</p>
            <h2
              id="apply-modal-heading"
              className="mt-0.5 text-lg font-semibold text-[#0F172A]"
            >
              {job.title}
            </h2>
            <p className="text-xs text-[#475569]">
              {job.department} · {job.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="rounded-[6px] p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4 p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
              <CheckCircle size={28} weight="bold" />
            </div>
            <h3 className="text-xl font-semibold text-[#0F172A]">
              {t.applicationSuccessTitle}
            </h3>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-[#475569]">
              {t.applicationSuccessDesc}
            </p>
            <div className="pt-2">
              <button type="button" onClick={onClose} className="swiss-btn-primary">
                {t.returnHomeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 overflow-y-auto px-6 py-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="apply-name"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.fieldFullName}
                </label>
                <input
                  id="apply-name"
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
                {errors.applicantName && (
                  <p className="text-xs font-medium text-[#B91C1C]">
                    {errors.applicantName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="apply-email"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  {t.fieldEmail}
                </label>
                <input
                  id="apply-email"
                  type="email"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
                {errors.applicantEmail && (
                  <p className="text-xs font-medium text-[#B91C1C]">
                    {errors.applicantEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="apply-location"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                {t.fieldLocation}
              </label>
              <LocationPicker
                id="apply-location"
                value={location}
                onChange={setLocation}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="apply-portfolio"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                {t.fieldPortfolio}
              </label>
              <input
                id="apply-portfolio"
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="https://github.com/username"
                className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="apply-note"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                {t.fieldCoverNote}
              </label>
              <textarea
                id="apply-note"
                rows={4}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
              />
              {errors.coverNote && (
                <p className="text-xs font-medium text-[#B91C1C]">
                  {errors.coverNote}
                </p>
              )}
            </div>

            {/* Multi-file upload with automatic SHA-256 deduplication */}
            <div className="space-y-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8F9FA] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-[#0F172A]">
                  {t.fieldAttachments}
                </label>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="swiss-btn-secondary py-1.5 text-xs"
                >
                  <UploadSimple size={15} weight="bold" />
                  <span>{t.attachmentsSelectBtn}</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                  onChange={(e) => handleFilesSelected(e.target.files)}
                  className="hidden"
                />
              </div>
              <p className="text-xs text-[#475569]">{t.attachmentsHelper}</p>

              {duplicatesSkipped > 0 && (
                <p className="rounded-[6px] bg-[#EFF6FF] px-3 py-1.5 font-mono text-xs text-[#1D4ED8]">
                  {duplicatesSkipped} {t.attachmentsDedupNotice}
                </p>
              )}

              {attachments.length > 0 && (
                <ul className="divide-y divide-[#E2E8F0] rounded-[6px] border border-[#E2E8F0] bg-white">
                  {attachments.map((file) => (
                    <li
                      key={file.sha256}
                      className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <FileText size={16} className="shrink-0 text-[#1D4ED8]" />
                        <span className="truncate font-medium text-[#0F172A]">
                          {file.name}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[#475569]">
                          {(file.sizeBytes / 1024).toFixed(1)} KB · #{file.sha256.slice(0, 8)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachments((prev) =>
                            prev.filter((item) => item.sha256 !== file.sha256)
                          )
                        }
                        aria-label={`Remove ${file.name}`}
                        className="text-[#475569] hover:text-[#B91C1C]"
                      >
                        <Trash size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {submitMutation.error && (
              <p className="text-xs font-medium text-[#B91C1C]">
                {submitMutation.error.message}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4">
              <button type="button" onClick={onClose} className="swiss-btn-secondary">
                {t.backLink}
              </button>
              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="swiss-btn-primary"
              >
                {submitMutation.isPending ? t.submittingBtn : t.submitApplicationBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
