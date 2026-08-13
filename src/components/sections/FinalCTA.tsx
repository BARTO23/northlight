"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkle } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import Button from "../ui/Button";
import { AnimatedSection, AnimatedItem } from "../ui/AnimatedSection";

export default function FinalCTA() {
  return (
    <AnimatedSection className="px-6 py-24 md:px-8 md:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1400px] relative z-10">
        <AnimatedItem className="text-center">
          <EyebrowBadge>Let&apos;s create</EyebrowBadge>
          <h2 className="mt-4 text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tighter text-white max-w-[18ch] mx-auto leading-[1.05]">
            Ready to build something that stops the scroll?
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-[48ch] mx-auto">
            Every great project starts with a conversation. Tell us about yours and we&apos;ll show you what&apos;s possible.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" className="bg-white text-zinc-950 hover:bg-zinc-100">
              Book a Free Call <ArrowRight size={16} weight="light" />
            </Button>
            <Button variant="ghost" className="text-zinc-400 hover:text-white">
              See Our Process
            </Button>
          </div>
        </AnimatedItem>

        <AnimatedItem className="mt-16">
          <div className="flex items-center justify-center gap-8 text-zinc-500 text-xs font-mono tracking-wider uppercase">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-2"
            >
              <Sparkle size={12} weight="light" className="text-emerald-400" /> Strategy
            </motion.span>
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-2"
            >
              <Sparkle size={12} weight="light" className="text-cyan-400" /> Design
            </motion.span>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-2"
            >
              <Sparkle size={12} weight="light" className="text-violet-400" /> Engineering
            </motion.span>
          </div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
