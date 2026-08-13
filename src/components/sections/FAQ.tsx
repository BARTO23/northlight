"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretDown, Plus } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "../ui/AnimatedSection";

const faqs = [
  {
    q: "What does a typical project timeline look like?",
    a: "Most projects run 8–12 weeks from kickoff to launch. Brand identity work is typically 4–6 weeks, while full web builds range from 8–16 weeks depending on complexity.",
  },
  {
    q: "How do you handle the frame-sequence animations?",
    a: "We create the animation in Blender or After Effects, export as a JPG sequence (100–120 frames), and build a custom scroll-driven canvas engine that scrubs through frames as the user scrolls. The result is buttery smooth and works on all devices.",
  },
  {
    q: "Do you work with startups or only established brands?",
    a: "Both. We've helped early-stage founders build brands from scratch and partnered with established companies on rebrands and redesigns. What matters most is ambition, not budget size.",
  },
  {
    q: "What platforms do you build on?",
    a: "We primarily build on Next.js with Tailwind CSS and Framer Motion. For CMS needs, we integrate with Sanity, Contentful, or Prismic. Every site is built for performance first.",
  },
  {
    q: "How do we get started?",
    a: "Book a free discovery call through our site. We'll discuss your goals, share relevant work, and put together a proposal tailored to your needs — usually within a week.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <AnimatedSection className="px-6 py-24 md:px-8 md:py-32 bg-[#f5f5f5]">
      <div className="mx-auto max-w-[800px]">
        <AnimatedItem className="text-center mb-16">
          <EyebrowBadge>FAQ</EyebrowBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-zinc-950 max-w-[18ch] mx-auto">
            Frequently asked questions
          </h2>
        </AnimatedItem>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface overflow-hidden">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-sm font-semibold tracking-tight text-zinc-950">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openIdx === i ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  >
                    <Plus size={16} weight="light" className="text-zinc-400 shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIdx === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-zinc-600 max-w-[55ch]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
