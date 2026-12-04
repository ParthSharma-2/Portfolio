"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  baseOpacity: number;
  currentRadius: number;
  currentOpacity: number;
  offsetX: number;
  offsetY: number;
}

const STAR_COUNT = 82;
const PROXIMITY_RADIUS = 150;
const MAX_OFFSET = 12;

export function AmbientStarfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.08 + Math.random() * 0.14;
      const baseRadius = 0.9 + Math.random() * 1.0;
      const baseOpacity = 0.42 + Math.random() * 0.16;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseRadius,
        baseOpacity,
        currentRadius: baseRadius,
        currentOpacity: baseOpacity,
        offsetX: 0,
        offsetY: 0,
      };
    });

    const pointer = { x: -9999, y: -9999, active: false };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === "dark";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;

          if (s.x < -10) s.x = width + 10;
          else if (s.x > width + 10) s.x = -10;
          if (s.y < -10) s.y = height + 10;
          else if (s.y > height + 10) s.y = -10;
        }

        let proximity = 0;
        let targetOffsetX = 0;
        let targetOffsetY = 0;

        if (pointer.active && !prefersReducedMotion) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < PROXIMITY_RADIUS && dist > 0.001) {
            proximity = 1 - dist / PROXIMITY_RADIUS;
            const push = proximity * MAX_OFFSET;
            targetOffsetX = (dx / dist) * push;
            targetOffsetY = (dy / dist) * push;
          }
        }

        const baseOp = isDark ? s.baseOpacity : s.baseOpacity * 0.42;
        const targetOp = isDark
          ? baseOp + proximity * (0.98 - baseOp)
          : baseOp + proximity * (0.48 - baseOp);
        const targetRad = s.baseRadius * (1 + proximity * 0.6);

        s.currentOpacity += (targetOp - s.currentOpacity) * 0.12;
        s.currentRadius += (targetRad - s.currentRadius) * 0.12;
        s.offsetX += (targetOffsetX - s.offsetX) * 0.1;
        s.offsetY += (targetOffsetY - s.offsetY) * 0.1;

        const drawX = s.x + s.offsetX;
        const drawY = s.y + s.offsetY;

        ctx.save();
        if (isDark) {
          if (proximity > 0.05) {
            ctx.shadowBlur = 8 + proximity * 4;
            ctx.shadowColor = `rgba(41, 151, 255, ${(0.45 * proximity).toFixed(3)})`;
          } else {
            ctx.shadowBlur = 3;
            ctx.shadowColor = "rgba(245, 245, 247, 0.25)";
          }
        }
        ctx.fillStyle = isDark
          ? `rgba(245, 245, 247, ${s.currentOpacity.toFixed(3)})`
          : `rgba(29, 29, 31, ${s.currentOpacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.currentRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const tick = () => {
      if (!document.hidden) {
        renderFrame();
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const onVisibilityChange = () => {
      if (!document.hidden && prefersReducedMotion) {
        renderFrame();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
