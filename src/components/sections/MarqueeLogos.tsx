"use client";

export default function MarqueeLogos() {
  const logos = [
    {
      id: "script-1",
      name: "Logoipsum Script",
      svg: (
        <svg height="38" viewBox="0 0 160 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 md:h-9 w-auto">
          <path
            d="M7 26C12 24 20 16 23 9C24 7 23 5 20 5C16 5 11 12 10 20C9 24 11 26 13 26C20 26 31 13 37 13C40 13 41 15 39 18C37 22 33 25 30 25C28 25 28 23 30 21C33 16 41 13 46 13C49 13 49 16 47 19C44 23 40 25 37 25C35 25 35 24 37 21C39 16 46 11 51 11C54 11 55 13 52 18C50 23 45 26 42 26C39 26 39 24 41 21C45 14 55 12 61 12C65 12 65 15 62 18C60 22 55 25 52 25C50 25 50 23 52 21C55 16 62 13 68 13C72 13 73 16 70 20C67 24 62 26 59 26C57 26 57 24 59 21C62 16 70 13 76 13C81 13 82 16 79 20C76 24 71 26 68 26C66 26 66 24 68 21C71 16 79 13 86 13C91 13 92 16 89 20C86 24 79 26 75 26"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 32L116 22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="123" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.2" />
          <text x="121.2" y="13" fontSize="4.6" fill="currentColor" fontFamily="sans-serif" fontWeight="700">R</text>
        </svg>
      ),
    },
    {
      id: "flower-1",
      name: "Logoipsum Flower 1",
      svg: (
        <svg height="34" viewBox="0 0 175 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 md:h-8 w-auto">
          <g fill="currentColor">
            <rect x="14" y="2" width="4" height="10" rx="1.5" />
            <rect x="14" y="20" width="4" height="10" rx="1.5" />
            <rect x="3" y="14" width="10" height="4" rx="1.5" />
            <rect x="20" y="14" width="10" height="4" rx="1.5" />
            <rect x="8" y="7" width="4" height="8.5" rx="1.5" transform="rotate(-45 8 7)" />
            <rect x="20" y="20" width="4" height="8.5" rx="1.5" transform="rotate(-45 20 20)" />
            <rect x="24" y="7" width="4" height="8.5" rx="1.5" transform="rotate(45 24 7)" />
            <rect x="11" y="20" width="4" height="8.5" rx="1.5" transform="rotate(45 11 20)" />
          </g>
          <text x="42" y="23" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="20.5" letterSpacing="-0.03em">
            Logoipsum
          </text>
        </svg>
      ),
    },
    {
      id: "flower-2",
      name: "Logoipsum Flower 2",
      svg: (
        <svg height="34" viewBox="0 0 175 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 md:h-8 w-auto">
          <g fill="currentColor">
            <rect x="14" y="2" width="4" height="10" rx="1.5" />
            <rect x="14" y="20" width="4" height="10" rx="1.5" />
            <rect x="3" y="14" width="10" height="4" rx="1.5" />
            <rect x="20" y="14" width="10" height="4" rx="1.5" />
            <rect x="8" y="7" width="4" height="8.5" rx="1.5" transform="rotate(-45 8 7)" />
            <rect x="20" y="20" width="4" height="8.5" rx="1.5" transform="rotate(-45 20 20)" />
            <rect x="24" y="7" width="4" height="8.5" rx="1.5" transform="rotate(45 24 7)" />
            <rect x="11" y="20" width="4" height="8.5" rx="1.5" transform="rotate(45 11 20)" />
          </g>
          <text x="42" y="23" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="20.5" letterSpacing="-0.03em">
            Logoipsum
          </text>
        </svg>
      ),
    },
    {
      id: "speed-1",
      name: "Logoipsum Speed 1",
      svg: (
        <svg height="34" viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 md:h-8 w-auto">
          <path d="M6 24C34 29 145 29 174 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 7C58 3 125 3 160 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="68" cy="4.5" r="1.5" fill="currentColor" />
          <circle cx="76" cy="6" r="1.2" fill="currentColor" />
          <text x="18" y="23" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontStyle="italic" fontSize="18" letterSpacing="0.05em">
            LOGOIPSUM
          </text>
        </svg>
      ),
    },
    {
      id: "speed-2",
      name: "Logoipsum Speed 2",
      svg: (
        <svg height="34" viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 md:h-8 w-auto">
          <path d="M6 24C34 29 145 29 174 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 7C58 3 125 3 160 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="68" cy="4.5" r="1.5" fill="currentColor" />
          <circle cx="76" cy="6" r="1.2" fill="currentColor" />
          <text x="18" y="23" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontStyle="italic" fontSize="18" letterSpacing="0.05em">
            LOGOIPSUM
          </text>
        </svg>
      ),
    },
    {
      id: "script-2",
      name: "Logoipsum Script 2",
      svg: (
        <svg height="38" viewBox="0 0 160 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 md:h-9 w-auto">
          <path
            d="M7 26C12 24 20 16 23 9C24 7 23 5 20 5C16 5 11 12 10 20C9 24 11 26 13 26C20 26 31 13 37 13C40 13 41 15 39 18C37 22 33 25 30 25C28 25 28 23 30 21C33 16 41 13 46 13C49 13 49 16 47 19C44 23 40 25 37 25C35 25 35 24 37 21C39 16 46 11 51 11C54 11 55 13 52 18C50 23 45 26 42 26C39 26 39 24 41 21C45 14 55 12 61 12C65 12 65 15 62 18C60 22 55 25 52 25C50 25 50 23 52 21C55 16 62 13 68 13C72 13 73 16 70 20C67 24 62 26 59 26C57 26 57 24 59 21C62 16 70 13 76 13C81 13 82 16 79 20C76 24 71 26 68 26C66 26 66 24 68 21C71 16 79 13 86 13C91 13 92 16 89 20C86 24 79 26 75 26"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 32L116 22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="123" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.2" />
          <text x="121.2" y="13" fontSize="4.6" fill="currentColor" fontFamily="sans-serif" fontWeight="700">R</text>
        </svg>
      ),
    },
    {
      id: "reflection",
      name: "Logoipsum Mirrored Reflection",
      svg: (
        <svg height="40" viewBox="0 0 170 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 md:h-9 w-auto">
          <text x="6" y="19" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.01em">
            LOGOIPSUM
          </text>
          <g opacity="0.25" transform="scale(1, -0.85) translate(0, -40)">
            <text x="6" y="19" fill="currentColor" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.01em">
              LOGOIPSUM
            </text>
          </g>
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-white pt-8 pb-8 sm:pt-12 sm:pb-12 overflow-hidden">
      <div className="w-full max-w-[1360px] mx-auto px-6 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max items-center gap-16 md:gap-24 animate-[marquee_24s_linear_infinite] hover:[animation-play-state:paused]">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="flex items-center justify-center text-[#18181b] hover:text-black transition-colors duration-200 cursor-pointer grayscale opacity-90 hover:opacity-100 flex-shrink-0"
              title={logo.name}
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
