"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CraftImpact() {
  const stats = [
    {
      num: "45+",
      label: "Artisan Families Supported",
      desc: "Providing direct livelihoods in the remote villages of Nom and Dzongu, North Sikkim.",
    },
    {
      num: "100%",
      label: "Regenerative Materials",
      desc: "Made from wild-harvested nettle, organic local wool, cotton, and khadi silk.",
    },
    {
      num: "0%",
      label: "Micro-Plastics & Waste",
      desc: "Our products use natural organic dyes and bio-degradable raw bamboo alternatives.",
    },
  ];

  return (
    <section
      id="craft"
      className="bg-brand-cream py-24 md:py-36 px-6 md:px-12 border-b border-brand-charcoal/5"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Narrative Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold block">
                The Community
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide leading-tight">
                Creative Mountain Economy
              </h2>
            </div>

            <p className="font-sans text-sm md:text-base font-light text-brand-charcoal/80 leading-relaxed tracking-wide">
              LA operates on a <strong>Creative Mountain Economy (CME)</strong> model, uniting ecological principles and cultural heritage with local economic systems to develop sustainable solutions for mountainous areas with fragile environments.
            </p>

            <p className="font-sans text-sm md:text-base font-light text-brand-charcoal/80 leading-relaxed tracking-wide">
              This initiative is supported by <strong>UNDP India</strong> and implemented in collaboration with the <strong>MLAS (NGO)</strong> in Dzongu, North Sikkim. Every purchase directly empowers local Lepcha weavers, preserving traditional backstrap loom knowledge and protecting Himalayan natural habitats.
            </p>

            {/* Quote block */}
            <div className="border-l border-brand-red pl-6 py-1 italic text-brand-charcoal/70 text-sm font-serif">
              "Protecting Dzongu's biodiversity while showcasing traditional Sikkimese craftsmanship to the global stage."
            </div>
          </motion.div>

          {/* Large Team Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative border border-brand-charcoal/10 overflow-hidden bg-brand-charcoal/5 aspect-[4/3] rounded-2xl"
          >
            <img
              src="/images/10-artisan-team-photo.jpg"
              alt="LA Artisan and Weaving Community in Dzongu, Sikkim"
              className="w-full h-full object-cover object-bottom grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:opacity-100"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-charcoal/5 mix-blend-multiply pointer-events-none" />
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 border-t border-brand-charcoal/10 pt-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="space-y-4 text-center md:text-left"
            >
              <h3 className="font-serif text-5xl md:text-6xl font-light text-brand-red tracking-tight">
                {stat.num}
              </h3>
              <div className="space-y-2">
                <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-brand-charcoal font-semibold">
                  {stat.label}
                </h4>
                <p className="font-sans text-xs text-brand-charcoal/60 leading-relaxed font-light">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
