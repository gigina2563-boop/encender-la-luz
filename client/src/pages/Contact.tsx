import React, { useState } from "react";
import { CheckCircle, Clock, EnvelopeSimple, MapPin } from "@phosphor-icons/react";
import { Layout } from "@/components/Layout";
import { LocationPicker } from "@/components/LocationPicker";
import { useLocale } from "@/i18n/LocaleContext";
import { trpc } from "@/lib/trpc";
import type { RegionCode } from "../../../shared/types";

export default function Contact() {
  const { t, regionProfile } = useLocale();
  const workspaceQuery = trpc.workspace.get.useQuery();
  const settings = workspaceQuery.data?.settings;
  const activeRegion: RegionCode = settings?.activeRegion ?? "us";
  const isDemo = (settings?.mode ?? "demo") === "demo";
  const localizedRegion = regionProfile(activeRegion);

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [topic, setTopic] = useState("Project Scoping");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.inquiries.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (senderName.trim().length < 2) {
      nextErrors.senderName = t.validationNameRequired;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      nextErrors.senderEmail = t.validationEmailInvalid;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.validationNoteShort;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submitMutation.mutate({
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      companyName: companyName.trim(),
      topic,
      location: location.trim(),
      message: message.trim(),
    });
  };

  return (
    <Layout pageTitle="Contact Our Team | Project Scoping & Office Locations">
      <section className="py-12">
        <div className="swiss-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="lg:col-span-5">
              <span className="swiss-index">04 / CONTACT</span>
              <h1 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                {t.contactHeading}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {t.contactSub}
              </p>

              <div className="mt-8 space-y-4 rounded-[8px] border border-[#E2E8F0] bg-white p-6">
                <div className="flex items-start gap-3">
                  <MapPin size={18} weight="bold" className="mt-0.5 text-[#1D4ED8]" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#64748B]">
                      {t.heroHq}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                      {isDemo ? localizedRegion.headquarters : settings?.headquarters}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#E2E8F0] pt-4">
                  <EnvelopeSimple
                    size={18}
                    weight="bold"
                    className="mt-0.5 text-[#1D4ED8]"
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#64748B]">
                      {t.fieldEmail}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-[#0F172A]">
                      {settings?.contactEmail}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-t border-[#E2E8F0] pt-4">
                  <Clock size={18} weight="bold" className="mt-0.5 text-[#1D4ED8]" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#64748B]">
                      {t.heroSla}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                      {t.slaGuaranteeNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-4 py-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
                      <CheckCircle size={28} weight="bold" />
                    </div>
                    <h2 className="text-xl font-bold text-[#0F172A]">
                      {t.inquirySuccessMsg}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                      }}
                      className="swiss-btn-secondary"
                    >
                      {t.sendInquiryBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          {t.fieldFullName}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                        />
                        {errors.senderName && (
                          <p className="text-xs font-medium text-[#B91C1C]">
                            {errors.senderName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          {t.fieldEmail}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                        />
                        {errors.senderEmail && (
                          <p className="text-xs font-medium text-[#B91C1C]">
                            {errors.senderEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-company"
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          {t.fieldCompany}
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-topic"
                          className="block text-sm font-semibold text-[#0F172A]"
                        >
                          {t.fieldTopic}
                        </label>
                        <select
                          id="contact-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                        >
                          <option value="Project Scoping">{t.topicScoping}</option>
                          <option value="Enterprise Partnership">
                            {t.topicEnterprise}
                          </option>
                          <option value="Press & Media">{t.topicPress}</option>
                          <option value="Recruiting Inquiry">{t.topicHiring}</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-location"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        {t.fieldLocation}
                      </label>
                      <LocationPicker
                        id="contact-location"
                        value={location}
                        onChange={setLocation}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        {t.fieldMessage}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-[8px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                      />
                      {errors.message && (
                        <p className="text-xs font-medium text-[#B91C1C]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <p className="text-xs text-[#475569]">{t.slaGuaranteeNote}</p>
                      <button
                        type="submit"
                        disabled={submitMutation.isPending}
                        className="swiss-btn-primary"
                      >
                        {submitMutation.isPending ? t.submittingBtn : t.sendInquiryBtn}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
