"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section 
      ref={containerRef}
      className="py-32 px-4 sm:px-8 md:px-24 bg-neutral-950 relative overflow-hidden"
      id="about"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        {/* Image Container with Parallax */}
        <div className="w-full lg:w-1/3 aspect-[3/4] relative rounded-2xl overflow-hidden group bg-[#071731]">
          <motion.div style={{ y, scale: 1.1 }} className="absolute inset-0 w-full h-full">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('/images/profile.png')" }}
            />
          </motion.div>
          <div className="absolute inset-0 border border-white/10 rounded-2xl z-10" />
        </div>

        {/* Text Content */}
        <div className="w-full lg:w-2/3 flex flex-col">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif italic text-neutral-200 mb-8"
          >
            Passionate about building and scaling digital-first ideas.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-400 leading-relaxed font-light"
          >
            Over the past few years, I’ve worked on growing projects, creating AI-powered systems, and building audience-driven brands from the ground up. I’m focused on combining creativity, technology, and strategic thinking to create meaningful impact and long-term growth.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            {['Sales', 'Operations', 'AI Systems', 'Growth', 'Business Development'].map((skill, index) => (
              <span key={index} className="px-4 py-2 border border-neutral-800 rounded-full text-sm text-neutral-300 hover:border-white/50 transition-colors cursor-default">
                {skill}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
