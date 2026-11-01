"use client";

import React from "react";
import { motion } from "framer-motion";
import { services } from "@/data/portfolio";
import { Code, Palette, Maximize } from "@/components/ui/Icons";

const icons = {
  Code: <Code className="w-8 h-8 text-[#FF7138]" />,
  Palette: <Palette className="w-8 h-8 text-[#8B5CF6]" />,
  Maximize: <Maximize className="w-8 h-8 text-[#10B981]" />,
};

export function Services() {
  return (
    <section id="services" className="py-28 bg-[#0B0C10] border-t border-[#2A2E3B]/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-xs font-mono tracking-widest uppercase text-[#FF7138]">
            05 // OFFERING
          </span>
          <h2 className="text-display text-4xl sm:text-6xl font-bold text-white mt-4">
            WHAT I CAN DO<span className="text-[#FF7138]">.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="p-8 rounded-2xl bg-[#12141A] border border-[#2A2E3B] hover:border-[#FF7138]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="p-3 bg-[#191C24] rounded-xl border border-[#2A2E3B]">
                    {icons[service.icon as keyof typeof icons]}
                  </div>
                  <span className="text-3xl font-display font-bold text-[#2A2E3B]">{service.number}</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4">{service.title}</h3>
                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-8">{service.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-[#2A2E3B]/50">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[#191C24] text-[#A1A1AA] border border-[#2A2E3B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}