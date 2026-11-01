"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { FileText, Menu, X, ArrowUpRight } from "@/components/ui/Icons";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec) {
          const top = sec.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 transition-all duration-300">
      <nav
        className={`w-full max-w-5xl rounded-full px-5 py-3 transition-all duration-300 flex items-center justify-between border ${
          scrolled
            ? "bg-[#12141A]/85 backdrop-blur-md border-[#2A2E3B] shadow-2xl"
            : "bg-[#12141A]/40 backdrop-blur-sm border-[#2A2E3B]/50"
        }`}
        aria-label="Main Navigation"
      >
        {/* LOGO */}
        <Link
          href="#home"
          className="flex items-center gap-2 group focus:outline-none"
        >
          <span className="w-8 h-8 rounded-full bg-[#FF7138] text-white font-display font-bold text-xs flex items-center justify-center transition-transform group-hover:scale-110">
            UV
          </span>
          <span className="font-display font-bold tracking-tight text-white text-sm sm:text-base hidden xs:inline-block">
            UTKARSH<span className="text-[#FF7138]">.</span>
          </span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-1 bg-[#191C24]/60 p-1 rounded-full border border-[#2A2E3B]/60">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#FF7138] text-white shadow-md"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* RIGHT ACTION */}
        <div className="flex items-center gap-2">
          <a
            href={personalInfo.social.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white bg-[#191C24] hover:bg-[#252834] border border-[#2A2E3B] transition-all hover:border-[#FF7138]"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF7138]" />
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#A1A1AA] hover:text-white bg-[#191C24] border border-[#2A2E3B]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* MOBILE DROPDOWN */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-20 z-50 md:hidden bg-[#12141A] border border-[#2A2E3B] rounded-2xl p-6 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? "bg-[#FF7138] text-white"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#2A2E3B]">
              <a
                href={personalInfo.social.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium text-white bg-[#FF7138]"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}