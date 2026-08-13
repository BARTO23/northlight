"use client";

import { Star } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import { AnimatedSection, AnimatedItem } from "../ui/AnimatedSection";

const testimonials = [
  {
    quote: "Northlight transformed our brand from something functional into something iconic. The scroll-animated hero alone increased time-on-page by 3x.",
    author: "Sarah Chen",
    role: "CEO, Aether Technologies",
    rating: 5,
  },
  {
    quote: "Working with Northlight felt more like a creative partnership than a client engagement. They pushed us to think bigger at every turn.",
    author: "Marcus Williams",
    role: "Head of Design, Pulse Labs",
    rating: 5,
  },
  {
    quote: "The level of craft in every pixel is unreal. Our stakeholders literally applauded when they saw the final build.",
    author: "Emily Rodriguez",
    role: "Product Lead, Vanta Studios",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <AnimatedSection className="px-6 py-24 md:px-8 md:py-32 bg-white">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedItem className="text-center mb-16">
          <EyebrowBadge>Testimonials</EyebrowBadge>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-zinc-950 max-w-[18ch] mx-auto">
            Trusted by founders &amp; creators
          </h2>
        </AnimatedItem>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface p-7 h-full flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} weight="fill" className="text-amber-400" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-zinc-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <div className="text-sm font-semibold text-zinc-950">{t.author}</div>
                  <div className="text-xs text-zinc-500">{t.role}</div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
