"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Manifesto from "../components/Manifesto";
import MaterialJourney from "../components/MaterialJourney";
import Collections from "../components/Collections";
import ProductGrid from "../components/ProductGrid";
import CraftImpact from "../components/CraftImpact";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

export default function Home() {
  const [cartCount, setCartCount] = useState<number>(0);
  const [activeFilter, setActiveFilter] = useState<"All" | "Mutanchi" | "Nom" | "ChubaKo" | "Boho">("All");
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const hasPlayed = sessionStorage.getItem("la_intro_played");
    if (hasPlayed === "true") {
      setShowLoader(false);
    }
  }, []);

  const handleCloseLoader = () => {
    sessionStorage.setItem("la_intro_played", "true");
    document.documentElement.classList.add("intro-played");
    setShowLoader(false);
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const handleSelectCollection = (collectionName: "Mutanchi" | "Nom" | "ChubaKo" | "Boho") => {
    setActiveFilter(collectionName);
  };

  return (
    <div id="top" className="min-h-screen bg-brand-cream text-brand-charcoal selection:bg-brand-red selection:text-brand-cream relative">
      <AnimatePresence mode="wait">
        {showLoader && (
          <motion.div
            key="loader-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="fixed inset-0 z-[9999]"
          >
            <Loader onClose={handleCloseLoader} />
          </motion.div>
        )}
      </AnimatePresence>

      <div id="main-content">
        {/* Navigation */}
        <Navbar cartCount={cartCount} />

        <main>
          {/* Hero Banner */}
          <Hero />

          {/* Brand Manifesto */}
          <Manifesto />

          {/* Sub-collections Grid */}
          <Collections onSelectCollection={handleSelectCollection} />

          {/* Material & Process Timeline */}
          <MaterialJourney />

          {/* Product Catalogue Grid */}
          <ProductGrid
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            onAddToCart={handleAddToCart}
          />

          {/* Craft Impact & Sustainability Stats */}
          <CraftImpact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
