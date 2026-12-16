"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { BrandBadge } from "@/components/brand/SaifWordmark";
import { FAQ_ITEMS, SITE_META } from "@/data/site";

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#25D366" />
      <path
        d="M16.4 14.3C16.15 14.18 14.94 13.58 14.71 13.5C14.48 13.42 14.32 13.38 14.15 13.62C13.98 13.86 13.52 14.41 13.38 14.57C13.24 14.73 13.09 14.75 12.84 14.63C12.59 14.51 11.79 14.24 10.84 13.39C10.1 12.73 9.61 11.92 9.46 11.67C9.31 11.42 9.45 11.29 9.57 11.16C9.68 11.05 9.82 10.87 9.94 10.72C10.07 10.57 10.11 10.46 10.19 10.29C10.27 10.13 10.23 9.98 10.17 9.86C10.11 9.74 9.61 8.53 9.41 8.04C9.21 7.56 9.01 7.63 8.86 7.62H8.39C8.23 7.62 7.96 7.68 7.74 7.93C7.51 8.17 6.88 8.77 6.88 9.98C6.88 11.19 7.76 12.36 7.89 12.53C8.01 12.69 9.63 15.19 12.11 16.26C12.7 16.51 13.16 16.66 13.52 16.78C14.11 16.97 14.65 16.94 15.08 16.88C15.56 16.81 16.54 16.28 16.75 15.7C16.95 15.12 16.95 14.62 16.89 14.52C16.83 14.42 16.65 14.36 16.4 14.3Z"
        fill="white"
      />
    </svg>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faqs"
      className="w-full bg-white py-20 sm:py-28 md:py-32 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <span
            className="text-xs sm:text-[0.8rem] font-medium tracking-[0.14em] text-[#ff5722] uppercase block mb-2.5 font-mono"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            FAQS
          </span>

          <h2
            className="text-3xl sm:text-5xl md:text-[3.25rem] tracking-[-0.035em] leading-[1.1]"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            <span className="text-[#9ca3af] font-normal block">Frequently</span>
            <span className="text-[#0f0f11] font-medium block mt-0.5">
              asked questions
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Card: Book an intro call */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-[#f4f5f7] rounded-2xl sm:rounded-[22px] p-7 sm:p-9 border border-gray-200/60 flex flex-col items-center text-center"
          >
            <div className="mb-5">
              <BrandBadge size={56} />
            </div>

            <h3
              className="text-xl sm:text-[1.4rem] font-medium tracking-tight text-[#0f0f11] mb-1.5"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Book an intro call
            </h3>

            <p
              className="text-xs sm:text-[0.82rem] text-[#6b7280] mb-6"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Let&apos;s discuss your design, web, or automation project.
            </p>

            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#ff5722] hover:bg-[#f4511e] text-white rounded-full py-3.5 px-6 text-sm font-medium transition-colors duration-200 shadow-[0_6px_18px_rgba(255,87,34,0.26)] mb-6"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <span>Book a Free Call</span>
              <ArrowRight size={15} strokeWidth={2.2} />
            </Link>

            <a
              href={SITE_META.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-left group"
            >
              <span className="w-9 h-9 rounded-full bg-white shadow-xs border border-gray-200/70 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <WhatsAppIcon />
              </span>
              <span
                className="text-xs font-medium text-[#27272a] group-hover:text-black leading-snug max-w-[165px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Do you prefer whatsapp communication?
              </span>
            </a>
          </motion.div>

          {/* Right Column: FAQ Accordion List */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="bg-[#f4f5f7] hover:bg-[#eff0f3] rounded-xl sm:rounded-2xl border border-gray-200/50 transition-colors duration-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-[1.15rem] text-left cursor-pointer"
                  >
                    <span
                      className="text-sm sm:text-[0.95rem] font-medium text-[#111113]"
                      style={{ fontFamily: "var(--font-headline)" }}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`text-[#52525b] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <Plus size={17} strokeWidth={2} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="px-5 sm:px-6 pb-5 text-xs sm:text-[0.875rem] text-[#52525b] leading-[1.65] max-w-[740px]"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
