"use client";

import { motion } from "framer-motion";
import { Compass, Ruler, Sparkle, Clock, ChartBar, Cube } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "../ui/AnimatedSection";

const features = [
  {
    icon: Compass,
    title: "Strategic Vision",
    desc: "We start with discovery — understanding your market, audience, and goals before writing a single line of code.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Ruler,
    title: "Pixel-Perfect Craft",
    desc: "Every component, shadow, and transition is tuned by hand. Nothing ships that doesn't feel right.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Sparkle,
    title: "Motion-First Design",
    desc: "Animation isn't decoration — it's communication. We use motion to guide, delight, and explain.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Clock,
    title: "Ships on Time",
    desc: "We've never missed a deadline. Clear scope, daily standups, and a production process that works.",
    colSpan: "md:col-span-2",
  },
  {
    icon: ChartBar,
    title: "Performance Optimized",
    desc: "Lighthouse 90+ scores on every deliverable. Fast load times, smooth scroll, and mobile-first rendering.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Cube,
    title: "3D & Interactive",
    desc: "From scroll-driven canvas animations to WebGL experiences — we bring the third dimension to the web.",
    colSpan: "md:col-span-1",
  },
];

export default function BentoFeatures() {
  return (
    <AnimatedSection className="px-6 py-24 md:px-8 md:py-32 bg-[#f5f5f5]">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedItem className="text-center mb-16">
          <EyebrowBadge>Why Northlight</EyebrowBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-zinc-950 max-w-[20ch] mx-auto">
            Design that works as hard as you do
          </h2>
          <p className="mt-4 text-lg text-zinc-600 max-w-[48ch] mx-auto">
            We blend strategic thinking with world-class execution to create digital experiences that deliver real results.
          </p>
        </AnimatedItem>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <AnimatedItem key={i} className={f.colSpan}>
              <div className="card-surface p-7 h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50">
                  <f.icon size={20} weight="light" className="text-cyan-700" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-950">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{f.desc}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>

        <AnimatedItem className="mt-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-zinc-200"
          >
            <Sparkle size={24} weight="light" className="text-cyan-500" />
          </motion.div>
        </AnimatedItem>
      </div>
    </AnimatedSection>
  );
}
