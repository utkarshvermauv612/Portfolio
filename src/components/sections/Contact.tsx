"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Github,
  Share2 as Linkedin,
  MessageCircle,
} from "@/components/ui/Icons";

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setFormState("success");
        // Reset after 5 seconds
        setTimeout(() => setFormState("idle"), 5000);
      } else {
        setFormState("error");
        setErrorMessage(result.error || "Something went wrong.");
      }
    } catch (err) {
      setFormState("error");
      setErrorMessage("Network error. Please check your connection.");
    }
  };

  return (
    <section id="contact" className="py-28 bg-[#12141A] border-t border-[#2A2E3B]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* LEFT: INFO & SOCIALS */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="text-xs font-mono tracking-widest uppercase text-[#FF7138]">
                06 // CONNECT
              </span>
              <h2 className="text-display text-4xl sm:text-6xl font-bold text-white mt-4 leading-[1.1]">
                HAVE A PROJECT <br /> IN MIND?
              </h2>
              <p className="text-[#A1A1AA] text-lg mt-6 max-w-md">
                I am always open to discussing new opportunities, creative collaborations, or just connecting about web technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6 mb-12"
            >
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="flex items-center gap-4 group p-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#FF7138] group-hover:bg-[#FF7138] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-[#6B6E78] uppercase">Email Me</p>
                  <p className="text-white text-base group-hover:text-[#FF7138] transition-colors">
                    {personalInfo.contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-1">
                <div className="w-12 h-12 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#8B5CF6]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-[#6B6E78] uppercase">Call Me</p>
                  <p className="text-white text-base">{personalInfo.contact.phoneFormatted}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-1">
                <div className="w-12 h-12 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#10B981]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-[#6B6E78] uppercase">Location</p>
                  <p className="text-white text-base">{personalInfo.location}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-xs font-mono text-[#6B6E78] uppercase mb-4 tracking-widest">Follow me</p>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
                  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
                  { icon: MessageCircle, href: personalInfo.social.whatsapp, label: "WhatsApp" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-[#191C24] border border-[#2A2E3B] flex items-center justify-center text-[#A1A1AA] hover:text-[#FF7138] hover:border-[#FF7138] hover:bg-[#FF7138]/5 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#191C24] rounded-3xl border border-[#2A2E3B] p-8 sm:p-10 shadow-2xl relative"
          >
            {/* Success Overlay */}
            <AnimatePresence>
              {formState === "success" && (
                <motion.div
                  initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                  animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 rounded-3xl bg-[#191C24]/60 flex flex-col items-center justify-center text-center p-6"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-20 h-20 rounded-full bg-[#10B981]/20 text-[#10B981] flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-[#A1A1AA] text-sm max-w-xs">
                    Thanks for reaching out, Utkarsh will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setFormState("idle")}
                    className="mt-8 text-[#FF7138] text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono text-[#6B6E78] uppercase ml-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={formState === "loading"}
                    placeholder="Utkarsh Verma"
                    className="w-full bg-[#12141A] border border-[#2A2E3B] rounded-xl px-4 py-3.5 text-white placeholder-[#3F424E] focus:outline-none focus:border-[#FF7138] transition-colors disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono text-[#6B6E78] uppercase ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={formState === "loading"}
                    placeholder="example@gmail.com"
                    className="w-full bg-[#12141A] border border-[#2A2E3B] rounded-xl px-4 py-3.5 text-white placeholder-[#3F424E] focus:outline-none focus:border-[#FF7138] transition-colors disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs font-mono text-[#6B6E78] uppercase ml-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  disabled={formState === "loading"}
                  placeholder="Project Collaboration"
                  className="w-full bg-[#12141A] border border-[#2A2E3B] rounded-xl px-4 py-3.5 text-white placeholder-[#3F424E] focus:outline-none focus:border-[#FF7138] transition-colors disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-[#6B6E78] uppercase ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={formState === "loading"}
                  placeholder="Hello, I would like to discuss a new project..."
                  className="w-full bg-[#12141A] border border-[#2A2E3B] rounded-xl px-4 py-3.5 text-white placeholder-[#3F424E] focus:outline-none focus:border-[#FF7138] transition-colors resize-none disabled:opacity-50"
                />
              </div>

              {formState === "error" && (
                <div className="flex items-center gap-2 text-[#EF4444] text-xs bg-[#EF4444]/10 p-3 rounded-lg border border-[#EF4444]/20 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={formState === "loading"}
                className="w-full group relative flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FF7138] text-white font-bold text-sm transition-all hover:shadow-[0_0_25px_rgba(255,113,56,0.3)] disabled:opacity-70 active:scale-[0.98]"
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}