"use client";

import { useEffect } from "react";
import Lenis from "lenis";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

    let animFrameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      animFrameId = requestAnimationFrame(raf);
    }
    animFrameId = requestAnimationFrame(raf);

    const handleScrollEvent = (event: Event) => {
      const targetId = (event as CustomEvent<string>).detail;
      const el = document.getElementById(targetId);
      if (el) {
        lenis.scrollTo(el, { offset: -20 });
      }
    };

    window.addEventListener("portfolio:scroll-to", handleScrollEvent);

    return () => {
      window.removeEventListener("portfolio:scroll-to", handleScrollEvent);
      cancelAnimationFrame(animFrameId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
