"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Image as ImageIcon } from "lucide-react";

interface Step {
  id: number;
  label: string;
  title: string;
  caption: string;
  image: string;
  isPlaceholder: boolean;
}

const steps: Step[] = [
  {
    id: 1,
    label: "Step 01",
    title: "Fiber Extraction",
    caption: "Raw wild nettle (Sissnu) is hand-stripped, boiled in ash, and washed to extract the raw gold fiber.",
    image: "/images/01-hero-nettle-fiber.jpg",
    isPlaceholder: false,
  },
  {
    id: 2,
    label: "Step 02",
    title: "Hand Spinning",
    caption: "Dzongu artisans spin the raw nettle fiber into durable, texturized yarn using traditional hand spindles.",
    image: "/images/23-hand-spinning.jpg",
    isPlaceholder: false,
  },
  {
    id: 3,
    label: "Step 03",
    title: "Backstrap Loom",
    caption: "Weavers from Nom set up traditional wood and strap looms to weave coarse nettle, wool, and cotton blankets.",
    image: "/images/16-artisans-hand-painted-felt.jpg",
    isPlaceholder: false,
  },
  {
    id: 4,
    label: "Step 04",
    title: "Embroidery",
    caption: "Sikkimese communities hand-stitch intricate motifs of street traffic, cherry blossoms, and mountain peaks.",
    image: "/images/image.png",
    isPlaceholder: false,
  },
  {
    id: 5,
    label: "Step 05",
    title: "Creative Economy",
    caption: "Finished products are packaged and shared globally, supporting local indigenous herders and weavers.",
    image: "/images/02-aerial-river-artisans.jpg",
    isPlaceholder: false,
  },
];

export default function MaterialJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="story"
      className="bg-brand-cream py-24 md:py-36 px-6 md:px-12 border-b border-brand-charcoal/5"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold block">
              The Process
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide">
              Material Journey
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-brand-charcoal/60 tracking-wider max-w-md">
            Everything is co-created with nature. From raw stinging nettle fiber harvested by rivers to handmade premium garments.
          </p>
        </div>

        {/* Horizontal scroll container */}
        <div className="relative">
          {/* Scroll indicators */}
          <div className="absolute right-0 -top-8 hidden md:flex items-center space-x-2 text-[10px] text-brand-charcoal/40 uppercase tracking-[0.2em]">
            <span>Swipe to discover</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>

          <div
            ref={containerRef}
            className="flex space-x-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6 scroll-smooth"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="w-[85vw] sm:w-[380px] shrink-0 snap-start bg-brand-cream border border-brand-charcoal/10 overflow-hidden group flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="h-[260px] md:h-[280px] w-full relative overflow-hidden bg-brand-charcoal/5">
                  {step.isPlaceholder ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-charcoal/5 p-8 text-center border-b border-brand-charcoal/5">
                      <ImageIcon className="w-8 h-8 text-brand-charcoal/20 mb-3" />
                      <span className="text-[10px] uppercase tracking-[0.25em] text-brand-charcoal/50 font-medium">
                        Image Needed
                      </span>
                      <span className="text-[9px] text-brand-charcoal/30 mt-1 uppercase tracking-widest font-mono">
                        {step.title.toLowerCase()} step
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-brand-charcoal/5 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
                    </>
                  )}
                </div>

                {/* Step Metadata & Description */}
                <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-red font-medium">
                      {step.label}
                    </span>
                    <h3 className="font-serif text-xl font-light text-brand-charcoal tracking-wide">
                      {step.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs md:text-sm text-brand-charcoal/70 leading-relaxed font-light">
                    {step.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
