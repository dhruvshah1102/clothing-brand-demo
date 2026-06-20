"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHasPlayedIntro(sessionStorage.getItem("la_intro_played") === "true");
    }
  }, []);

  const handleScrollDown = () => {
    if (typeof window !== "undefined" && (window as any).lenisInstance) {
      (window as any).lenisInstance.scrollTo("#manifesto", { duration: 2.2 });
    } else {
      const target = document.querySelector("#manifesto");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: "url('/images/01-hero-nettle-fiber.jpg')",
        }}
      />

      {/* Dark Legibility Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/50 via-brand-charcoal/25 to-brand-charcoal/65" />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={hasPlayedIntro ? "visible" : "hidden"}
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.25,
                delayChildren: 0.15,
              },
            },
          }}
          className="space-y-6"
        >
          {/* Brand Wordmark */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number] },
              },
            }}
            className="font-serif text-7xl sm:text-8xl md:text-[11rem] font-extralight tracking-[0.2em] text-brand-cream/95 leading-none select-none pl-3 sm:pl-6"
          >
            LA
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut" },
              },
            }}
            className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.22em] sm:tracking-[0.35em] text-brand-cream/85 font-light px-4"
          >
            Woven from the Sikkim Himalayas
          </motion.p>

          {/* Sub-tagline */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { duration: 1.2, delay: 0.7 },
              },
            }}
            className="flex items-center justify-center space-x-2 md:space-x-4 pt-4"
          >
            <span className="hidden sm:inline-block h-[1px] w-8 bg-brand-cream/30"></span>
            <span className="text-[9px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-brand-cream/65 text-center px-2">
              Dzongu Mountain Economy
            </span>
            <span className="hidden sm:inline-block h-[1px] w-8 bg-brand-cream/30"></span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center">
        <button
          onClick={handleScrollDown}
          className="group flex flex-col items-center focus:outline-none"
          aria-label="Scroll down to story"
        >
          <motion.span
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-[10px] uppercase tracking-[0.3em] text-brand-cream/70 group-hover:text-brand-cream transition-colors cursor-pointer mb-2"
          >
            Explore
          </motion.span>
          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.1,
            }}
          >
            <ChevronDown className="w-4 h-4 text-brand-cream/65 group-hover:text-brand-cream transition-colors" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
