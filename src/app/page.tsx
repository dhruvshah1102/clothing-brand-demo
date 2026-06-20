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
import CartDrawer, { CartItem } from "../components/CartDrawer";
import { Product } from "../data/products";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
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

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleCartIncrement = (productId: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleCartDecrement = (productId: string) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.product.id === productId);
      if (!item) return prev;
      if (item.quantity <= 1) return prev.filter((i) => i.product.id !== productId);
      return prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const handleCartRemove = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleSelectCollection = (collectionName: "Mutanchi" | "Nom" | "ChubaKo" | "Boho") => {
    setActiveFilter(collectionName);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onIncrement={handleCartIncrement}
        onDecrement={handleCartDecrement}
        onRemove={handleCartRemove}
      />

      <div id="main-content">
        {/* Navigation */}
        <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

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
