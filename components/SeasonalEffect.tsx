"use client";

import { useEffect, useRef } from "react";
import type { SeasonalEffectType } from "@/lib/categories";

interface SeasonalEffectProps {
  effect: SeasonalEffectType;
}

const FIREWORK_COLORS = ["#ff5252", "#ffd740", "#00e5ff", "#ff66c4", "#00e676", "#ff9100"];

// Efeitos ambientais sazonais em canvas puro (zero dependências externas) que respeitam prefers-reduced-motion.
export function SeasonalEffect({ effect }: SeasonalEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const stop = effect === "snow" ? runSnow(ctx, () => ({ width, height })) : runFireworks(ctx, () => ({ width, height }));

    return () => {
      stop();
      window.removeEventListener("resize", resize);
    };
  }, [effect]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}

function runSnow(ctx: CanvasRenderingContext2D, getSize: () => { width: number; height: number }) {
  const { width, height } = getSize();
  const count = Math.min(70, Math.max(32, Math.floor(width / 22)));

  const flakes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 2.2 + Math.random() * 4.2,
    vy: 0.55 + Math.random() * 1.15,
    vx: (Math.random() - 0.5) * 0.4,
    phase: Math.random() * Math.PI * 2,
    sway: 0.35 + Math.random() * 0.65,
    crystal: Math.random() > 0.72,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.015,
  }));

  let rafId = 0;

  function drawCrystal(x: number, y: number, r: number, rotation: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function frame() {
    if (!document.hidden) {
      const { width: w, height: h } = getSize();
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        f.phase += 0.018;
        f.x += f.vx + Math.sin(f.phase) * f.sway;
        f.y += f.vy;
        f.rotation += f.spin;

        if (f.y > h + 12) {
          f.y = -12;
          f.x = Math.random() * w;
        }
        if (f.x < -12) f.x = w + 12;
        if (f.x > w + 12) f.x = -12;

        if (f.crystal) {
          drawCrystal(f.x, f.y, f.r * 1.5, f.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
          ctx.fill();
          // Borda azul-gelo sutil para os flocos se destacarem no fundo creme.
          ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(rafId);
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

function runFireworks(ctx: CanvasRenderingContext2D, getSize: () => { width: number; height: number }) {
  const sparks: Spark[] = [];
  const rockets: Rocket[] = [];
  let rafId = 0;
  let lastLaunch = 0;

  function launch() {
    const { width: w, height: h } = getSize();
    // Prioriza laterais e topo para emoldurar o card sem atrapalhar a leitura.
    const side = Math.random();
    const x =
      side < 0.38
        ? w * (0.08 + Math.random() * 0.22)
        : side < 0.76
          ? w * (0.70 + Math.random() * 0.22)
          : w * (0.25 + Math.random() * 0.50);

    rockets.push({
      x,
      y: h + 10,
      targetY: h * (0.12 + Math.random() * 0.28),
      vy: -(6.5 + Math.random() * 3.5),
      color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
    });
  }

  function explode(x: number, y: number, baseColor: string) {
    const count = 26 + Math.floor(Math.random() * 14);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 1.8 + Math.random() * 3.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: Math.random() > 0.25 ? baseColor : FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
        size: 2.2 + Math.random() * 2.4,
        life: 0,
        maxLife: 46 + Math.floor(Math.random() * 22),
      });
    }
  }

  function frame(now: number) {
    if (!document.hidden) {
      const { width: w, height: h } = getSize();
      ctx.clearRect(0, 0, w, h);

      if (now - lastLaunch > 950 + Math.random() * 650) {
        launch();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 1;
        ctx.stroke();

        if (r.y <= r.targetY) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.055;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        if (alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
        // Contorno preto fino mantém os fogos visíveis no fundo creme do Drop.QI.
        ctx.strokeStyle = "rgba(0, 0, 0, 0.55)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    rafId = requestAnimationFrame(frame);
  }

  launch();
  rafId = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(rafId);
}
