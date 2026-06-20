"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onClose: () => void;
}

const cycleImages = [
  "/images/01-hero-nettle-fiber.jpg",
  "/images/23-hand-spinning.jpg",
  "/images/16-artisans-hand-painted-felt.jpg",
  "/images/21-dhurrie-nom-lights.jpg",
  "/images/22-bamboo lantern.jpg",
  "/images/18-shirt-temi-sakura-front.jpg",
  "/images/20-shirt-bangera-baas-front.jpg",
  "/images/05-dhurrie-rug-rusyuko.jpg",
  "/images/02-aerial-river-artisans.jpg"
];

export default function Loader({ onClose }: LoaderProps) {
  const [stage, setStage] = useState<
    "logo-intro" | "carousel-grow" | "carousel-hold" | "bloom-swell" | "bloom-zoom" | "bloom-bleed" | "hero-hold" | "text-reveal"
  >("logo-intro");

  const [logoOpacity, setLogoOpacity] = useState(1);
  const [thumbnailImages, setThumbnailImages] = useState<string[]>([
    cycleImages[0],
    cycleImages[1],
    cycleImages[2],
    cycleImages[3],
    cycleImages[4],
  ]);

  // Stage transition timeline
  useEffect(() => {
    let timers: NodeJS.Timeout[] = [];

    const runLoop = () => {
      setStage("logo-intro");
      setLogoOpacity(1);

      // Stage 2: Carousel Grow starts at 0.9s
      timers.push(setTimeout(() => setStage("carousel-grow"), 900));

      // Stage 2 Hold starts at 2.8s (1.9s duration from 0.9s)
      timers.push(setTimeout(() => setStage("carousel-hold"), 2800));

      // Stage 3 Swell starts at 4.1s (1.3s duration from 2.8s)
      timers.push(setTimeout(() => setStage("bloom-swell"), 4100));

      // Stage 3 Zoom starts at 4.47s (0.37s duration from 4.1s)
      timers.push(setTimeout(() => setStage("bloom-zoom"), 4470));

      // Stage 3 Bleed starts at 5.27s (after 0.8s zoom)
      timers.push(setTimeout(() => setStage("bloom-bleed"), 5270));

      // Stage 4 Hold starts at 5.77s (after 0.5s bleed)
      timers.push(setTimeout(() => setStage("hero-hold"), 5770));

      // Stage 4 Text starts at 6.44s (after 0.67s hold)
      timers.push(setTimeout(() => setStage("text-reveal"), 6440));

      // Automatically close and transition to main site at 7.51s (after 1.07s text stage)
      timers.push(
        setTimeout(() => {
          onClose();
        }, 7510)
      );
    };

    runLoop();

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  // Logo Intro internal timing (fade out after 0.2s)
  useEffect(() => {
    if (stage === "logo-intro") {
      const timer = setTimeout(() => {
        setLogoOpacity(0);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  // Slot machine image cycling
  useEffect(() => {
    if (stage === "logo-intro") {
      setThumbnailImages([
        cycleImages[0],
        cycleImages[1],
        cycleImages[2],
        cycleImages[3],
        cycleImages[4],
      ]);
      return;
    }

    const isZoomingOrHold =
      stage === "bloom-swell" ||
      stage === "bloom-zoom" ||
      stage === "bloom-bleed" ||
      stage === "hero-hold" ||
      stage === "text-reveal";

    if (isZoomingOrHold) {
      setThumbnailImages((prev) => {
        const next = [...prev];
        next[2] = "/images/01-hero-nettle-fiber.jpg"; // Center card settles on actual Hero image
        return next;
      });
      return;
    }

    // Cycle images every 80ms during Stage 2
    const interval = setInterval(() => {
      setThumbnailImages((prev) => {
        return prev.map((img) => {
          const pool = cycleImages.filter((i) => i !== img);
          return pool[Math.floor(Math.random() * pool.length)];
        });
      });
    }, 80);

    return () => clearInterval(interval);
  }, [stage]);

  const handleEnterSite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose();
  };

  // Coordinates and dimensions
  // Container: w-[40vw] h-[8vh]
  // Card Width W = 6.67vw
  // Gap G = 1.67vw (25% of W)
  // Left values: i * (W + G) => index * 8.33vw

  const getCard2Animate = () => {
    switch (stage) {
      case "logo-intro":
        return {
          width: "0.13vw", // 2% of 6.67vw (hairline sliver)
          height: "8vh",
          left: "16.67vw",
          top: "0vh",
          borderRadius: "8px",
          scale: 1,
        };
      case "carousel-grow":
        return {
          width: "6.67vw",
          height: "8vh",
          left: "16.67vw",
          top: "0vh",
          borderRadius: "8px",
          scale: 1,
        };
      case "carousel-hold":
      case "bloom-swell":
        return {
          width: "6.67vw",
          height: "8vh",
          left: "16.67vw",
          top: "0vh",
          borderRadius: "8px",
          scale: 1,
        };
      case "bloom-zoom":
        return {
          width: "94vw",
          height: "94vh",
          left: "-27vw",
          top: "-43vh",
          borderRadius: "0px",
          scale: 1,
        };
      case "bloom-bleed":
      case "hero-hold":
      case "text-reveal":
        return {
          width: "100vw",
          height: "100vh",
          left: "-30vw",
          top: "-46vh",
          borderRadius: "0px",
          scale: 1.05,
        };
    }
  };

  const getCard2Transition = () => {
    switch (stage) {
      case "carousel-grow":
        return {
          width: {
            duration: 0.38,
            delay: 0.76, // 2 * 0.38s
            ease: "easeOut",
          },
        };
      case "bloom-zoom":
        return {
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
        };
      case "bloom-bleed":
        return {
          duration: 0.5,
          ease: "easeOut",
        };
      default:
        return { duration: 0.3 };
    }
  };

  const getOtherCardAnimate = (index: number) => {
    const isLeft = index < 2;
    const isZoomedOrBleed =
      stage === "bloom-zoom" ||
      stage === "bloom-bleed" ||
      stage === "hero-hold" ||
      stage === "text-reveal";

    if (isZoomedOrBleed) {
      return {
        x: isLeft ? "-20vw" : "20vw",
        opacity: 0,
        scale: 0.2,
        filter: "blur(4px)",
      };
    }

    return {
      x: "0vw",
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    };
  };

  const getOtherCardTransition = () => {
    if (stage === "bloom-zoom") {
      return { duration: 0.16, ease: "easeIn" }; // Disappear quickly, gone by half-bloom
    }
    return { duration: 0.3 };
  };

  const maskStyle = {
    maskImage: "linear-gradient(to right, transparent, black 18px, black calc(100% - 18px), transparent)",
    WebkitMaskImage: "linear-gradient(to right, transparent, black 18px, black calc(100% - 18px), transparent)",
  };

  const showCarousel = stage !== "logo-intro";

  return (
    <div
      onClick={handleEnterSite}
      className="fixed inset-0 z-[9999] bg-white w-screen h-screen overflow-hidden select-none cursor-pointer flex items-center justify-center"
    >
      {/* Stage 1: Logo Intro */}
      {stage === "logo-intro" && (
        <div
          className={`absolute inset-0 flex items-center justify-center bg-white transition-opacity duration-[130ms] ease-linear ${
            logoOpacity === 1 ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="font-serif text-4xl md:text-5xl font-light tracking-[0.3em] text-brand-charcoal pl-4">
            LA
          </span>
        </div>
      )}

      {/* Stage 2 & 3: Carousel and Blooming */}
      {showCarousel && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-10 overflow-hidden">
          <motion.div
            animate={{
              scale: stage === "bloom-swell" ? 1.3 : 1,
            }}
            transition={{
              duration:
                stage === "bloom-swell"
                  ? 0.37
                  : stage === "bloom-zoom"
                  ? 0.8
                  : 0.5,
              ease: stage === "bloom-swell" ? "easeIn" : ([0.25, 0.1, 0.25, 1.0] as any),
            }}
            style={
              stage === "bloom-zoom" ||
              stage === "bloom-bleed" ||
              stage === "hero-hold" ||
              stage === "text-reveal"
                ? {}
                : maskStyle
            }
            className="relative w-[40vw] h-[8vh] flex items-center"
          >
            {[0, 1, 2, 3, 4].map((index) => {
              const isCenter = index === 2;

              return isCenter ? (
                <motion.div
                  key={index}
                  initial={{ width: "0.13vw" }}
                  animate={getCard2Animate()}
                  transition={getCard2Transition() as any}
                  className="absolute bg-cover bg-center bg-no-repeat bg-black"
                  style={{
                    backgroundImage: `url('${thumbnailImages[index]}')`,
                    height:
                      stage === "bloom-zoom" ||
                      stage === "bloom-bleed" ||
                      stage === "hero-hold" ||
                      stage === "text-reveal"
                        ? undefined
                        : "100%",
                  }}
                />
              ) : (
                <motion.div
                  key={index}
                  initial={{ width: "0.13vw" }}
                  animate={{
                    width: "6.67vw",
                    ...getOtherCardAnimate(index),
                  }}
                  transition={{
                    width: {
                      duration: 0.38,
                      delay: index * 0.38,
                      ease: "easeOut",
                    },
                    ...getOtherCardTransition(),
                  } as any}
                  className="absolute bg-cover bg-center bg-no-repeat bg-black rounded-[8px]"
                  style={{
                    left: `${index * 8.33}vw`,
                    height: "100%",
                    backgroundImage: `url('${thumbnailImages[index]}')`,
                  }}
                />
              );
            })}
          </motion.div>
        </div>
      )}

      {/* Stage 4: Headline text reveal */}
      {stage === "text-reveal" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-brand-charcoal/50 via-brand-charcoal/25 to-brand-charcoal/65 pointer-events-none"
        >
          <div className="space-y-6 max-w-4xl mx-auto flex flex-col items-center">
            {/* Brand Wordmark */}
            <h1 className="font-serif text-7xl sm:text-8xl md:text-[11rem] font-extralight tracking-[0.2em] text-brand-cream/95 leading-none select-none pl-3 sm:pl-6">
              LA
            </h1>

            {/* Tagline */}
            <p className="font-sans text-xs sm:text-sm md:text-base uppercase tracking-[0.22em] sm:tracking-[0.35em] text-brand-cream/85 font-light px-4">
              Woven from the Sikkim Himalayas
            </p>

            {/* Sub-tagline */}
            <div className="flex items-center justify-center space-x-2 md:space-x-4 pt-4">
              <span className="hidden sm:inline-block h-[1px] w-8 bg-brand-cream/30"></span>
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-brand-cream/65 text-center px-2">
                Dzongu Mountain Economy
              </span>
              <span className="hidden sm:inline-block h-[1px] w-8 bg-brand-cream/30"></span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Persistent Skip CTA */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        onClick={handleEnterSite}
        className={`absolute top-6 right-6 md:top-12 md:right-12 z-50 py-2.5 px-5 text-[9px] uppercase tracking-[0.25em] font-medium transition-all duration-500 border rounded-full backdrop-blur-xs shadow-xs cursor-pointer ${
          stage === "bloom-zoom" ||
          stage === "bloom-bleed" ||
          stage === "hero-hold" ||
          stage === "text-reveal"
            ? "border-brand-cream/30 text-brand-cream/80 hover:bg-brand-cream hover:text-brand-charcoal hover:border-brand-cream"
            : "border-brand-charcoal/20 text-brand-charcoal/70 hover:bg-brand-charcoal hover:text-brand-cream hover:border-brand-charcoal"
        }`}
      >
        Skip Intro
      </motion.button>
    </div>
  );
}
