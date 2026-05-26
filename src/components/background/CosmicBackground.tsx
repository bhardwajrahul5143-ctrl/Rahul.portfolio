"use client";

import { useEffect, useRef } from "react";
import { useThemeContext } from "@/components/providers/ThemeProvider";

type Star = {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  twinkle: number;
  twinkleSpeed: number;
};

type Dust = {
  x: number;
  y: number;
  angle: number;
  speed: number;
  len: number;
};

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

/** Seeded pseudo-random — consistent layout, never grid-like */
function seededRandom(seed: number) {
  const x = Math.sin(seed * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function createStars(count: number, w: number, h: number): Star[] {
  return Array.from({ length: count }, (_, i) => {
    const r1 = seededRandom(i * 1.7);
    const r2 = seededRandom(i * 2.3 + 100);
    const r3 = seededRandom(i * 3.1 + 200);
    return {
      x: r1 * w,
      y: r2 * h,
      z: 0.2 + r3 * 0.8,
      px: 0,
      py: 0,
      twinkle: r2 * Math.PI * 2,
      twinkleSpeed: 0.008 + r3 * 0.02,
    };
  });
}

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, mounted } = useThemeContext();
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let dust: Dust[] = [];
    let meteors: Meteor[] = [];
    let meteorTimer = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = Math.min(w * h, 2_500_000);
      stars = createStars(Math.floor(density / 2800), w, h);
      dust = Array.from({ length: 18 }, (_, i) => ({
        x: seededRandom(i * 5.1) * w,
        y: seededRandom(i * 7.3) * h,
        angle: seededRandom(i * 2.9) * Math.PI * 2,
        speed: 0.08 + seededRandom(i) * 0.15,
        len: 40 + seededRandom(i * 4) * 120,
      }));
    };

    const spawnMeteor = () => {
      const edge = Math.floor(Math.random() * 3);
      let x = 0;
      let y = 0;
      if (edge === 0) {
        x = Math.random() * w * 0.6;
        y = -20;
      } else if (edge === 1) {
        x = w + 20;
        y = Math.random() * h * 0.5;
      } else {
        x = Math.random() * w;
        y = -20;
      }
      meteors.push({
        x,
        y,
        vx: -(4 + Math.random() * 6),
        vy: 2 + Math.random() * 4,
        life: 0,
        maxLife: 50 + Math.random() * 40,
      });
    };

    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / w,
        y: e.clientY / h,
      };
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const isLight = () => document.documentElement.getAttribute("data-theme") === "light";

    const draw = () => {
      if (!prefersReduced) time += 1;

      const light = isLight();
      ctx.clearRect(0, 0, w, h);

      const mx = (mouseRef.current.x - 0.5) * 2;
      const my = (mouseRef.current.y - 0.5) * 2;

      // Drifting dust filaments (subtle, not particle spam)
      ctx.lineCap = "round";
      for (const d of dust) {
        if (!prefersReduced) {
          d.x += Math.cos(d.angle) * d.speed;
          d.y += Math.sin(d.angle) * d.speed * 0.4;
          if (d.x < -d.len) d.x = w + d.len;
          if (d.x > w + d.len) d.x = -d.len;
          if (d.y < -d.len) d.y = h + d.len;
          if (d.y > h + d.len) d.y = -d.len;
        }

        const grad = ctx.createLinearGradient(
          d.x,
          d.y,
          d.x + Math.cos(d.angle) * d.len,
          d.y + Math.sin(d.angle) * d.len
        );
        const alpha = light ? 0.04 : 0.06;
        grad.addColorStop(0, "transparent");
        grad.addColorStop(
          0.5,
          light ? `rgba(8,145,178,${alpha})` : `rgba(34,211,238,${alpha})`
        );
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(
          d.x + Math.cos(d.angle) * d.len,
          d.y + Math.sin(d.angle) * d.len
        );
        ctx.stroke();
      }

      // Star field — depth parallax, irregular twinkle
      for (const s of stars) {
        const parallax = 12 * s.z;
        const sx = s.x + mx * parallax;
        const sy = s.y + my * parallax;

        if (!prefersReduced) {
          s.twinkle += s.twinkleSpeed;
        }
        const tw = 0.35 + Math.sin(s.twinkle) * 0.35 + s.z * 0.3;
        const radius = (light ? 0.6 : 0.9) * s.z;

        if (s.z > 0.65) {
          ctx.fillStyle = light
            ? `rgba(8,145,178,${tw * 0.5})`
            : `rgba(34,211,238,${tw * 0.7})`;
        } else if (s.z > 0.4) {
          ctx.fillStyle = light
            ? `rgba(100,116,139,${tw * 0.35})`
            : `rgba(226,232,240,${tw * 0.45})`;
        } else {
          ctx.fillStyle = light
            ? `rgba(148,163,184,${tw * 0.25})`
            : `rgba(148,163,184,${tw * 0.3})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Rare cross-flare on bright stars
        if (s.z > 0.75 && tw > 0.55) {
          ctx.strokeStyle = light
            ? `rgba(8,145,178,${tw * 0.12})`
            : `rgba(34,211,238,${tw * 0.15})`;
          ctx.lineWidth = 0.5;
          const flare = 3 + s.z * 4;
          ctx.beginPath();
          ctx.moveTo(sx - flare, sy);
          ctx.lineTo(sx + flare, sy);
          ctx.moveTo(sx, sy - flare);
          ctx.lineTo(sx, sy + flare);
          ctx.stroke();
        }
      }

      // Meteors — infrequent, sharp streaks
      if (!prefersReduced) {
        meteorTimer += 1;
        if (meteorTimer > 280 + Math.random() * 200) {
          spawnMeteor();
          meteorTimer = 0;
        }

        meteors = meteors.filter((m) => {
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;
          const t = 1 - m.life / m.maxLife;
          if (t <= 0) return false;

          const tail = 60 * t;
          const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
          grad.addColorStop(0, light ? `rgba(8,145,178,${0.7 * t})` : `rgba(34,211,238,${0.85 * t})`);
          grad.addColorStop(1, "transparent");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2 * t;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - (m.vx / Math.abs(m.vx || 1)) * tail, m.y - (m.vy / 2) * (tail / 30));
          ctx.stroke();
          return true;
        });
      }

      // Soft center glow pulse (organic, not a perfect circle gradient orb)
      const pulse = 0.5 + Math.sin(time * 0.008) * 0.15;
      const cx = w * (0.5 + mx * 0.03);
      const cy = h * (0.35 + my * 0.02);
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.45 * pulse);
      if (light) {
        rg.addColorStop(0, "rgba(8,145,178,0.06)");
        rg.addColorStop(0.4, "rgba(167,139,250,0.03)");
        rg.addColorStop(1, "transparent");
      } else {
        rg.addColorStop(0, "rgba(34,211,238,0.07)");
        rg.addColorStop(0.35, "rgba(167,139,250,0.04)");
        rg.addColorStop(1, "transparent");
      }
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mounted, theme]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      className="cosmic-canvas pointer-events-none fixed inset-0 z-[1]"
      aria-hidden
    />
  );
}
