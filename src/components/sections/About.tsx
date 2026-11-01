"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { GraduationCap, MapPin, Code2, Palette, Sparkles, Compass } from "@/components/ui/Icons";

export function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-[#0B0C10] border-t border-[#2A2E3B]/40 overflow-hidden"
      aria-label="About Me Section"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FF7138]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* SECTION HEADER */}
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
              01 // BACKGROUND
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white"
          >
            A LITTLE ABOUT ME<span className="text-[#FF7138]">.</span>
          </motion.h2>
        </div>

        {/* EDITORIAL ASYMMETRIC GRID */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: IMAGE & BADGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#171A22] border border-[#2A2E3B]">
              <Image
                src="/images/image2.jpg"
                alt="Utkarsh Verma profile visual"
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent opacity-80" />

              {/* FLOATING OVERLAY CARD */}
              <div className="absolute bottom-6 inset-x-6 bg-[#191C24]/90 backdrop-blur-md p-4 rounded-xl border border-[#2A2E3B]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-white text-base">
                      {personalInfo.name}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{personalInfo.title}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FF7138]/20 border border-[#FF7138]/40 text-[#FF7138] text-[10px] font-mono">
                    BARABANKI, IN
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative frame accent */}
            <div className="absolute -inset-2 rounded-3xl border border-[#FF7138]/20 -z-10 group-hover:border-[#FF7138]/40 transition-colors" />
          </motion.div>

          {/* RIGHT: EDITORIAL BIO & CARDS */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-5 text-body text-base sm:text-lg text-[#A1A1AA] leading-relaxed"
            >
              {personalInfo.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* HIGHLIGHTED VERIFIED SPECIFICATIONS */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-4 pt-4"
            >
              <div className="p-5 rounded-xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#FF7138]/10 text-[#FF7138] flex items-center justify-center mb-3">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-white text-base mb-1">
                  Education
                </h4>
                <p className="text-sm font-medium text-white">{personalInfo.education.degree}</p>
                <p className="text-xs text-[#A1A1AA] mt-1">{personalInfo.education.status}</p>
              </div>

              <div className="p-5 rounded-xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#8B5CF6]/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-white text-base mb-1">
                  Base Location
                </h4>
                <p className="text-sm font-medium text-white">{personalInfo.location}</p>
                <p className="text-xs text-[#A1A1AA] mt-1">Available for Remote / On-site</p>
              </div>

              <div className="p-5 rounded-xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#FF7138]/10 text-[#FF7138] flex items-center justify-center mb-3">
                  <Code2 className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-white text-base mb-1">
                  Core Engineering
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  HTML, CSS, ES6+ JavaScript, React, Next.js, Tailwind, GSAP.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#8B5CF6]/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center mb-3">
                  <Palette className="w-5 h-5" />
                </div>
                <h4 className="font-display font-semibold text-white text-base mb-1">
                  Design & Motion
                </h4>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Figma, Affinity, Premiere Pro, After Effects, Motion Layouts.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}