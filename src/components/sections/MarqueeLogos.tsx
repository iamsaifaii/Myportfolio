"use client";

import Image from "next/image";
import { PARTNER_LOGOS } from "@/data/site";

export default function MarqueeLogos() {
  const repeatedLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      aria-label="Brands and partners I work with"
      className="w-full bg-white pt-8 pb-8 sm:pt-12 sm:pb-12 overflow-hidden"
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max items-center gap-12 sm:gap-16 md:gap-20 animate-[marquee_34s_linear_infinite] hover:[animation-play-state:paused]">
          {repeatedLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
              title={logo.name}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={220}
                height={60}
                className={`${logo.heightClass} w-auto object-contain select-none`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
