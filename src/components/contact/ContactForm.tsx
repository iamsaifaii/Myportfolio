"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { CONTACT_FORM_OPTIONS, SITE_META } from "@/data/site";
import { ChipGroup } from "./ChipGroup";

interface FormState {
  name: string;
  businessName: string;
  website: string;
  services: string[];
  projectDetails: string;
  timeline: string[];
  source: string[];
  email: string;
  phone: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  businessName: "",
  website: "",
  services: [],
  projectDetails: "",
  timeline: [],
  source: [],
  email: "",
  phone: "",
};

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-200/90 bg-white px-3.5 py-2.5 text-sm text-[#111113] placeholder:text-gray-400 shadow-[0_1px_2px_rgba(0,0,0,0.03)] focus:outline-none focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/15 transition-all";

function formatInquiryLines(form: FormState): string {
  return [
    "*New Project Inquiry — Saif Ali Portfolio*",
    "",
    `Name: ${form.name.trim()}`,
    `Business: ${form.businessName.trim()}`,
    form.website.trim() ? `Website: ${form.website.trim()}` : null,
    `Services: ${form.services.join(", ")}`,
    `Start Timeline: ${form.timeline[0] ?? "Not specified"}`,
    form.source[0] ? `Source: ${form.source[0]}` : null,
    `Email: ${form.email.trim()}`,
    `WhatsApp / Mobile: ${form.phone.trim()}`,
    "",
    "Project Details:",
    form.projectDetails.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const toggleMulti = (field: "services", value: string) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      };
    });
  };

  const toggleSingle = (field: "timeline" | "source", value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: prev[field][0] === value ? [] : [value],
    }));
  };

  const whatsappInquiryUrl = `${SITE_META.whatsappUrl}?text=${encodeURIComponent(
    formatInquiryLines(form)
  )}`;

  const mailtoInquiryUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `Project Inquiry from ${form.name.trim()} (${form.businessName.trim()})`
  )}&body=${encodeURIComponent(formatInquiryLines(form))}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.businessName.trim() ||
      form.services.length === 0 ||
      !form.projectDetails.trim() ||
      form.timeline.length === 0 ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      setErrorMsg("Please complete all required fields marked with *.");
      return;
    }

    setErrorMsg("");
    setSubmitted(true);
    window.open(whatsappInquiryUrl, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="max-w-[560px] mx-auto px-4 sm:px-6 pt-10 pb-20 text-center">
        <div className="bg-[#f8f8fa] border border-gray-200/80 rounded-2xl p-7 sm:p-10">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={26} />
          </div>

          <h1
            className="text-2xl sm:text-3xl font-medium tracking-tight text-[#111113] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Inquiry ready for WhatsApp!
          </h1>

          <p
            className="text-sm text-[#52525b] leading-relaxed mb-7"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Thanks, {form.name}. Your project quotation brief has been formatted for my
            WhatsApp ({SITE_META.whatsappDisplay}). If WhatsApp did not open
            automatically, click below to send it directly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <MessageCircle size={16} />
              <span>Send on WhatsApp</span>
            </a>

            <a
              href={mailtoInquiryUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 text-[#111113] px-6 py-3 rounded-lg text-sm font-medium transition-colors"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <Mail size={16} />
              <span>Send via Email</span>
            </a>
          </div>

          <div className="mt-7 pt-5 border-t border-gray-200/80 flex items-center justify-center gap-5 text-xs text-[#6b7280]">
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_STATE);
                setSubmitted(false);
              }}
              className="hover:text-[#111113] underline cursor-pointer"
            >
              Submit another inquiry
            </button>
            <Link href="/" className="hover:text-[#111113] underline">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[560px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-20">
      <h1
        className="text-2xl sm:text-[2rem] font-medium tracking-tight text-[#111113] leading-tight"
        style={{ fontFamily: "var(--font-headline)" }}
      >
        Let&apos;s work together &mdash; Saif Ali
      </h1>

      <div
        className="mt-3 text-xs sm:text-[0.875rem] text-[#52525b] leading-relaxed space-y-1"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <p>I&apos;d love to learn more about your project!</p>
        <p>
          Please take a moment to share a few details below &mdash; this helps me
          understand your goals and craft the right design, development, or automation
          approach. Your quotation request opens directly on my WhatsApp within seconds.
        </p>
      </div>

      <div className="border-t border-gray-200/80 my-6 sm:my-7" />

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Your name <span className="text-[#ff5722]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="John Doe"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Business Name <span className="text-[#ff5722]">*</span>
          </label>
          <input
            id="contact-business"
            type="text"
            required
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            placeholder="Acme Corp"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-website"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Your website (if have)
          </label>
          <input
            id="contact-website"
            type="url"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            placeholder="https://example.com"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <p
            className="text-sm font-medium text-[#18181b] mb-2.5"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            What would you like Saif Ali to help you with?{" "}
            <span className="text-[#ff5722]">*</span>
          </p>
          <ChipGroup
            options={CONTACT_FORM_OPTIONS.services}
            selected={form.services}
            onToggle={(val) => toggleMulti("services", val)}
            ariaLabel="Services needed"
          />
        </div>

        <div>
          <label
            htmlFor="contact-details"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Tell me a bit about your business or project{" "}
            <span className="text-[#ff5722]">*</span>
          </label>
          <textarea
            id="contact-details"
            required
            rows={4}
            value={form.projectDetails}
            onChange={(e) => setForm({ ...form, projectDetails: e.target.value })}
            placeholder="Share your goals, key pages, or workflows you want to automate..."
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <div>
          <p
            className="text-sm font-medium text-[#18181b] mb-2.5"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            How soon are you planning to start?{" "}
            <span className="text-[#ff5722]">*</span>
          </p>
          <ChipGroup
            options={CONTACT_FORM_OPTIONS.timelines}
            selected={form.timeline}
            onToggle={(val) => toggleSingle("timeline", val)}
            ariaLabel="Project start timeline"
          />
        </div>

        <div>
          <p
            className="text-sm font-medium text-[#18181b] mb-2.5"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            How did you hear about me?
          </p>
          <ChipGroup
            options={CONTACT_FORM_OPTIONS.sources}
            selected={form.source}
            onToggle={(val) => toggleSingle("source", val)}
            ariaLabel="Referral source"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Your Email <span className="text-[#ff5722]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-[#18181b] mb-2"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Mobile / WhatsApp Number <span className="text-[#ff5722]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+92 300 0000000"
            className={INPUT_CLASS}
          />
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
          >
            {errorMsg}
          </p>
        )}

        <div className="border-t border-gray-200/80 pt-5 space-y-4">
          <p
            className="text-xs text-[#6b7280] leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Once you click &ldquo;Send Inquiry,&rdquo; your project quotation details open
            directly on my WhatsApp ({SITE_META.whatsappDisplay}).
          </p>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-[#ff5722] hover:bg-[#f4511e] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-[0_4px_14px_rgba(255,87,34,0.28)] transition-all cursor-pointer"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            <span>Send Inquiry</span>
            <ArrowRight size={15} strokeWidth={2.2} />
          </button>
        </div>
      </form>
    </div>
  );
}
