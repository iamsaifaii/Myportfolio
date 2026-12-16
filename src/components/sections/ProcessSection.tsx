"use client";

import { motion } from "framer-motion";
import React from "react";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  stat: string;
  statCaption: string;
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "understand",
    title: "Understand",
    description:
      "I start by deeply understanding your brand, audience, and goals — uncovering insights that guide every design and automation decision I make.",
    stat: "3 + yrs",
    statCaption: "Creative and Digital experiences",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M7 4.5H15.5L20.5 9.5V22.5C20.5 23.3 19.8 24 19 24H7C6.2 24 5.5 23.3 5.5 22.5V6C5.5 5.2 6.2 4.5 7 4.5Z"
          stroke="#18181b"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15 4.5V9.5H20" stroke="#18181b" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="9" y1="13" x2="14" y2="13" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="17.5" cy="18.5" r="2.6" stroke="#ff5722" strokeWidth="1.65" />
        <path d="M19.5 20.5L21.5 22.5" stroke="#ff5722" strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "design",
    title: "Design & Build",
    description:
      "I craft purposeful websites, brands, and automated workflows that balance visual clarity with speed — always aligned with your vision.",
    stat: "44 +",
    statCaption: "Projects Delivered across worldwide",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M7 20C5.5 14 8.5 7.5 15.5 6.5" stroke="#18181b" strokeWidth="1.65" strokeLinecap="round" />
        <path d="M13.5 4.5L16.5 6.5L14 9" stroke="#18181b" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 19.5L6.5 21L5.5 17.8" stroke="#18181b" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="13" y="13" width="9" height="7.5" rx="1.6" stroke="#ff5722" strokeWidth="1.65" />
        <circle cx="17.5" cy="16.75" r="1.25" fill="#ff5722" />
      </svg>
    ),
  },
  {
    id: "deliver",
    title: "Deliver",
    description:
      "I ship high-quality outputs, refining through direct feedback loops to ensure the final product makes a lasting impact on your business.",
    stat: "92%",
    statCaption: "Repeat clients, Strong trust and long-term partnerships",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M5.5 19H9.5L14.5 21.5H20.5C21.5 21.5 22.3 20.8 22.3 19.9C22.3 19.1 21.7 18.5 20.9 18.5H15.5"
          stroke="#18181b"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 19V16.8C9.5 16 10.2 15.5 11 15.5H14.5C15.3 15.5 16 16.1 16 16.9C16 17.7 15.4 18.4 14.5 18.4H12"
          stroke="#18181b"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="5" y="17.5" width="4.5" height="6" rx="1" stroke="#18181b" strokeWidth="1.65" />
        <path
          d="M14.5 12.6C14.5 12.6 11 10.3 11 7.9C11 6.6 12 5.7 13.1 5.7C13.8 5.7 14.3 6.1 14.5 6.6C14.7 6.1 15.2 5.7 15.9 5.7C17 5.7 18 6.6 18 7.9C18 10.3 14.5 12.6 14.5 12.6Z"
          stroke="#ff5722"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="w-full bg-white py-20 sm:py-28 md:py-32 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 sm:mb-20"
        >
          <span
            className="text-xs sm:text-[0.8rem] font-medium tracking-[0.14em] text-[#ff5722] uppercase block mb-2.5 font-mono"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            HOW I WORK
          </span>

          <h2
            className="text-3xl sm:text-5xl md:text-[3.25rem] lg:text-[3.6rem] tracking-[-0.035em] leading-[1.1]"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            <span className="text-[#9ca3af] font-normal block">Simple steps,</span>
            <span className="text-[#0f0f11] font-medium block mt-0.5">
              extraordinary result.
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 flex items-center justify-start mb-5">
                  {step.icon}
                </div>

                <h3
                  className="text-lg sm:text-xl font-medium tracking-tight text-[#0f0f11] mb-2.5"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {step.title}
                </h3>

                <p
                  className="text-sm sm:text-[0.92rem] text-[#52525b] leading-[1.6] font-normal max-w-[360px]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {step.description}
                </p>
              </div>

              <div className="mt-8 sm:mt-10 flex items-center gap-3.5 sm:gap-4">
                <span
                  className="text-4xl sm:text-[2.75rem] lg:text-[3.25rem] font-medium tracking-[-0.035em] text-[#b4b6bc] leading-none whitespace-nowrap"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {step.stat}
                </span>
                <span
                  className="text-[11px] sm:text-xs text-[#52525b] leading-[1.38] max-w-[145px] font-normal"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {step.statCaption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
