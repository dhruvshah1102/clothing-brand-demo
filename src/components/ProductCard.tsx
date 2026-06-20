"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "../data/products";
import { Plus, Minus, Check, Info, Image as ImageIcon } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdded) return;
    setIsAdded(true);
    onAddToCart(product, quantity);
    setTimeout(() => {
      setIsAdded(false);
      setQuantity(1);
    }, 2000);
  };

  const incrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((q) => q + 1);
  };

  const decrementQty = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((q) => Math.max(1, q - 1));
  };

  const isMainPlaceholder = product.image === "placeholder";
  const hasDetailImage = !!product.detailImage;

  return (
    <div
      className="bg-brand-cream border border-brand-charcoal/10 overflow-hidden flex flex-col group h-full relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowCaption(false);
      }}
    >
      {/* Product Image Section */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-charcoal/5 border-b border-brand-charcoal/10 select-none">
        <AnimatePresence mode="wait">
          {isMainPlaceholder ? (
            <motion.div
              key="placeholder"
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-brand-charcoal/[0.03]"
            >
              <ImageIcon className="w-8 h-8 text-brand-charcoal/20 mb-3" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-charcoal/50 font-medium">
                Photo Pending
              </span>
              <span className="text-[9px] text-brand-charcoal/30 mt-1 uppercase tracking-widest font-mono">
                {product.code}
              </span>
            </motion.div>
          ) : (
            <div className="absolute inset-0 w-full h-full bg-brand-charcoal/5">
              {/* Base Cover Image */}
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />

              {/* Hover Detail Image Overlay */}
              {hasDetailImage && (
                <motion.img
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number] }}
                  src={product.detailImage}
                  alt={`${product.name} detail view`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
              )}
            </div>
          )}
        </AnimatePresence>

        {/* Hover overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350" />

        {/* Dictionary caption overlay reveal */}
        <AnimatePresence>
          {showCaption && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-x-0 bottom-0 bg-brand-charcoal/95 backdrop-blur-sm text-brand-cream p-5 space-y-2 border-t border-brand-cream/10 z-10"
            >
              <div className="text-[10px] font-mono tracking-widest uppercase text-brand-red font-semibold">
                {product.defWord} · {product.defType}
              </div>
              <p className="text-xs font-serif italic text-brand-cream/95 leading-relaxed">
                "{product.defMeaning}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Size Badge (if available) */}
        {product.size && (
          <div className="absolute top-4 left-4 bg-brand-cream/90 backdrop-blur-sm border border-brand-charcoal/10 text-[9px] uppercase tracking-wider px-2 py-1 font-mono font-medium text-brand-charcoal">
            {product.size}
          </div>
        )}

        {/* Dictionary Trigger Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowCaption(!showCaption);
          }}
          className="absolute top-4 right-4 bg-brand-cream/90 backdrop-blur-sm border border-brand-charcoal/10 p-1.5 hover:bg-brand-red hover:text-brand-cream hover:border-brand-red transition-all duration-300 shadow-sm"
          title="Show Craft Definition"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Product Details Section */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Collection Name & Code */}
          <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.2em] text-brand-charcoal/50 font-mono font-semibold">
            <span>{product.collection}</span>
            <span>{product.code}</span>
          </div>

          {/* Product Name */}
          <h4 className="font-serif text-lg font-light text-brand-charcoal tracking-wide">
            {product.name}
          </h4>

          {/* Materials */}
          <p className="font-sans text-[10px] text-accent-brown/85 font-medium tracking-wide">
            {product.materials}
          </p>

          {/* Description */}
          <p className="font-sans text-xs text-brand-charcoal/70 font-light leading-relaxed pt-1 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="space-y-3">
          {/* Quantity Stepper */}
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.2em] text-brand-charcoal/40 font-mono">
              Qty
            </span>
            <div className="flex items-center border border-brand-charcoal/15">
              <button
                onClick={decrementQty}
                className="w-7 h-7 flex items-center justify-center hover:bg-brand-charcoal/[0.04] transition-colors duration-200"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3 text-brand-charcoal/50" />
              </button>
              <span className="w-8 text-center text-xs font-mono text-brand-charcoal font-medium border-x border-brand-charcoal/15 h-7 flex items-center justify-center">
                {quantity}
              </span>
              <button
                onClick={incrementQty}
                className="w-7 h-7 flex items-center justify-center hover:bg-brand-charcoal/[0.04] transition-colors duration-200"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3 text-brand-charcoal/50" />
              </button>
            </div>
          </div>

          {/* Add to Cart Stateful Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleAddClick}
            className={`w-full py-3 text-[10px] uppercase tracking-[0.25em] font-medium transition-all duration-500 border ${
              isAdded
                ? "bg-brand-red text-brand-cream border-brand-red"
                : "bg-transparent text-brand-charcoal border-brand-charcoal/20 hover:border-brand-charcoal hover:bg-brand-charcoal/[0.02]"
            } flex items-center justify-center space-x-2`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Selection</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>{quantity > 1 ? `Add ${quantity} to Selection` : "Add to Selection"}</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
