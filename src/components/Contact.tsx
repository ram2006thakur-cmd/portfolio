"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "ram2006thakur@gmail.com";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <section className="bg-black text-white relative pt-32 pb-6 px-4 sm:px-8 md:px-24" id="contact">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Centered Divider / Line */}
        <div className="w-12 h-[1px] bg-neutral-700 mb-8" />

        {/* Bio Section */}
        <div className="max-w-3xl text-center mb-24 flex flex-col gap-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white font-semibold text-lg md:text-xl leading-relaxed"
          >
            A 19-year-old Sales & Business Development professional and self-taught AI builder from Gurugram, Haryana, exploring strategy, technology, and growth.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-neutral-500 text-sm md:text-base leading-relaxed"
          >
            Driven by curiosity, execution, and the desire to build highly efficient systems, I'm constantly learning through iteration, developing AI tools, and closing deals in performance-driven environments.
          </motion.p>
        </div>

        {/* Giant Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-7xl md:text-[7rem] font-bold tracking-tighter text-center uppercase leading-none mb-10"
        >
          LET&apos;S WORK TOGETHER
        </motion.h2>

        {/* Social Links Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center gap-8 mb-12"
        >
          <a
            href="https://www.linkedin.com/in/ramakant-singh-0aa143308/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
            LINKEDIN
          </a>
          <a
            href="https://www.instagram.com/th.ramm/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
            INSTAGRAM
          </a>
        </motion.div>

        {/* Contact details separated by bullet points */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-x-4 gap-y-4 mb-32 text-sm sm:text-base font-medium text-white"
        >
          <div className="flex items-center gap-2">
            <a href={`mailto:${email}`} className="hover:text-neutral-400 transition-colors">
              {email}
            </a>
            <button
              onClick={copyToClipboard}
              className="p-2 hover:bg-white/10 rounded-full transition-colors relative group"
              aria-label="Copy email to clipboard"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                  >
                    <Check className="w-4 h-4 text-green-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                  >
                    <Copy className="w-4 h-4 text-neutral-500 group-hover:text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tooltip */}
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 10, x: "-50%" }}
                    animate={{ opacity: 1, y: -30, x: "-50%" }}
                    exit={{ opacity: 0, y: 10, x: "-50%" }}
                    className="absolute left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-black text-[10px] rounded font-bold uppercase tracking-tighter whitespace-nowrap pointer-events-none"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
          <span className="text-neutral-700 font-bold hidden sm:inline">•</span>
          <a href="tel:+918588852887" className="hover:text-neutral-400 transition-colors">
            +91 85888 52887
          </a>
        </motion.div>

      </div>

      {/* Footer bar */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex justify-between items-center text-neutral-600 text-[10px] tracking-[0.2em] font-semibold uppercase">
        <p>© {new Date().getFullYear()} RAMAKANT SINGH</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-white transition-colors"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </section>
  );
}

