"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import Button from "../ui/Button";

const FRAME_COUNT = 106;

const annotations = [
  { id: "card-1", show: 0.10, hide: 0.30, title: "Brand Identity", desc: "Strategic visual systems that define how the world sees you." },
  { id: "card-2", show: 0.35, hide: 0.55, title: "Motion Design", desc: "Narrative-driven animation that brings every pixel to life." },
  { id: "card-3", show: 0.60, hide: 0.80, title: "Digital Products", desc: "End-to-end product design from concept to shipped code." },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const tickingRef = useRef(false);
  const prevVisibleRef = useRef("");
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());

  const drawFrame = useCallback((ctx: CanvasRenderingContext2D, img: HTMLImageElement, cw: number, ch: number) => {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;
    let drawW: number, drawH: number;

    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      if (canvasRatio > imgRatio) {
        drawW = cw; drawH = cw / imgRatio;
      } else {
        drawH = ch; drawW = ch * imgRatio;
      }
      drawW *= 1.3;
      drawH *= 1.3;
    } else {
      if (canvasRatio > imgRatio) {
        drawW = cw; drawH = cw / imgRatio;
      } else {
        drawH = ch; drawW = ch * imgRatio;
      }
    }

    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);

      if (framesRef.current.length > 0) {
        drawFrame(ctx, framesRef.current[0], window.innerWidth, window.innerHeight);
      }
    };

    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frames/frame_${String(i).padStart(4, "0")}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(loadedCount / FRAME_COUNT);
        if (loadedCount === FRAME_COUNT) {
          framesRef.current = imgs;
          setLoaded(true);
          resizeCanvas();
        }
      };
      imgs.push(img);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section || !canvas) { tickingRef.current = false; return; }

        const rect = section.getBoundingClientRect();
        const scrollableHeight = section.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -rect.top / scrollableHeight));

        const frames = framesRef.current;
        if (frames.length > 0) {
          const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));
          const img = frames[frameIndex];
          if (img && img.complete) {
            drawFrame(ctx!, img, window.innerWidth, window.innerHeight);
          }
        }

        if (heroTextRef.current) {
          const opacity = Math.max(0, 1 - progress / 0.08);
          heroTextRef.current.style.opacity = String(opacity);
        }

        const newVisible = new Set<string>();
        for (const ann of annotations) {
          if (progress >= ann.show && progress < ann.hide) {
            newVisible.add(ann.id);
          }
        }
        const newIds = [...newVisible].sort().join(",");
        if (newIds !== prevVisibleRef.current) {
          prevVisibleRef.current = newIds;
          setVisibleCards(newVisible);
        }

        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", onScroll);
    };
  }, [drawFrame]);

  return (
    <section ref={sectionRef} style={{ height: "400vh" }} className="scroll-animation relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" />

        {!loaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#f5f5f5] gap-4">
            <div className="text-sm font-mono text-zinc-500 tracking-wider uppercase">
              Loading Experience
            </div>
            <div className="h-[3px] w-48 overflow-hidden rounded-full bg-zinc-200">
              <div
                className="h-full w-full rounded-full bg-aurora transition-all duration-300"
                style={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <div className="text-xs font-mono text-zinc-400">
              {Math.round(loadProgress * 100)}%
            </div>
          </div>
        )}

        <div
          ref={heroTextRef}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        >
          <EyebrowBadge>Design Agency est. 2020</EyebrowBadge>
          <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tighter text-zinc-950 max-w-[18ch] text-center">
            We build brands that move the<em className="not-italic text-aurora"> world forward</em>.
          </h1>
          <p className="mt-4 text-lg text-zinc-600 max-w-[48ch] text-center">
            Strategy, design, and technology — crafted into experiences that resonate.
          </p>
          <div className="mt-8 pointer-events-auto">
            <Button variant="primary">
              View Our Work <ArrowDown size={16} weight="light" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-6 w-4 rounded-full border-2 border-zinc-300"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-zinc-400"
            />
          </motion.div>
        </div>

        {loaded && annotations.map((ann) => (
          <div
            key={ann.id}
            className={`absolute bottom-12 left-8 md:left-16 max-w-[280px] transition-all duration-400 pointer-events-none ${
              visibleCards.has(ann.id) ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            <div className="card-surface p-5">
              <h3 className="text-sm font-semibold tracking-tight text-zinc-950">{ann.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{ann.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
