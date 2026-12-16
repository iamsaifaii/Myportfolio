"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { SITE_META } from "@/data/site";
import VideoShowcase from "./VideoShowcase";

function RollText({ text }: { text: string }) {
  return (
    <span className="relative inline-flex flex-col h-[1.28em] overflow-hidden leading-tight">
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span
        className="absolute top-0 inline-block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0"
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  );
}

function RollArrow() {
  return (
    <span className="relative inline-flex flex-col h-[1.2em] w-[18px] overflow-hidden flex-shrink-0">
      <ArrowRight
        size={18}
        strokeWidth={2.2}
        className="transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full group-hover:translate-x-full"
      />
      <ArrowRight
        size={18}
        strokeWidth={2.2}
        className="absolute top-0 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full -translate-x-full group-hover:translate-y-0 group-hover:translate-x-0"
        aria-hidden="true"
      />
    </span>
  );
}

export default function Hero() {
  return (
    <div className="w-full bg-[#ffffff] min-h-screen text-[#111113] overflow-x-hidden">
      <Navbar />

      <section className="w-full pt-6 sm:pt-14 md:pt-20 pb-10 sm:pb-16 md:pb-20 px-4 sm:px-8">
        <div className="max-w-[1360px] mx-auto flex flex-col items-center text-center">
          {/* Introduction Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-white border border-gray-200/90 shadow-[0_2px_10px_rgba(0,0,0,0.035)] px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-gray-700 mb-6 sm:mb-9 hover:border-gray-300 transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5722] shadow-[0_0_9px_rgba(255,87,34,0.9)] animate-pulse" />
            <span>Hey, I&apos;m Saif Ali</span>
          </motion.div>

          {/* Main Headline - Medium-light optical weight (400 / 300) strictly on 2 lines */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(1.32rem,7.1vw,4.5rem)] lg:text-[5rem] xl:text-[5.6rem] font-normal tracking-[-0.035em] leading-[1.08] text-[#0f0f11] max-w-[1120px] mx-auto"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            <span className="block whitespace-nowrap">I build websites &amp; design</span>
            <span className="block whitespace-nowrap">
              brands, <span className="text-[#8e8e93] font-light">brick by brick.</span>
            </span>
          </motion.h1>

          {/* Subtitle Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 text-sm sm:text-lg md:text-[1.2rem] leading-relaxed max-w-[740px] mx-auto mt-5 sm:mt-7 mb-8 sm:mb-12 px-1 font-normal"
            style={{ fontFamily: "var(--font-body)" }}
          >
            With 3+ years of experience building websites, designing brands, and automating
            workflows — I blend strategy with craft to help you ship faster and grow.
          </motion.p>

          {/* Call-to-Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-20"
          >
            <a
              href={SITE_META.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 sm:gap-3 bg-[#ff5722] hover:bg-[#f4511e] text-white px-6 py-3 sm:px-9 sm:py-4 rounded-full text-sm sm:text-lg font-medium tracking-tight transition-colors duration-200 cursor-pointer shadow-[0_4px_16px_rgba(255,87,34,0.25)] hover:shadow-[0_8px_24px_rgba(255,87,34,0.35)]"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <RollText text="Resume/CV" />
              <RollArrow />
            </a>

            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 sm:gap-3 bg-white hover:bg-gray-50 text-[#18181b] border border-gray-200/90 px-6 py-3 sm:px-9 sm:py-4 rounded-full text-sm sm:text-lg font-medium tracking-tight transition-colors duration-200 cursor-pointer"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              <RollText text="LinkedIn" />
              <RollArrow />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full mt-4"
        >
          <VideoShowcase />
        </motion.div>
      </section>
    </div>
  );
}
