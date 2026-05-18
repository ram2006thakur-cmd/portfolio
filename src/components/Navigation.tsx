"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 50 && previous !== undefined) {
      if (latest > previous && latest > 150) {
        setHidden(true);
      } else if (latest < previous) {
        setHidden(false);
      }
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 w-full px-4 sm:px-8 py-5 flex justify-between items-center z-50 bg-black/60 backdrop-blur-lg border-b border-white/5"
    >
      <div className="font-medium text-xl cursor-pointer tracking-tight" onClick={() => window.scrollTo(0,0)}>
        RS<span className="text-neutral-500">.</span>
      </div>
      <div className="flex gap-6 sm:gap-8 text-xs sm:text-sm uppercase tracking-widest font-medium">
        <a href="#about" className="hover:text-neutral-400 transition-colors">About</a>
        <a href="#projects" className="hover:text-neutral-400 transition-colors">Work</a>
        <a href="#contact" className="hover:text-neutral-400 transition-colors">Contact</a>
      </div>
    </motion.nav>
  );
}
