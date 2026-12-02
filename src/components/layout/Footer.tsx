"use client";

import Link from "next/link";
import { SaifWordmark } from "@/components/brand/SaifWordmark";
import { SITE_META } from "@/data/site";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-white pt-4 overflow-hidden">
      <div
        className="relative w-full rounded-t-[28px] sm:rounded-t-[42px] overflow-hidden text-white"
        style={{
          backgroundColor: "#110a08",
          backgroundImage:
            "radial-gradient(ellipse 85% 90% at 50% 96%, #f04816 0%, #c8330c 32%, #741b08 62%, #1d0e09 86%, #110a08 100%)",
        }}
      >
        {/* Top Centered CTA Content */}
        <div className="relative z-10 max-w-[1360px] mx-auto px-6 pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 flex flex-col items-center text-center">
          <h2
            className="text-3xl sm:text-5xl md:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.12] text-white max-w-[680px]"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Your vision deserves the
            <br />
            right creative partner.
          </h2>

          <Link
            href="/contact"
            className="mt-7 sm:mt-9 inline-flex items-center justify-center px-8 py-2.5 sm:px-9 sm:py-3 rounded-full border border-white/55 hover:border-white hover:bg-white/10 text-white text-xs sm:text-sm font-medium tracking-tight transition-all duration-200"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Contact me
          </Link>
        </div>

        {/* Massive Cropped Bottom 'saif ali' Watermark */}
        <div className="relative w-full max-w-[1160px] mx-auto px-6 sm:px-12 -mb-6 sm:-mb-10 md:-mb-14 pointer-events-none select-none">
          <SaifWordmark
            color="rgba(255, 255, 255, 0.22)"
            aliColor="rgba(255, 255, 255, 0.22)"
            accentOpacity={0.72}
            className="w-full h-auto"
          />
        </div>

        {/* Bottom Social Links & Copyright Row */}
        <div className="relative sm:absolute sm:bottom-0 sm:inset-x-0 z-20 max-w-[1360px] mx-auto px-6 sm:px-10 py-5 sm:py-0 sm:pb-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs font-medium text-white/85">
          <div
            className="flex items-center gap-6 sm:gap-8 tracking-[0.06em] uppercase"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {SITE_META.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>

          <p
            className="text-[11px] sm:text-xs text-white/80 font-normal"
            style={{ fontFamily: "var(--font-body)" }}
          >
            &copy; {SITE_META.copyrightYear} {SITE_META.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
