"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] bg-[#0B0C10] flex flex-col items-center justify-center"
        >
          <div className="relative overflow-hidden mb-8">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="text-display text-4xl sm:text-5xl font-bold text-white tracking-tighter"
            >
              UTKARSH<span className="text-[#FF7138]">.</span>
            </motion.h1>
          </div>

          <div className="w-64 h-1 bg-[#191C24] rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-[#FF7138]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-[#6B6E78] tracking-[0.2em] uppercase">
            <span>System Ready</span>
            <span className="text-[#FF7138]">{progress}%</span>
            <span>Est. 12ms</span>
          </div>

          <div className="absolute bottom-10 left-10 overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[10px] font-mono text-[#2A2E3B] uppercase tracking-widest"
            >
              Creative Portfolio 2026 // v2.0.4
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}