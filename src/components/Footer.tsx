"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && (window as any).lenisInstance) {
      (window as any).lenisInstance.scrollTo(0, { duration: 2.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (typeof window !== "undefined" && (window as any).lenisInstance) {
      (window as any).lenisInstance.scrollTo(href, { duration: 2.2 });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      id="contact"
      className="bg-brand-cream border-t border-brand-charcoal/10 py-20 px-6 md:px-12 text-brand-charcoal/70"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Contact Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-brand-charcoal/10">
          {/* Left Column - Editorial copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold block">
              Inquiries
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal tracking-wide leading-tight">
              Get in Touch
            </h3>
            <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/70 leading-relaxed tracking-wide">
              For wholesale orders, custom backstrap loom runs, or community collaborations, send us a message. We would love to share our mountain stories and textile details with you.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-brand-charcoal/40 font-mono">
                  Studio Location
                </p>
                <p className="font-sans text-xs font-light text-brand-charcoal">
                  Dzongu, North Sikkim, India
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-brand-charcoal/40 font-mono">
                  Email
                </p>
                <p className="font-sans text-xs font-light text-brand-charcoal">
                  hello@la-himalayas.org
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Premium form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col justify-center space-y-4 py-8"
              >
                <div className="text-brand-red font-serif text-2xl font-light">
                  Thank you for reaching out.
                </div>
                <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed max-w-md">
                  We have received your message. A coordinator from our Dzongu studio or MLAS NGO partner will get in touch with you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-charcoal transition-colors duration-300 py-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none text-xs font-light text-brand-charcoal focus:outline-none placeholder-brand-charcoal/40"
                    />
                  </div>
                  {/* Email field */}
                  <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-charcoal transition-colors duration-300 py-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none text-xs font-light text-brand-charcoal focus:outline-none placeholder-brand-charcoal/40"
                    />
                  </div>
                </div>
                {/* Message field */}
                <div className="relative border-b border-brand-charcoal/20 focus-within:border-brand-charcoal transition-colors duration-300 py-2">
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your inquiry..."
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-none text-xs font-light text-brand-charcoal focus:outline-none placeholder-brand-charcoal/40 resize-none"
                  />
                </div>
                
                {/* Submit button */}
                <div className="pt-2">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="py-3 px-8 text-[10px] uppercase tracking-[0.25em] font-medium transition-all duration-300 border border-brand-charcoal text-brand-charcoal bg-transparent hover:bg-brand-charcoal hover:text-brand-cream cursor-pointer"
                  >
                    Send Message
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-8 md:space-y-0">
          {/* Logo & Info */}
          <div className="space-y-4">
            <a
              href="#"
              onClick={handleScrollToTop}
              className="font-serif text-3xl font-light tracking-widest text-brand-charcoal block"
            >
              LA
            </a>
            <p className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 max-w-sm">
              Dzongu, North Sikkim · Mountain CME Model
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <a
              href="#collections"
              onClick={(e) => handleScrollTo(e, "#collections")}
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:text-brand-red transition-colors"
            >
              Collections
            </a>
            <a
              href="#story"
              onClick={(e) => handleScrollTo(e, "#story")}
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:text-brand-red transition-colors"
            >
              Story
            </a>
            <a
              href="#craft"
              onClick={(e) => handleScrollTo(e, "#craft")}
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:text-brand-red transition-colors"
            >
              Craft
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-brand-charcoal/10" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-brand-charcoal/45 font-medium">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-1 sm:space-y-0">
            <span>&copy; {new Date().getFullYear()} LA Brand. All rights reserved.</span>
            <span className="hidden sm:inline text-brand-charcoal/20">|</span>
            <span>Made by Lucide Tech</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-brand-charcoal transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">
              Pinterest
            </a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">
              Catalogue PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
