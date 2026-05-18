"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 sm:px-8 md:px-24">
      {/* Intro Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-start mb-8 text-sm md:text-base uppercase tracking-widest text-neutral-400 gap-6 sm:gap-0"
      >
        <div>
          <p>Introducing</p>
          <h1 className="text-white font-bold mt-1 text-2xl md:text-3xl">Ramakant Singh</h1>
        </div>
        <div className="text-left sm:text-right max-w-none sm:max-w-xs">
          <p className="lowercase normal-case font-serif italic text-neutral-300 text-base md:text-lg lg:text-xl leading-relaxed">
            A 19-year-old Sales & Business Development Professional, Experienced in sales, operations, and growth-focused execution.
          </p>
        </div>
      </motion.div>

      {/* Main Big Text / Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="w-full max-w-7xl relative rounded-lg overflow-hidden group bg-neutral-900/20"
      >
        <img 
          src="/images/portfolio-hero.png" 
          alt="Portfolio Hero"
          className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-neutral-500 text-xs tracking-widest uppercase"
      >
        <span className="writing-vertical-rl">Scroll</span>
        <div className="w-[1px] h-12 bg-neutral-700 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-white"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
