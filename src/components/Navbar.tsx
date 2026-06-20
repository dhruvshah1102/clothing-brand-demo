"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collections", href: "#collections" },
    { name: "Story", href: "#story" },
    { name: "Craft", href: "#craft" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (typeof window !== "undefined" && (window as any).lenisInstance) {
      (window as any).lenisInstance.scrollTo(href, { duration: 2.2 });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const isNavbarSolid = isScrolled || isMobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isNavbarSolid
            ? "bg-brand-cream/90 backdrop-blur-md border-b border-brand-charcoal/10 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo mark */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, "#top")}
            className={`font-serif text-3xl font-light tracking-widest transition-colors duration-500 hover:opacity-85 ${
              isNavbarSolid ? "text-brand-charcoal" : "text-brand-cream"
            }`}
          >
            LA
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-500 hover:tracking-[0.23em] ${
                  isNavbarSolid
                    ? "text-brand-charcoal/80 hover:text-brand-red"
                    : "text-brand-cream/80 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Cart Icon & Mobile Hamburger */}
          <div className="flex items-center space-x-6">
            <button onClick={onCartClick} className="relative cursor-pointer group p-1 focus:outline-none">
              <ShoppingBag
                className={`w-5 h-5 transition-colors duration-500 ${
                  isNavbarSolid
                    ? "text-brand-charcoal group-hover:text-brand-red"
                    : "text-brand-cream group-hover:text-white"
                }`}
              />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-brand-red text-white text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-brand-charcoal transition-colors duration-500" />
              ) : (
                <Menu
                  className={`w-6 h-6 transition-colors duration-500 ${
                    isNavbarSolid ? "text-brand-charcoal" : "text-brand-cream"
                  }`}
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 top-[70px] z-40 bg-brand-cream md:hidden flex flex-col justify-start px-8 py-12 space-y-8 border-t border-brand-charcoal/10"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-lg font-serif text-brand-charcoal tracking-wide border-b border-brand-charcoal/5 pb-3 block"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-8 text-xs text-brand-charcoal/40 tracking-wider">
               Dzongu, North Sikkim · UNDP CME Model
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
