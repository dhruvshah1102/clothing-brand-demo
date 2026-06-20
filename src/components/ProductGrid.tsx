"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product, products } from "../data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  activeFilter: "All" | "Mutanchi" | "Nom" | "ChubaKo" | "Boho";
  setActiveFilter: (filter: "All" | "Mutanchi" | "Nom" | "ChubaKo" | "Boho") => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductGrid({
  activeFilter,
  setActiveFilter,
  onAddToCart,
}: ProductGridProps) {
  const categories: ("All" | "Mutanchi" | "Nom" | "ChubaKo" | "Boho")[] = [
    "All",
    "Mutanchi",
    "Nom",
    "ChubaKo",
    "Boho",
  ];

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((prod) => prod.collection === activeFilter);

  return (
    <section
      id="products-showcase"
      className="bg-brand-cream py-24 md:py-36 px-6 md:px-12 border-b border-brand-charcoal/5 scroll-mt-[60px]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold block">
            The Catalogue
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal tracking-wide">
            Product Showcase
          </h2>
          <p className="font-sans text-xs md:text-sm text-brand-charcoal/60 tracking-wider">
            Discover the textures and patterns of Sikkim. Handwoven nettle, cotton, and local wool items developed in Dzongu.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center border-b border-brand-charcoal/10 pb-4 max-w-lg mx-auto overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex space-x-6 md:space-x-8 px-4 shrink-0">
            {categories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="relative pb-2 text-[10px] md:text-xs uppercase tracking-[0.25em] font-medium transition-colors duration-300 focus:outline-none"
                >
                  <span
                    className={
                      isActive
                        ? "text-brand-red"
                        : "text-brand-charcoal/50 hover:text-brand-charcoal"
                    }
                  >
                    {cat}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-red"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* End of list statement */}
        <div className="text-center pt-8">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-brand-charcoal/30">
            End of Current Catalogue · dzongu 2025
          </p>
        </div>
      </div>
    </section>
  );
}
