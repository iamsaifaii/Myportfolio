"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, NavLinkItem } from "@/data/site";
import { GoogleMeetIcon } from "@/components/brand/GoogleMeetIcon";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isContact = pathname === "/contact";

  const [activeTab, setActiveTab] = useState<string>("Work");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [meetPressed, setMeetPressed] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = NAV_LINKS.map((l) => l.sectionId);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const matched = NAV_LINKS.find((l) => l.sectionId === id);
              if (matched) setActiveTab(matched.name);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  const handleSectionNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: NavLinkItem
  ) => {
    setActiveTab(link.name);
    setMobileMenuOpen(false);

    if (!isHome) {
      return;
    }

    const target = document.getElementById(link.sectionId);
    if (!target) return;

    e.preventDefault();
    window.history.pushState(null, "", `#${link.sectionId}`);
    window.dispatchEvent(
      new CustomEvent("portfolio:scroll-to", { detail: link.sectionId })
    );
  };

  const showColorfulMeet = isContact || meetPressed;

  return (
    <nav className="w-full flex items-center justify-center pt-5 sm:pt-8 pb-4 sm:pb-5 px-3 sm:px-4 relative z-50">
      <div className="flex items-center gap-2.5 sm:gap-4 max-w-full">
        {/* Left Brand Logo Button */}
        <Link
          href="/"
          aria-label="Saif Ali Home"
          className="w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-full bg-white border border-gray-200/90 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex items-center justify-center hover:scale-105 transition-all duration-200 flex-shrink-0 overflow-hidden p-2 sm:p-2.5"
        >
          <Image
            src="/images/brand-logo.png"
            alt="Saif Ali Logo"
            width={40}
            height={40}
            className="w-full h-full object-contain"
            priority
          />
        </Link>

        {/* Center Floating Capsule Navigation (Desktop & Tablet) */}
        <div className="hidden md:flex items-center bg-[#1c1c1f]/95 text-white rounded-full p-2 sm:p-2.5 gap-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.22)] border border-white/10 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = isHome && activeTab === link.name;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleSectionNav(e, link)}
                className={`relative px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-[0.875rem] font-medium tracking-tight transition-all duration-200 ${
                  isActive
                    ? "bg-white text-black font-semibold shadow-sm"
                    : "text-[#a1a1aa] hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Compact Capsule (Screen < 768px) */}
        <div className="flex md:hidden items-center bg-[#1c1c1f]/95 text-white rounded-full p-1.5 shadow-lg border border-white/10 backdrop-blur-md">
          <Link
            href="/#work"
            onClick={(e) => handleSectionNav(e, NAV_LINKS[0])}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-black shadow-xs"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Work
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="px-3 py-1.5 text-xs text-gray-300 hover:text-white flex items-center gap-1.5 font-medium"
            aria-label="Toggle navigation links"
            aria-expanded={mobileMenuOpen}
          >
            <span>Menu</span>
            {mobileMenuOpen ? <X size={13} /> : <Menu size={13} />}
          </button>
        </div>

        {/* Right Video Call / Google Meet Button -> /contact */}
        <Link
          href="/contact"
          aria-label="Schedule a Google Meet Call"
          onClick={() => setMeetPressed(true)}
          className={`group w-11 h-11 sm:w-[52px] sm:h-[52px] rounded-full bg-white flex items-center justify-center hover:scale-105 transition-all duration-200 flex-shrink-0 border ${
            showColorfulMeet
              ? "border-emerald-400/70 shadow-[0_6px_20px_rgba(0,172,71,0.22),0_2px_10px_rgba(38,132,252,0.18)]"
              : "border-gray-200/90 text-gray-800 shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:border-emerald-400/60 hover:shadow-[0_6px_20px_rgba(0,172,71,0.22),0_2px_10px_rgba(38,132,252,0.18)]"
          }`}
        >
          <GoogleMeetIcon isActive={showColorfulMeet} />
        </Link>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[72px] left-4 right-4 bg-[#1c1c1f]/98 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col gap-1.5 z-50"
          >
            {NAV_LINKS.map((link) => {
              const isActive = isHome && activeTab === link.name;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSectionNav(e, link)}
                  className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "text-gray-300 hover:bg-white/10"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
