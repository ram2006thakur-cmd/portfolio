"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experience = [
  {
    role: "Sales Executive",
    company: "Bharat Homeopathy Pvt. Ltd.",
    date: "Oct 2025 – Mar 2026",
    description: "Drove end-to-end consultative sales, consistently meeting monthly revenue targets. Retained and re-engaged existing patient base, boosting repeat-purchase rate."
  },
  {
    role: "Sales Executive",
    company: "Startek",
    date: "Aug 2025 – Oct 2025",
    description: "Handled high-volume inbound and outbound sales calls in a BPO environment, developing rapid rapport-building and objection-handling skills."
  },
  {
    role: "Founder & Growth Operator",
    company: "@bbfashion_official (D2C)",
    date: "2023 – 2024",
    description: "Built an Instagram-first D2C fashion brand from zero to 12,000+ organic followers through content strategy and audience segmentation."
  }
];

export default function Resume() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={containerRef} className="py-32 px-4 sm:px-8 md:px-24 bg-neutral-950 relative overflow-hidden" id="resume">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Row: Heading + Experience */}
        <div className="flex flex-col md:flex-row gap-16 mb-20">
          {/* Heading */}
          <div className="w-full md:w-1/3">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-light sticky top-32"
            >
              Experience &<br />
              <span className="font-serif italic text-neutral-400">Background</span>
            </motion.h2>
          </div>

          {/* Experience List */}
          <div className="w-full md:w-2/3 flex flex-col gap-12">
            {experience.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border-b border-white/10 pb-12 last:border-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4 gap-2">
                  <h3 className="text-2xl md:text-3xl font-medium text-white group-hover:text-neutral-300 transition-colors">
                    {item.role}
                  </h3>
                  <span className="text-neutral-500 font-serif italic">{item.date}</span>
                </div>
                <p className="text-lg text-neutral-400 mb-4">{item.company}</p>
                <p className="text-neutral-500 leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Full-Width Resume Viewer (Desktop only) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full hidden md:block"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-neutral-500 uppercase tracking-widest text-xs mb-6"
          >
            Live Resume Preview
          </motion.p>

          <div className="rounded-2xl border border-white/10 relative w-full h-[85vh] overflow-hidden group bg-neutral-900">
            <motion.div style={{ y, scale: 1.03 }} className="absolute inset-0 w-full h-full bg-white">
              <iframe 
                src="/resume.html" 
                title="Resume Preview" 
                className="w-full h-full border-0"
              />
            </motion.div>
            
            {/* Gradient fade at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-neutral-950/80 to-transparent pointer-events-none opacity-100 transition-opacity duration-300 group-hover:opacity-0" />
          </div>
        </motion.div>

        {/* View & Download Resume Button (Mobile only) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full block md:hidden mt-8 text-center"
        >
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-5 border border-white/20 rounded-full text-base font-semibold bg-white text-black hover:bg-neutral-200 transition-colors w-full sm:w-auto"
          >
            <span>View & Download PDF Resume</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
