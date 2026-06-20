"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Product } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onIncrement,
  onDecrement,
  onRemove,
}: CartDrawerProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-brand-charcoal/30 backdrop-blur-[2px]"
          />

          {/* Drawer Panel */}
          <motion.div
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[420px] bg-brand-cream flex flex-col shadow-2xl border-l border-brand-charcoal/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-brand-charcoal/10">
              <div className="space-y-0.5">
                <h2 className="font-serif text-xl font-light text-brand-charcoal tracking-wide">
                  Your Selection
                </h2>
                <p className="text-[10px] uppercase tracking-[0.25em] text-brand-charcoal/40 font-mono">
                  {totalItems === 0
                    ? "No items yet"
                    : `${totalItems} item${totalItems !== 1 ? "s" : ""} selected`}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 border border-brand-charcoal/10 hover:border-brand-charcoal/30 hover:bg-brand-charcoal/[0.03] transition-all duration-300"
                aria-label="Close cart"
              >
                <X className="w-4 h-4 text-brand-charcoal/70" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto py-6 px-8 space-y-6">
              <AnimatePresence initial={false}>
                {items.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full pt-24 space-y-4 text-center"
                  >
                    <ShoppingBag className="w-10 h-10 text-brand-charcoal/15" />
                    <p className="font-sans text-xs text-brand-charcoal/40 tracking-wider uppercase">
                      Your selection is empty
                    </p>
                    <p className="font-serif text-sm text-brand-charcoal/30 font-light italic max-w-[200px]">
                      Explore the catalogue and add pieces you love.
                    </p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="flex gap-4 pb-6 border-b border-brand-charcoal/8 last:border-0 last:pb-0"
                    >
                      {/* Thumbnail */}
                      <div className="w-[72px] h-[90px] bg-brand-charcoal/5 border border-brand-charcoal/8 overflow-hidden shrink-0">
                        {item.product.image !== "placeholder" ? (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-brand-charcoal/20" />
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-[0.2em] text-brand-charcoal/40 font-mono font-semibold">
                            {item.product.collection} · {item.product.code}
                          </p>
                          <h4 className="font-serif text-sm font-light text-brand-charcoal tracking-wide leading-snug">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] text-brand-charcoal/50 font-sans">
                            {item.product.materials}
                          </p>
                          {item.product.size && (
                            <p className="text-[9px] font-mono text-brand-charcoal/40 uppercase tracking-wide">
                              {item.product.size}
                            </p>
                          )}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-0 border border-brand-charcoal/15">
                            <button
                              onClick={() => onDecrement(item.product.id)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-brand-charcoal/[0.04] transition-colors duration-200"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 text-brand-charcoal/60" />
                            </button>
                            <span className="w-8 text-center text-xs font-mono text-brand-charcoal font-medium border-x border-brand-charcoal/15 h-7 flex items-center justify-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onIncrement(item.product.id)}
                              className="w-7 h-7 flex items-center justify-center hover:bg-brand-charcoal/[0.04] transition-colors duration-200"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 text-brand-charcoal/60" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemove(item.product.id)}
                            className="p-1.5 text-brand-charcoal/30 hover:text-brand-red transition-colors duration-200"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-8 py-6 border-t border-brand-charcoal/10 space-y-4">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-brand-charcoal/50 font-mono">
                  <span>Total Pieces</span>
                  <span className="text-brand-charcoal font-semibold">{totalItems}</span>
                </div>
                <button className="w-full py-4 bg-brand-charcoal text-brand-cream text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-brand-red transition-colors duration-400">
                  Enquire About This Selection
                </button>
                <p className="text-center text-[9px] text-brand-charcoal/30 tracking-wider uppercase font-mono">
                  Handcrafted in Dzongu · Made to Order
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
