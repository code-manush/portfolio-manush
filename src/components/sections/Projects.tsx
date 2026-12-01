"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import MagneticButton from "@/components/ui/magnetic-button";
import { projectsData } from "@/data/projects";

function GridProjectCard({ project, index, featured }: { project: typeof projectsData[0]; index: number; featured: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className={`relative flex flex-col ${featured ? "md:col-span-2 md:flex-row md:min-h-[380px]" : ""} rounded-[2rem] overflow-hidden border border-white/10 bg-[#050505] group shadow-2xl`}
    >
      {/* Visual / Preview */}
      <div className={`relative overflow-hidden bg-black/50 ${featured ? "w-full md:w-1/2 min-h-[240px] md:min-h-full order-1 md:order-2" : "w-full h-56"}`}>
        <div
          className={`absolute inset-0 z-10 ${
            featured
              ? "bg-gradient-to-t md:bg-gradient-to-r from-[#050505] via-transparent to-transparent"
              : "bg-gradient-to-t from-[#050505] via-transparent to-transparent"
          }`}
        />
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-center p-6 md:p-8 relative">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at 60% 40%, ${project.accent}35, transparent 70%)`,
              }}
            />
            <div className="relative z-10 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md p-5 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/50 border-b border-white/10 pb-2.5">
                <span>{project.slug.toUpperCase()} {"//"} OVERVIEW</span>
                <span style={{ color: project.accent }}>{project.duration}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-white/75">
                {project.features.slice(0, featured ? 5 : 4).map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span style={{ color: project.accent }}>▸</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`p-7 md:p-9 flex flex-col justify-between relative z-20 ${featured ? "w-full md:w-1/2 order-2 md:order-1" : "flex-1"}`}>
        <div>
          <div className="mb-3">
            <span className="text-[11px] font-mono tracking-widest font-bold px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 inline-block" style={{ color: project.accent }}>
              {String(index + 1).padStart(2, "0")} {"//"} {project.tagline}
            </span>
          </div>

          <h3 className={`${featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"} font-black font-heading tracking-tight mb-3 text-white`}>
            {project.title}
          </h3>

          <p className="text-muted-foreground/80 text-sm leading-relaxed mb-5 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.slice(0, featured ? 8 : 5).map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full text-[10px] font-mono border border-white/10 bg-white/5 text-white/70">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <MagneticButton>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${project.accent}, ${project.accent}80)`, boxShadow: `0 10px 30px -10px ${project.accent}` }}
            >
              <ExternalLink className="w-4 h-4" /> Explore
            </Link>
          </MagneticButton>
          <MagneticButton>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-white transition-all hover:scale-105 border border-white/10 bg-white/5 hover:bg-white/10"
            >
              <FaGithub className="w-5 h-5" />
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Highlight Gradient Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none" style={{ background: `radial-gradient(circle at 70% 50%, ${project.accent}, transparent)` }} />
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative bg-[#030303]">
      <div className="absolute top-0 left-0 right-0 h-px z-10" style={{ background: "linear-gradient(90deg, transparent, rgba(232,41,58,0.3), transparent)" }} />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase mb-4 block" style={{ color: "#E8293A" }}>{"//"} featured work</span>
          <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tight text-white">
            Spotlight <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <GridProjectCard key={project.slug} project={project} index={index} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
