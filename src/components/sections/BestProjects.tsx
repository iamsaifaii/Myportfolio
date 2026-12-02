"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BEST_PROJECTS } from "@/data/site";

export default function BestProjects() {
  return (
    <section id="best-projects" className="w-full bg-white py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-8 sm:mb-12 border-b border-transparent"
        >
          <div>
            <span
              className="text-xs sm:text-[0.82rem] font-medium tracking-wider text-gray-500 font-mono block mb-1.5 select-none"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              [ 01/Projects ]
            </span>
            <h2
              className="text-3xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight text-[#0f0f11] leading-none"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Best Project
            </h2>
          </div>

          <div className="select-none">
            <span
              className="text-xl sm:text-3xl md:text-4xl font-semibold text-[#18181b] tracking-tight"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              &copy;2026
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {BEST_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative rounded-2xl sm:rounded-[28px] overflow-hidden border border-gray-200/60 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] transition-all duration-500 bg-white cursor-pointer ${
                project.colSpan ? "col-span-1 md:col-span-2" : "col-span-1"
              }`}
            >
              <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 z-20 select-none">
                <span
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] sm:text-xs font-semibold text-[#18181b] shadow-sm border border-gray-100 tracking-tight transition-transform duration-300 group-hover:scale-105"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {project.tag}
                </span>
              </div>

              <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm group-hover:scale-105 z-20">
                <ArrowUpRight size={16} strokeWidth={2.4} />
              </div>

              <div className={`relative w-full ${project.aspectRatio} overflow-hidden bg-gray-50`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={
                    project.colSpan
                      ? "(max-width: 768px) 100vw, 1360px"
                      : "(max-width: 768px) 100vw, 680px"
                  }
                  className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  priority={idx === 0}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
