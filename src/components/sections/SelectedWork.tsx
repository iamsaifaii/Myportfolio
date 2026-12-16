"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_PROJECTS, SelectedProjectItem } from "@/data/site";

function ProjectCard({ project, index }: { project: SelectedProjectItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!isHovered || project.slides.length <= 2) {
      setCurrentSlide(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % project.slides.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isHovered, project.slides.length]);

  const isExternal = Boolean(project.link?.startsWith("http"));

  return (
    <motion.a
      href={project.link || "#"}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={isExternal ? `Visit ${project.title} website` : project.title}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col justify-between bg-[#f4f5f7] hover:bg-[#ebedf1] rounded-3xl sm:rounded-[32px] p-5 sm:p-8 pb-0 overflow-hidden border border-gray-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)] transition-all duration-500 h-[350px] sm:h-[460px] md:h-[500px]"
    >
      <div className="z-10 pr-10 sm:pr-12">
        <h3 className="text-xl sm:text-3xl font-medium tracking-tight text-[#111113]">
          {project.title}
        </h3>
        <p className="text-xs sm:text-base text-gray-500 mt-1 font-normal line-clamp-1">
          {project.subtitle}
        </p>
      </div>

      <div className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm group-hover:scale-105 z-20">
        <ArrowUpRight size={17} strokeWidth={2.4} />
      </div>

      <div className="relative -mx-5 sm:-mx-8 w-[calc(100%+2.5rem)] sm:w-[calc(100%+4rem)] flex-1 flex flex-col justify-end items-center overflow-hidden">
        <div className="relative w-full h-[250px] sm:h-[370px] transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-5 sm:translate-y-7 group-hover:translate-y-0">
          {project.slides.length <= 2 ? (
            <>
              {project.slides[0] && (
                <div className="absolute inset-0 z-0">
                  <Image
                    src={project.slides[0]}
                    alt={`${project.title} showcase`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              )}

              {project.slides[1] && (
                <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out pointer-events-none">
                  <Image
                    src={project.slides[1]}
                    alt={`${project.title} sub showcase`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              )}
            </>
          ) : (
            <>
              {project.slides.map((slideSrc, idx) => (
                <div
                  key={slideSrc}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    currentSlide === idx
                      ? "opacity-100 z-10"
                      : "opacity-0 pointer-events-none z-0"
                  }`}
                >
                  <Image
                    src={slideSrc}
                    alt={`${project.title} slide ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority={idx === 0}
                  />
                </div>
              ))}

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {project.slides.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === i ? "w-4 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.a>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="w-full bg-white pt-6 sm:pt-10 pb-20 sm:pb-28 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10"
        >
          <span className="text-xs sm:text-[0.8rem] font-medium tracking-wider text-[#ff5722] uppercase block mb-2 font-mono">
            HIGH QUALITY PROJECTS
          </span>

          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.035em] text-[#0f0f11]"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            Selected <span className="text-[#a1a1aa] font-normal">Work</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SELECTED_PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
