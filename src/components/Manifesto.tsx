"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Character({ char, progress, range }: CharacterProps) {
  // Map scroll progress to opacity: from 0.15 (subtle/elegant) to 1.0 (fully lit)
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start animation when paragraph top enters 85% of viewport
    // Complete animation when paragraph bottom reaches 50% of viewport
    offset: ["start 0.85", "end 0.5"]
  });

  const words = text.split(" ");
  const totalChars = text.length;
  let charCounter = 0;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wordIdx) => {
        return (
          <React.Fragment key={wordIdx}>
            <span className="inline-block">
              {word.split("").map((char) => {
                const charIdx = charCounter++;
                const step = 1 / totalChars;
                // Add overlapping fade range (width of 8 chars) for smooth transitions
                const start = charIdx * step;
                const end = Math.min(1, (charIdx + 8) * step);
                
                return (
                  <Character 
                    key={charIdx}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {wordIdx < words.length - 1 && " "}
          </React.Fragment>
        );
      })}
    </p>
  );
}

export default function Manifesto() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="manifesto"
      className="bg-brand-cream py-24 md:py-36 px-6 md:px-12 flex flex-col justify-center items-center overflow-hidden border-b border-brand-charcoal/5"
    >
      <div className="max-w-3xl mx-auto text-center space-y-12">
        {/* Dictionary Voice Device */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="border-b border-brand-charcoal/10 pb-6 inline-block"
        >
          <p className="text-sm font-serif italic text-brand-charcoal/70 tracking-wide">
            la <span className="font-sans text-[10px] uppercase not-italic tracking-[0.25em] mx-2 text-brand-red font-medium">/ noun /</span> a mountain pass leading to a specific path.
          </p>
        </motion.div>

        {/* Brand Manifesto Body */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="space-y-8"
        >
          <motion.h2
            variants={itemVariants}
            className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold"
          >
            Our Manifesto
          </motion.h2>

          <ScrollRevealText
            text="La serves as a mountain pass name which leads to a specific path. The Sikkimese language origin of LA describes the brand as a mountain product company which develops creative industries across the Indian pan-Himalayan region through its Creative Mountain Economy (CME) model."
            className="font-serif text-2xl md:text-3xl font-light text-brand-charcoal/95 leading-relaxed tracking-wide"
          />

          <ScrollRevealText
            text="The CME model unites design elements with ecological principles and cultural heritage and local economic systems to develop sustainable solutions for mountainous areas with fragile environments."
            className="font-sans text-sm md:text-base font-light text-brand-charcoal/75 leading-relaxed tracking-wide"
          />

          <ScrollRevealText
            text="The collection represents LA's goal to develop a creative economy based in mountains which supports local communities and protects nature while showcasing Himalayan innovation worldwide."
            className="font-sans text-sm md:text-base font-light text-brand-charcoal/75 leading-relaxed tracking-wide"
          />
        </motion.div>

        {/* Small decorative separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="h-[1px] w-20 bg-brand-red/40 mx-auto pt-2"
        />
      </div>
    </section>
  );
}
