"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface ZoomableDiagramProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export function ZoomableDiagram({
  src,
  alt,
  width,
  height,
}: ZoomableDiagramProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setIsFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.stopImmediatePropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [lightboxOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return (
    <>
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label={`Expand ${alt}`}
        onClick={() => setLightboxOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setLightboxOpen(true);
          }
        }}
        onMouseEnter={() => {
          if (isFinePointer) setIsHovering(true);
        }}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)]"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          style={{
            transformOrigin: origin,
            transform: isHovering && isFinePointer ? "scale(2.2)" : "scale(1)",
          }}
          className="h-full w-full object-contain transition-transform duration-150 ease-out will-change-transform"
        />

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 bottom-3 rounded-full border border-[var(--border-hairline)] bg-[var(--glass-bg)] px-3 py-1 text-[11px] font-medium text-[var(--ink-secondary)] backdrop-blur-md transition-opacity duration-150 ${
            isHovering ? "opacity-0" : "opacity-100"
          }`}
        >
          Hover to inspect · Click to expand
        </span>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} fullscreen view`}
          data-lenis-prevent
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(false);
            }}
            aria-label="Close fullscreen diagram"
            className="fixed top-5 right-5 z-[110] flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/80"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] max-w-[95vw] items-center justify-center overflow-hidden rounded-xl border border-white/12"
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              className="max-h-[90vh] max-w-[95vw] h-auto w-auto object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
