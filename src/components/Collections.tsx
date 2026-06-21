"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import { Collection, collections } from "../data/collections";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

interface CollectionsProps {
  onSelectCollection: (collectionName: "Mutanchi" | "Nom" | "ChubaKo" | "Boho") => void;
}

interface CollectionCardProps {
  col: Collection;
  width: any;
  height: any;
  top: any;
  left: any;
  zIndex: number;
  isMobile: boolean;
  isExpanded: boolean;
  onClick: () => void;
}

function CollectionCard({ col, width, height, top, left, zIndex, isMobile, isExpanded, onClick }: CollectionCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isPlaceholder = col.image === "placeholder";

  return (
    <motion.div
      style={{ width, height, top, left, zIndex, willChange: "width, height, top, left" }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="absolute border border-brand-charcoal/10 overflow-hidden flex flex-col justify-end bg-brand-cream cursor-pointer group shadow-sm hover:shadow-md rounded-2xl transition-shadow duration-300"
    >
      {/* Background Image / Placeholder */}
      {isPlaceholder ? (
        <div className="absolute inset-0 bg-brand-charcoal/5 flex flex-col items-center justify-center p-8">
          <ImageIcon className="w-8 h-8 text-brand-charcoal/20 mb-3" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-brand-charcoal/50 font-medium">
            Hero Image Needed
          </span>
        </div>
      ) : (
        <>
          {/* Zoom Effect */}
          <motion.div
            animate={{ 
              scale: isHovered ? 1.03 : 1
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-0 bg-contain bg-center bg-no-repeat bg-black"
            style={{ backgroundImage: `url('${col.image}')`, willChange: "transform" }}
          />
        </>
      )}

      {/* Subtle overlay gradient for mobile text legibility when expanded */}
      {isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isExpanded ? 0.65 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-0"
        />
      )}

      {/* Text details (Only visible on hover on desktop, always visible when expanded on mobile) */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ 
          opacity: isMobile ? (isExpanded ? 1 : 0) : (isHovered ? 1 : 0),
          y: isMobile ? (isExpanded ? 0 : 15) : (isHovered ? 0 : 15)
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative z-10 p-6 md:p-12 space-y-3 md:space-y-4 text-brand-cream select-none w-full"
      >
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl md:text-4xl font-light tracking-wide">
              {col.name}
            </h3>
            <p className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-brand-red font-medium">
              {col.tagline}
            </p>
          </div>
          
          <div className="bg-brand-cream/15 p-2 md:p-2.5 rounded-full border border-brand-cream/20 group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300">
            <ArrowUpRight className="w-3.5 h-3.5 md:w-4 h-4 text-brand-cream" />
          </div>
        </div>

        <p className="font-sans text-[11px] md:text-xs text-brand-cream/70 font-light leading-relaxed max-w-xl line-clamp-3 md:line-clamp-none">
          {col.intro}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Collections({ onSelectCollection }: CollectionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this container
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out raw scroll progress using a spring to prevent jitter and lag on touch devices (mobile)
  const scrollYProgress = useSpring(rawScrollYProgress, {
    damping: 30,
    stiffness: 170,
    mass: 0.15,
    restDelta: 0.001
  });

  const [showHeader, setShowHeader] = useState(true);

  const [isExpanded, setIsExpanded] = useState(false);

  // Monitor scroll progress to hide the header and show mobile card info
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.08) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }

    if (latest > 0.02) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleCollectionClick = (id: "Mutanchi" | "Nom" | "ChubaKo" | "Boho") => {
    onSelectCollection(id);
    if (typeof window !== "undefined" && (window as any).lenisInstance) {
      (window as any).lenisInstance.scrollTo("#products-showcase", { duration: 2.2 });
    } else {
      const target = document.querySelector("#products-showcase");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Position coordinates for Grid state vs Horizontal track targets
  const cardLayouts = isMobile
    ? [
        // Mobile Layout (2x2 grid in viewport grid state below the title)
        { gridLeft: "5vw", gridTop: "32vh", gridWidth: "42vw", gridHeight: "28vh", targetLeft: "5vw" },
        { gridLeft: "53vw", gridTop: "32vh", gridWidth: "42vw", gridHeight: "28vh", targetLeft: "74vw" },
        { gridLeft: "5vw", gridTop: "64vh", gridWidth: "42vw", gridHeight: "28vh", targetLeft: "143vw" },
        { gridLeft: "53vw", gridTop: "64vh", gridWidth: "42vw", gridHeight: "28vh", targetLeft: "212vw" },
      ]
    : [
        // Desktop Layout (2x2 grid below the title spanning full width, like it was before)
        { gridLeft: "5vw", gridTop: "32vh", gridWidth: "43vw", gridHeight: "28vh", targetLeft: "5vw" },
        { gridLeft: "51vw", gridTop: "32vh", gridWidth: "43vw", gridHeight: "28vh", targetLeft: "74vw" },
        { gridLeft: "5vw", gridTop: "64vh", gridWidth: "43vw", gridHeight: "28vh", targetLeft: "143vw" },
        { gridLeft: "51vw", gridTop: "64vh", gridWidth: "43vw", gridHeight: "28vh", targetLeft: "212vw" },
      ];

  // Map scroll progress to horizontal track translation (from 20% scroll to 100% scroll)
  const xTranslation = useTransform(scrollYProgress, [0, 0.20, 1.0], ["0vw", "0vw", "-182vw"]);
  
  // Header text opacity fades out completely before zoom begins (by 8% scroll)
  const headerOpacity = useTransform(scrollYProgress, [0, 0.02, 0.08], [1, 1, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.08], ["0px", "-20px"]);

  // Define scroll transforms unconditionally at parent level to keep React Hook counts static
  // Card 0 (Mutanchi)
  const width0 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[0].gridWidth, cardLayouts[0].gridWidth, "65vw", "65vw"]);
  const height0 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[0].gridHeight, cardLayouts[0].gridHeight, isMobile ? "68vh" : "78vh", isMobile ? "68vh" : "78vh"]);
  const top0 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[0].gridTop, cardLayouts[0].gridTop, isMobile ? "16vh" : "11vh", isMobile ? "16vh" : "11vh"]);
  const left0 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[0].gridLeft, cardLayouts[0].gridLeft, cardLayouts[0].targetLeft, cardLayouts[0].targetLeft]);

  // Card 1 (Nom)
  const width1 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[1].gridWidth, cardLayouts[1].gridWidth, "65vw", "65vw"]);
  const height1 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[1].gridHeight, cardLayouts[1].gridHeight, isMobile ? "68vh" : "78vh", isMobile ? "68vh" : "78vh"]);
  const top1 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[1].gridTop, cardLayouts[1].gridTop, isMobile ? "16vh" : "11vh", isMobile ? "16vh" : "11vh"]);
  const left1 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[1].gridLeft, cardLayouts[1].gridLeft, cardLayouts[1].targetLeft, cardLayouts[1].targetLeft]);

  // Card 2 (ChubaKo)
  const width2 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[2].gridWidth, cardLayouts[2].gridWidth, "65vw", "65vw"]);
  const height2 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[2].gridHeight, cardLayouts[2].gridHeight, isMobile ? "68vh" : "78vh", isMobile ? "68vh" : "78vh"]);
  const top2 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[2].gridTop, cardLayouts[2].gridTop, isMobile ? "16vh" : "11vh", isMobile ? "16vh" : "11vh"]);
  const left2 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[2].gridLeft, cardLayouts[2].gridLeft, cardLayouts[2].targetLeft, cardLayouts[2].targetLeft]);

  // Card 3 (Boho)
  const width3 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[3].gridWidth, cardLayouts[3].gridWidth, "65vw", "65vw"]);
  const height3 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[3].gridHeight, cardLayouts[3].gridHeight, isMobile ? "68vh" : "78vh", isMobile ? "68vh" : "78vh"]);
  const top3 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[3].gridTop, cardLayouts[3].gridTop, isMobile ? "16vh" : "11vh", isMobile ? "16vh" : "11vh"]);
  const left3 = useTransform(scrollYProgress, [0, 0.08, 0.20, 1.0], [cardLayouts[3].gridLeft, cardLayouts[3].gridLeft, cardLayouts[3].targetLeft, cardLayouts[3].targetLeft]);

  return (
    <div ref={containerRef} id="collections" className="relative h-[350vh] bg-brand-cream border-b border-brand-charcoal/5">
      {/* Sticky top viewport wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center bg-brand-cream">
        
        {/* Section Header (remains relative to viewport and fades out) */}
        <div className={`absolute top-8 md:top-14 left-6 md:left-12 z-20 pointer-events-none transition-opacity duration-300 ${showHeader ? "opacity-100" : "opacity-0"}`}>
          <motion.div style={{ opacity: headerOpacity, y: headerY }} className="max-w-xl space-y-2 md:space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-semibold block">
              The Families
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-brand-charcoal tracking-wide">
              Sub-Collections
            </h2>
            <p className="font-sans text-[10px] md:text-xs text-brand-charcoal/60 tracking-wider">
              Explore our curated collection families, each weaving stories of pastoral routes, minimal lifestyles, and local botany.
            </p>
          </motion.div>
        </div>

        {/* Moving Track */}
        <motion.div style={{ x: xTranslation, willChange: "transform" }} className="relative w-full h-full">
          <CollectionCard
            col={collections[0]}
            width={width0}
            height={height0}
            top={top0}
            left={left0}
            zIndex={2}
            isMobile={isMobile}
            isExpanded={isExpanded}
            onClick={() => handleCollectionClick(collections[0].id)}
          />
          <CollectionCard
            col={collections[1]}
            width={width1}
            height={height1}
            top={top1}
            left={left1}
            zIndex={2}
            isMobile={isMobile}
            isExpanded={isExpanded}
            onClick={() => handleCollectionClick(collections[1].id)}
          />
          <CollectionCard
            col={collections[2]}
            width={width2}
            height={height2}
            top={top2}
            left={left2}
            zIndex={1}
            isMobile={isMobile}
            isExpanded={isExpanded}
            onClick={() => handleCollectionClick(collections[2].id)}
          />
          <CollectionCard
            col={collections[3]}
            width={width3}
            height={height3}
            top={top3}
            left={left3}
            zIndex={1}
            isMobile={isMobile}
            isExpanded={isExpanded}
            onClick={() => handleCollectionClick(collections[3].id)}
          />
        </motion.div>
      </div>
    </div>
  );
}
