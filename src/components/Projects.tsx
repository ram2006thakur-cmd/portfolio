"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Bharat CRM",
    category: "AI-Powered Customer Relationship Manager",
    link: "https://bharatcrm.zite.so/dashboard",
    image: "/images/bharat-crm.png",
  },
  {
    id: 2,
    title: "AI Sales Tracker",
    category: "Real-time Sales Analytics Dashboard",
    link: "https://script.google.com/macros/s/AKfycbzAn_38tG0q4D1S4knZnKwS_3gK4hYGHVijPb5tWKhuiOQKGOs1Re1IBFAnyyh8Pqhb/exec",
    image: "/images/sales-tracker.png",
  }
];

export default function Projects() {
  return (
    <section className="py-32 px-4 sm:px-8 md:px-24" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-7xl font-light tracking-tight"
          >
            Selected<br />
            <span className="font-serif italic text-neutral-400">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-neutral-500 uppercase tracking-widest text-xs sm:text-sm max-w-xs text-left md:text-right"
          >
            A showcase of my recent projects and experiments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block cursor-pointer"
                aria-label={`View project: ${project.title}`}
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[16/9] bg-neutral-900 border border-white/10 mb-6 group-hover:border-white/20 transition-colors">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-medium mb-2 group-hover:text-neutral-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-500">{project.category}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
