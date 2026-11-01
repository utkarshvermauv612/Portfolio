"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { HeroScene } from "@/components/three/HeroScene";
import { Github, Share2 as Linkedin, Mail, MousePointer2, ArrowDown } from "@/components/ui/Icons";

export function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener?.("change", handler);
    return () => mediaQuery.removeEventListener?.("change", handler);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background depth layers */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Radial gradient orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#FF7138]/10 via-transparent to-[#8B5CF6]/5 blur-3xl" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#8B5CF6]/5 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#FF7138]/5 via-transparent to-transparent blur-3xl" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='white' stroke-width='0.5'/%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[90vh]">
        {/* LEFT CONTENT */}
        <div className="relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#191C24]/80 border border-[#2A2E3B] text-[11px] font-mono tracking-widest uppercase text-[#FF7138]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7138] animate-pulse" />
              HELLO, I'M {personalInfo.firstName.toUpperCase()}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="text-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.02] text-white mb-4"
          >
            {personalInfo.firstName.toUpperCase()}{" "}
            <span className="text-[#FF7138]">{personalInfo.lastName.toUpperCase()}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="text-display text-2xl sm:text-3xl font-medium text-[#A1A1AA] mb-6 max-w-xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="text-body text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl mb-10"
          >
            {personalInfo.introduction}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-7 py-3.5 rounded-xl bg-[#FF7138] text-white font-medium text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,113,56,0.4)] hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#FF7138] focus:ring-offset-2 focus:ring-offset-[#0B0C10]"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="group relative px-7 py-3.5 rounded-xl bg-[#191C24] text-white font-medium text-sm border border-[#2A2E3B] transition-all duration-300 hover:bg-[#252834] hover:border-[#FF7138] hover:text-[#FF7138] focus:outline-none focus:ring-2 focus:ring-[#FF7138] focus:ring-offset-2 focus:ring-offset-[#0B0C10]"
            >
              Let's Connect
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
            className="flex items-center gap-4"
          >
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] transition-all duration-200 group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] transition-all duration-200 group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="w-11 h-11 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] transition-all duration-200 group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>

          {/* Location & Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm text-[#A1A1AA]"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF7138]" />
              <span>{personalInfo.status}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#6B6E78]">
              <span className="text-[#FF7138]">{personalInfo.location}</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: 3D SCENE */}
        <div className="relative hidden md:block min-h-[550px]">
          <div className="relative aspect-[4/3] max-w-xl mx-auto">
            <HeroScene />
          </div>

          {/* Scroll indicator */}
          <motion.button
            onClick={() => scrollToSection("about")}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[#6B6E78] hover:text-[#FF7138] transition-colors bg-transparent border-none p-0"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            aria-label="Scroll to about section"
          >
            <MousePointer2 className="w-5 h-5" />
            <span className="text-[10px] font-mono tracking-wider uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}