"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { Github, Share2 as Linkedin, MessageCircle, ArrowUp, Mail, Phone, MapPin } from "@/components/ui/Icons";

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-[#0B0C10] border-t border-[#2A2E3B] pt-16 pb-10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* BRAND */}
          <div className="md:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-full bg-[#FF7138] text-white font-display font-bold text-xs flex items-center justify-center">
                UV
              </span>
              <span className="font-display font-bold tracking-tight text-white text-sm">
                UTKARSH<span className="text-[#FF7138]">.</span>
              </span>
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 max-w-xs">
              {personalInfo.introduction}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#191C24] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] border border-[#2A2E3B] transition-all duration-200 group"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#191C24] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] border border-[#2A2E3B] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#191C24] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] border border-[#2A2E3B] transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav className="md:col-span-2" aria-label="Footer navigation">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-display font-medium text-white text-sm uppercase tracking-wider mb-4">
                  Navigate
                </h4>
                <ul className="space-y-2.5">
                  <li><Link href="#home" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Home</Link></li>
                  <li><Link href="#about" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">About</Link></li>
                  <li><Link href="#skills" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Skills</Link></li>
                  <li><Link href="#projects" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Work</Link></li>
                  <li><Link href="#journey" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Journey</Link></li>
                  <li><Link href="#services" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Services</Link></li>
                  <li><Link href="#contact" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-display font-medium text-white text-sm uppercase tracking-wider mb-4">
                  Projects
                </h4>
                <ul className="space-y-2.5">
                  <li><Link href="/projects/netflix-clone" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Netflix Clone</Link></li>
                  <li><Link href="/projects/wizardz-agency" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">WizardZ Agency</Link></li>
                  <li><Link href="/projects/agency-ai" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Agency.ai</Link></li>
                  <li><Link href="/projects/shoes-advertisement" className="text-[#A1A1AA] hover:text-white text-sm transition-colors">Shoes Ad</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-display font-medium text-white text-sm uppercase tracking-wider mb-4">
                  Connect
                </h4>
                <ul className="space-y-2.5">
                  <li>
                    <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm transition-colors">
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </li>
                  <li>
                    <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm transition-colors">
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a href={personalInfo.social.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#A1A1AA] hover:text-white text-sm transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-display font-medium text-white text-sm uppercase tracking-wider mb-4">
                  Contact
                </h4>
                <ul className="space-y-2.5 text-sm">
                  <li className="flex items-center gap-2 text-[#A1A1AA]">
                    <Mail className="w-4 h-4 text-[#FF7138]" />
                    <a href={`mailto:${personalInfo.contact.email}`} className="hover:text-white transition-colors">
                      {personalInfo.contact.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-[#A1A1AA]">
                    <Phone className="w-4 h-4 text-[#FF7138]" />
                    <span>{personalInfo.contact.phone}</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#A1A1AA]">
                    <MapPin className="w-4 h-4 text-[#FF7138]" />
                    <span>{personalInfo.location}</span>
                  </li>
                </ul>
              </div>
            </div>
          </nav>

          {/* SIGNATURE / STATUS */}
          <div className="flex flex-col items-end justify-between md:col-span-1">
            <div className="text-right">
              <p className="text-[#FF7138] text-xs font-mono tracking-wider mb-1">AVAILABLE FOR WORK</p>
              <p className="text-[#A1A1AA] text-sm">{personalInfo.status}</p>
            </div>
            <div className="mt-8 w-full text-right">
              <p className="text-[#6B6E78] text-xs mb-1 font-mono">© {currentYear} UTKARSH VERMA</p>
              <p className="text-[#6B6E78] text-xs">Crafted with code & motion</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2A2E3B]/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6B6E78] text-xs">
            Built with Next.js · GSAP · Three.js · Tailwind CSS
          </p>
          {showBackToTop && (
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-[#191C24] border border-[#2A2E3B] text-[#A1A1AA] hover:text-white hover:bg-[#FF7138] hover:border-[#FF7138] flex items-center justify-center transition-all duration-200 group"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5 group-hover:translate-y-[-1px] transition-transform" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}