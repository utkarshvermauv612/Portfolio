"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { projectsData } from "@/data/projects";
import { Project } from "@/types";
import { Github, ArrowUpRight, ExternalLink, Sparkles } from "@/components/ui/Icons";

export function Projects() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const featuredProject = projectsData.find((p) => p.slug === "netflix-clone") || projectsData[0];
  const mediumProjects = projectsData.filter(
    (p) => p.slug === "wizardz-agency" || p.slug === "agency-ai"
  );
  const supportingProject = projectsData.find((p) => p.slug === "shoes-advertisement") || projectsData[3];

  return (
    <section
      id="projects"
      className="relative py-28 bg-[#0B0C10] border-t border-[#2A2E3B]/40"
      aria-label="Selected Projects Showcase"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-3"
          >
            <span className="w-8 h-[2px] bg-[#FF7138]" />
            <span className="text-xs font-mono tracking-widest uppercase text-[#FF7138]">
              03 // SELECTED WORK
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
          >
            FEATURED PROJECTS<span className="text-[#FF7138]">.</span>
          </motion.h2>
          <p className="text-body text-[#A1A1AA] text-base sm:text-lg max-w-2xl mt-4">
            A curated selection of real development work demonstrating responsive layouts, component engineering, and design alignment.
          </p>
        </div>

        {/* MIXED EDITORIAL GRID */}
        <div className="space-y-12">
          {/* 1. LARGE FEATURED PROJECT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="group relative rounded-2xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/60 overflow-hidden transition-all duration-500"
            onMouseEnter={() => setHoveredSlug(featuredProject.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
          >
            <div className="grid lg:grid-cols-12 gap-0 items-stretch">
              {/* Image Preview */}
              <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[400px] overflow-hidden bg-[#171A22]">
                <Image
                  src={featuredProject.thumbnail}
                  alt={featuredProject.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-transparent to-transparent opacity-60 lg:hidden" />
              </div>

              {/* Info Column */}
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#FF7138]/10 border border-[#FF7138]/30 text-[#FF7138] text-[11px] font-mono uppercase tracking-wider">
                      FEATURED
                    </span>
                    <span className="text-xs font-mono text-[#6B6E78]">{featuredProject.year}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 group-hover:text-[#FF7138] transition-colors">
                    {featuredProject.title}
                  </h3>

                  <p className="text-body text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
                    {featuredProject.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#191C24] text-[#A1A1AA] text-xs font-mono border border-[#2A2E3B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-[#2A2E3B]">
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:bg-[#FF7138] hover:border-[#FF7138] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>

                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:border-[#FF7138] hover:text-[#FF7138] transition-all group/link"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. TWO MEDIUM PROJECTS GRID */}
          <div className="grid md:grid-cols-2 gap-8">
            {mediumProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative rounded-2xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/60 overflow-hidden transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#171A22]">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-transparent to-transparent opacity-40" />
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-[#6B6E78]">{project.year}</span>
                      <span className="text-xs font-mono text-[#FF7138] uppercase">{project.role}</span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3 group-hover:text-[#FF7138] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-body text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#191C24] text-[#A1A1AA] text-[11px] font-mono border border-[#2A2E3B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0 flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:bg-[#FF7138] hover:border-[#FF7138] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:border-[#FF7138] hover:text-[#FF7138] transition-all"
                  >
                    <span>Overview</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3. SUPPORTING PROJECT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-2xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#8B5CF6]/60 p-6 sm:p-8 transition-all duration-500"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-5">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#171A22] border border-[#2A2E3B]">
                  <Image
                    src={supportingProject.thumbnail}
                    alt={supportingProject.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-[#8B5CF6] uppercase">
                      {supportingProject.category}
                    </span>
                    <span className="text-xs font-mono text-[#6B6E78]">· {supportingProject.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#8B5CF6] transition-colors">
                    {supportingProject.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1 max-w-xl">
                    {supportingProject.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={supportingProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <Link
                  href={`/projects/${supportingProject.slug}`}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#191C24] text-white text-xs font-medium border border-[#2A2E3B] hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-all"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}