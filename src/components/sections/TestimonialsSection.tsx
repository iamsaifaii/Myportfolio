"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SaifWordmark } from "@/components/brand/SaifWordmark";
import {
  TESTIMONIALS_LEFT,
  TESTIMONIALS_RIGHT,
  TestimonialItem,
} from "@/data/site";

function LinkedInBadge() {
  return (
    <span
      className="w-[18px] h-[18px] rounded-[3px] bg-[#0a66c2] text-white inline-flex items-center justify-center flex-shrink-0"
      aria-label="LinkedIn"
    >
      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.01 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.01V13.36C13.01 13.02 13.04 12.69 13.14 12.45C13.41 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
      </svg>
    </span>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-200/50 flex flex-col justify-between gap-5">
      <div>
        <div className="w-11 h-11 rounded-full overflow-hidden bg-gray-100 mb-4 relative">
          <Image
            src={item.avatar}
            alt={item.name}
            fill
            sizes="44px"
            className="object-cover grayscale"
          />
        </div>

        <p
          className="text-[0.875rem] leading-[1.6] text-[#1f2024] font-normal whitespace-pre-line"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {item.quote}
        </p>
      </div>

      <div className="flex items-end justify-between gap-3 pt-1">
        <div>
          <p
            className="text-[0.83rem] font-medium text-[#111113] leading-snug"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {item.name}
          </p>
          <p
            className="text-[0.74rem] text-[#71717a] leading-snug mt-0.5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {item.role}
          </p>
        </div>
        <LinkedInBadge />
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#f4f5f7] py-12 sm:py-16 lg:py-0 px-4 sm:px-6 md:px-8 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 pt-6 sm:pt-10 lg:pt-24 lg:pb-12 flex flex-col justify-between"
          >
            <div>
              <span
                className="text-xs sm:text-[0.8rem] font-medium tracking-[0.14em] text-[#ff5722] uppercase block mb-2.5 font-mono"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                TESTIMONIALS
              </span>

              <h2
                className="text-3xl sm:text-4xl md:text-[2.65rem] tracking-[-0.035em] leading-[1.15]"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                <span className="text-[#9ca3af] font-normal block">
                  Real words from those
                </span>
                <span className="block mt-0.5">
                  <span className="text-[#9ca3af] font-normal">who </span>
                  <span className="text-[#0f0f11] font-medium">trusted my work</span>
                </span>
              </h2>
            </div>

            {/* Vertical Rotated 'saif ali' Watermark (Desktop) */}
            <div className="hidden lg:flex items-center justify-start mt-10 select-none pointer-events-none">
              <div className="relative w-[170px] h-[390px] flex items-center justify-center">
                <div className="w-[390px] -rotate-90 origin-center flex-shrink-0">
                  <SaifWordmark
                    color="#d8d9dd"
                    aliColor="#c8cacf"
                    accentOpacity={0.85}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8 relative h-[520px] sm:h-[700px] lg:h-[740px] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#f4f5f7] via-[#f4f5f7]/80 to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f4f5f7] via-[#f4f5f7]/80 to-transparent z-20 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 h-full">
              <div className="overflow-hidden h-full">
                <div className="flex flex-col gap-5 animate-[marquee-vertical-up_36s_linear_infinite] hover:[animation-play-state:paused]">
                  {[...TESTIMONIALS_LEFT, ...TESTIMONIALS_LEFT].map((item, idx) => (
                    <TestimonialCard key={`col1-${item.id}-${idx}`} item={item} />
                  ))}
                </div>
              </div>

              <div className="hidden sm:block overflow-hidden h-full">
                <div className="flex flex-col gap-5 animate-[marquee-vertical-down_42s_linear_infinite] hover:[animation-play-state:paused]">
                  {[...TESTIMONIALS_RIGHT, ...TESTIMONIALS_RIGHT].map((item, idx) => (
                    <TestimonialCard key={`col2-${item.id}-${idx}`} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
