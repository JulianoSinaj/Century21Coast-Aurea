"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/mockData";
import { FlagAL } from "./icons";

/**
 * §2.14 — seasonal `.bsp-fx-badge` (fixed bottom-left, z 999). Entrance: opacity .45s +
 * transform .5s cubic-bezier(.2,.9,.3,1.25) from translateY(18px) scale(.94).
 * Hover lifts 2px, active scales .96, the X scales 1.08 on hover. Click → fireworks.
 */
export function FestiveBadge() {
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!siteConfig.festiveBadge.enabled || dismissed) return <canvas ref={canvasRef} className="hidden" />;

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[998]" aria-hidden />
      <div
        className={`bsp-fx-badge fixed bottom-4 left-4 z-[999] transition-[opacity,transform] duration-[450ms,500ms] ease-pop ${
          shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-[18px] scale-[.94] opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => canvasRef.current && launchFireworks(canvasRef.current)}
          className="flex items-center gap-3 rounded-[999px] bg-white py-1.5 pl-2 pr-5 text-left shadow-[0_8px_28px_rgba(0,0,0,.18),0_1px_3px_rgba(0,0,0,.1)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,.22),0_2px_4px_rgba(0,0,0,.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E41E20] active:scale-[.96]"
        >
          <FlagAL width={58} height={48} viewBox="0 0 24 16" preserveAspectRatio="xMidYMid meet" className="shrink-0" />
          <span className="flex flex-col">
            <span className="text-[15px] font-bold leading-tight text-[#1B1B1B]">{siteConfig.festiveBadge.title}</span>
            <span className="text-[12px] leading-tight text-[#6B6B6B]">{siteConfig.festiveBadge.hint}</span>
          </span>
        </button>
        <button
          type="button"
          aria-label="Mbyll"
          onClick={() => setDismissed(true)}
          className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#1B1B1B] text-[12px] leading-none text-white transition-transform duration-200 hover:scale-[1.08]"
        >
          ×
        </button>
      </div>
    </>
  );
}

/** Small canvas burst in the flag colours. */
function launchFireworks(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.scale(dpr, dpr);

  type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string };
  const colors = ["#E41E20", "#000000", "#BEAF87", "#FFFFFF"];
  const particles: Particle[] = [];
  for (let b = 0; b < 5; b++) {
    const cx = innerWidth * (0.2 + Math.random() * 0.6);
    const cy = innerHeight * (0.2 + Math.random() * 0.35);
    for (let i = 0; i < 60; i++) {
      const a = (Math.PI * 2 * i) / 60;
      const sp = 2 + Math.random() * 3.5;
      particles.push({
        x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 70 + Math.random() * 30 + b * 8, color: colors[(i + b) % colors.length],
      });
    }
  }

  const step = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let alive = 0;
    for (const p of particles) {
      if (p.life <= 0) continue;
      alive++;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.vx *= 0.985;
      p.life--;
      ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 3, 3);
    }
    if (alive) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
  };
  requestAnimationFrame(step);
}
