"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ArrowRight, Globe, FilmStrip, PaintBucket } from "@phosphor-icons/react";
import EyebrowBadge from "../ui/EyebrowBadge";
import Button from "../ui/Button";

const FRAME_COUNT = 92;

const projects = [
  { id: "p1", show: 0.04, hide: 0.17, name: "Aether", category: "Brand Identity", icon: PaintBucket },
  { id: "p2", show: 0.20, hide: 0.33, name: "Pulse", category: "Motion Design", icon: FilmStrip },
  { id: "p3", show: 0.36, hide: 0.49, name: "Vanta", category: "Web Platform", icon: Globe },
  { id: "p4", show: 0.52, hide: 0.64, name: "Drift", category: "Product Design", icon: PaintBucket },
  { id: "p5", show: 0.67, hide: 0.78, name: "Solara", category: "Brand Identity", icon: FilmStrip },
];

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const tickingRef = useRef(false);
  const prevVisibleRef = useRef("");
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const [showCta, setShowCta] = useState(false);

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
      img.src = `/tunnel-frames/frame_${String(i).padStart(4, "0")}.jpg`;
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

        if (introRef.current) {
          const opacity = Math.max(0, 1 - progress / 0.06);
          introRef.current.style.opacity = String(opacity);
        }

        const newVisible = new Set<string>();
        for (const p of projects) {
          if (progress >= p.show && progress < p.hide) {
            newVisible.add(p.id);
          }
        }
        const newIds = [...newVisible].sort().join(",");
        if (newIds !== prevVisibleRef.current) {
          prevVisibleRef.current = newIds;
          setVisibleCards(newVisible);
        }

        setShowCta(progress >= 0.82);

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
    <section ref={sectionRef} style={{ height: "500vh" }} className="scroll-animation relative bg-zinc-950">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" />

        {!loaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 gap-4">
            <div className="text-sm font-mono text-zinc-400 tracking-wider uppercase">
              Loading Projects
            </div>
            <div className="h-[3px] w-48 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full w-full rounded-full bg-aurora transition-all duration-300"
                style={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <div className="text-xs font-mono text-zinc-500">
              {Math.round(loadProgress * 100)}%
            </div>
          </div>
        )}

        <div
          ref={introRef}
          className="absolute top-12 left-8 md:left-16 pointer-events-none"
        >
          <EyebrowBadge>Selected Work</EyebrowBadge>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tighter text-white max-w-[20ch]">
            Projects we&apos;re proud of
          </h2>
        </div>

        <div className="absolute bottom-12 right-8 md:right-16 flex flex-col gap-3">
          {loaded && projects.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                className={`transition-all duration-400 ${
                  visibleCards.has(p.id)
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
              >
                <div className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 min-w-[200px]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                      <Icon size={16} weight="light" className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                      <p className="text-xs text-zinc-400">{p.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {showCta && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-500">
            <div className="text-center">
              <EyebrowBadge>Let&apos;s work together</EyebrowBadge>
              <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-white">
                Ready to build something?
              </h2>
              <p className="mt-3 text-zinc-300 max-w-[40ch] mx-auto">
                Every great project starts with a conversation. Let&apos;s talk about yours.
              </p>
              <div className="mt-6">
                <Button variant="secondary">
                  Book a Free Call <ArrowRight size={16} weight="light" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
