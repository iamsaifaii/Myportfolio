"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT_FORM_OPTIONS } from "@/data/site";

export default function ContactBanner() {
  return (
    <header className="relative w-full">
      {/* Top Angled Portfolio Collage Strip */}
      <div className="relative w-full h-32 sm:h-40 md:h-44 bg-[#f4f5f7] border-b border-gray-200/80 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center gap-3 sm:gap-4 -rotate-[6deg] scale-[1.15] opacity-90 pointer-events-none select-none">
          {CONTACT_FORM_OPTIONS.bannerImages.map((src, idx) => (
            <div
              key={`${src}-${idx}`}
              className="relative w-32 h-24 sm:w-44 sm:h-32 md:w-52 md:h-36 rounded-lg overflow-hidden shadow-md border border-black/10 bg-white flex-shrink-0"
            >
              <Image
                src={src}
                alt={`Saif Ali project preview ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 128px, 208px"
                className="object-cover"
                priority={idx < 4}
              />
            </div>
          ))}
        </div>

        {/* Soft white readability veil */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/40 pointer-events-none" />

        {/* Subtle Back to Portfolio Pill */}
        <Link
          href="/"
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-xs font-medium text-[#18181b] hover:bg-white hover:shadow-sm transition-all"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          <ArrowLeft size={14} strokeWidth={2.2} />
          <span>Back</span>
        </Link>
      </div>

      {/* Overlapping Circular Saif Ali Brand Emblem */}
      <div className="relative z-10 -mt-10 sm:-mt-12 flex justify-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border border-gray-200/80 shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center p-3.5 sm:p-4">
          <Image
            src="/images/brand-logo.png"
            alt="Saif Ali Brand Mark"
            width={64}
            height={64}
            className="w-full h-full object-contain"
            priority
          />
        </div>
      </div>
    </header>
  );
}
