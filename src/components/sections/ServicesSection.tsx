"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "website-design",
    title: "WEBSITE DESIGN",
    description: "Clean websites for SaaS, dashboards, and digital products",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#18181b]" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="22" height="20" rx="3" />
        <line x1="3" y1="10" x2="25" y2="10" />
        <circle cx="7" cy="7" r="0.9" fill="currentColor" />
        <circle cx="10.5" cy="7" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "mobile-apps",
    title: "MOBILE APPS",
    description: "Seamless, intuitive apps for iOS, Android, and cross-platform.",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#18181b]" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6.5" y="3" width="15" height="22" rx="3" />
        <line x1="11" y1="6" x2="17" y2="6" strokeWidth="1.5" />
        <line x1="11.5" y1="21.5" x2="16.5" y2="21.5" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "branding-logo",
    title: "BRANDING & LOGO",
    description: "Strong, memorable brand identities and logos that build trust",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="6" r="3" stroke="#18181b" strokeWidth="1.75" />
        <path d="M11.5 8.5L5 24" stroke="#18181b" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M16.5 8.5L23 24" stroke="#18181b" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M8 18H20" stroke="#18181b" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M14 18L18 13.5" stroke="#ff5722" strokeWidth="2" strokeLinecap="round" />
        <circle cx="14" cy="6" r="1.25" fill="#ff5722" />
      </svg>
    ),
  },
  {
    id: "automation-workflows",
    title: "AI & WORKFLOW AUTOMATION",
    description: "Smart CRM, lead-routing, and AI workflows that eliminate manual work.",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#18181b]" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 9.5H21.5V22C21.5 23.1 20.6 24 19.5 24H8.5C7.4 24 6.5 23.1 6.5 22V9.5Z" />
        <rect x="5" y="4" width="18" height="5.5" rx="2" />
        <line x1="11" y1="15" x2="17" y2="15" />
      </svg>
    ),
  },
  {
    id: "no-code-dev",
    title: "NO-CODE DEVELOPMENT",
    description: "Fast, scalable no-code websites — flexible and easy to manage.",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 28 28" fill="none">
        <path d="M23 5L5 13.5L13 16.5L16 23L23 5Z" stroke="#18181b" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 16.5L23 5" stroke="#ff5722" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "full-stack-dev",
    title: "FULL-STACK DEVELOPMENT",
    description: "Custom Next.js web apps and interactive digital products built for speed.",
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#18181b]" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3C14 3 8 7 8 15L11 18H17L20 15C20 7 14 3 14 3Z" />
        <circle cx="14" cy="11" r="2.5" />
        <path d="M8 15L4 18V21L8 20" />
        <path d="M20 15L24 18V21L20 20" />
        <path d="M11 21L14 25L17 21" stroke="#ff5722" strokeWidth="2" />
      </svg>
    ),
  },
];

const UPCOMING_PILLS = [
  { label: "Social Media Management", pos: "top-1 left-2 -rotate-[3deg]" },
  { label: "Video ads", pos: "top-2 right-4 rotate-[22deg]" },
  { label: "SEO", pos: "top-[46px] right-[88px] rotate-[2deg] font-semibold text-[0.75rem] sm:text-xs px-3 py-1" },
  { label: "Digital Advertising", pos: "bottom-2 left-0 -rotate-[18deg]" },
  { label: "Digital Marketing", pos: "bottom-0 left-[105px] rotate-[2deg]" },
  { label: "+ More", pos: "bottom-1 right-2 rotate-[15deg] px-3" },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full bg-white py-20 sm:py-28 md:py-32 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span
            className="text-xs sm:text-[0.8rem] font-medium tracking-[0.14em] text-[#ff5722] uppercase block mb-3 font-mono"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            MY SERVICES
          </span>

          <h2
            className="text-3xl sm:text-5xl md:text-[3.5rem] lg:text-[3.75rem] font-medium tracking-[-0.035em] leading-[1.12]"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            <span className="text-[#0f0f11] block">All the things you need</span>
            <span className="text-[#9ca3af] font-normal block mt-1">under one roof</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#f4f5f7] hover:bg-[#eceef2] rounded-2xl sm:rounded-[24px] p-7 sm:p-8 md:p-9 border border-gray-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 mb-6 flex items-center justify-start transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </div>

                <h3
                  className="text-sm sm:text-[0.95rem] font-medium tracking-tight text-[#0f0f11] uppercase mb-2.5"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {service.title}
                </h3>

                <p
                  className="text-xs sm:text-[0.875rem] text-[#52525b] leading-[1.65] font-normal"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 bg-white rounded-2xl sm:rounded-[28px] border border-gray-200/80 shadow-[0_2px_14px_rgba(0,0,0,0.03)] p-8 sm:p-10 md:p-12 overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10">
            <div
              className="text-2xl sm:text-3xl md:text-[2.2rem] lg:text-[2.35rem] leading-[1.24] tracking-[-0.035em] text-center lg:text-left flex-shrink-0"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <span className="text-[#8e8e93] font-normal block">
                New services are on the
              </span>
              <span className="text-[#0f0f11] font-medium block mt-1">
                way, Slowly but surely
              </span>
            </div>

            <div className="relative flex-shrink-0 my-2 lg:my-0">
              <Image
                src="/images/services-arrow-hires-clean.png"
                alt="Loop arrow pointing to new services"
                width={130}
                height={100}
                className="w-24 sm:w-28 md:w-32 h-auto object-contain select-none"
              />
            </div>

            <div className="relative w-[320px] h-[130px] sm:w-[350px] sm:h-[135px] flex-shrink-0 select-none scale-[0.86] sm:scale-100 origin-center">
              {UPCOMING_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className={`absolute inline-flex items-center px-3.5 py-1.5 rounded-full border border-dashed border-gray-300 bg-white/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] text-xs sm:text-[0.82rem] font-medium text-gray-700 whitespace-nowrap hover:rotate-0 hover:border-[#ff5722] hover:text-[#ff5722] transition-all duration-200 cursor-default ${pill.pos}`}
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
