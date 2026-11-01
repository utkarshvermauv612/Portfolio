"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsCategories } from "@/data/portfolio";
import {
  Code2,
  Layout,
  FileCode2,
  Zap,
  Atom,
  Paintbrush,
  Layers,
  Grid,
  Monitor,
  Video,
  Sparkles,
  ChevronRight,
  Palette
} from "@/components/ui/Icons";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Layout: <Layout className="w-5 h-5" />,
  FileCode2: <FileCode2 className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Atom: <Atom className="w-5 h-5" />,
  Paintbrush: <Paintbrush className="w-5 h-5" />,
  Figma: <Palette className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Grid: <Grid className="w-5 h-5" />,
  Monitor: <Monitor className="w-5 h-5" />,
  Video: <Video className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredCategories =
    activeTab === "all"
      ? skillsCategories
      : skillsCategories.filter((cat) => cat.slug === activeTab);

  return (
    <section
      id="skills"
      className="relative py-28 bg-[#0B0C10] border-t border-[#2A2E3B]/40"
      aria-label="Skills & Tools Section"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-3"
            >
              <span className="w-8 h-[2px] bg-[#FF7138]" />
              <span className="text-xs font-mono tracking-widest uppercase text-[#FF7138]">
                02 // TOOLKIT
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
            >
              TOOLS I WORK WITH<span className="text-[#FF7138]">.</span>
            </motion.h2>
          </div>

          {/* FILTER TABS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#12141A] border border-[#2A2E3B] self-start md:self-auto"
          >
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === "all"
                  ? "bg-[#FF7138] text-white shadow-md"
                  : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
              }`}
            >
              All Skills
            </button>
            {skillsCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveTab(cat.slug)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === cat.slug
                    ? "bg-[#FF7138] text-white shadow-md"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </motion.div>
        </div>

        {/* SKILLS DISPLAY */}
        <div className="space-y-12">
          {filteredCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#2A2E3B] pb-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] mt-1">{cat.description}</p>
                </div>
                <span className="text-xs font-mono text-[#6B6E78]">
                  {cat.skills.length} TECHNOLOGIES
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="group relative p-5 rounded-xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/60 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#191C24] text-[#FF7138] border border-[#2A2E3B] flex items-center justify-center mb-4 group-hover:bg-[#FF7138] group-hover:text-white transition-colors">
                      {iconMap[skill.icon] || <Code2 className="w-5 h-5" />}
                    </div>

                    <div>
                      <h4 className="font-display font-semibold text-white text-sm mb-1 group-hover:text-[#FF7138] transition-colors">
                        {skill.name}
                      </h4>
                      <p className="text-[11px] font-mono text-[#6B6E78]">{skill.level}</p>
                    </div>

                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight className="w-3.5 h-3.5 text-[#FF7138]" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}