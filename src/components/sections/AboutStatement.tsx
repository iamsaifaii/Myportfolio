"use client";

import { motion } from "framer-motion";

export default function AboutStatement() {
  return (
    <section className="w-full bg-white pt-10 sm:pt-14 md:pt-18 pb-16 sm:pb-20 md:pb-28 px-6 overflow-hidden">
      <div className="max-w-[1140px] mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-normal leading-[1.28] tracking-[-0.035em]"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          <span className="text-[#111113]">
            Saif Ali crafts digital experiences built like strong, reliable building blocks. With 3+ years in web development, UI/UX,{" "}
          </span>
          <span className="text-[#9ca3af] font-light">
            and automation — plus 45+ shipped solutions — I design brands and products that perform.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
