"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = ["about", "projects", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <button
        className="font-medium text-xl cursor-pointer tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-sm"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        RS<span className="text-neutral-500">.</span>
      </button>
      <div className="flex gap-6 sm:gap-8 text-xs sm:text-sm uppercase tracking-widest font-medium">
        {[
          { id: "about", label: "About" },
          { id: "projects", label: "Work" },
          { id: "contact", label: "Contact" },
        ].map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={cn(
              "transition-colors relative py-1",
              activeSection === link.id ? "text-white" : "text-neutral-500 hover:text-neutral-300"
            )}
          >
            {link.label}
            {activeSection === link.id && (
              <motion.div
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
