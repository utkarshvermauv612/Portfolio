"use client";

import React from "react";
import { motion } from "framer-motion";
import { journeyTimeline } from "@/data/portfolio";
import { ChevronRight } from "@/components/ui/Icons";

export function Journey() {
  return (
    <section
      id="journey"
      className="relative py-28 bg-[#12141A] border-t border-[#2A2E3B]/40"
      aria-label="My Development Journey"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest uppercase text-[#FF7138]"
          >
            04 // EVOLUTION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-display text-4xl sm:text-5xl font-bold text-white mt-4"
          >
            MY DEVELOPMENT JOURNEY<span className="text-[#FF7138]">.</span>
          </motion.h2>
        </div>

        <div className="relative space-y-12 pl-8 border-l border-[#2A2E3B]">
          {journeyTimeline.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[37px] top-0 w-6 h-6 rounded-full bg-[#12141A] border-4 border-[#2A2E3B] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#FF7138]" />
              </div>

              <div className="bg-[#191C24] p-8 rounded-2xl border border-[#2A2E3B] hover:border-[#FF7138]/50 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[#FF7138] text-xs font-mono font-medium bg-[#FF7138]/10 px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-display font-bold text-white mt-3">{item.title}</h3>
                  </div>
                  <p className="text-[#A1A1AA] text-sm italic">{item.organization}</p>
                </div>
                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">{item.description}</p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {item.milestones.map((milestone) => (
                    <li key={milestone} className="flex items-center gap-2 text-[#6B6E78] text-xs">
                      <ChevronRight className="w-3.5 h-3.5 text-[#FF7138]" />
                      {milestone}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}