"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Animated "energy pulse" from chip core outward (desktop only).
 * Uses Inkscape-traced SVG. Radial mask center at chip core position.
 * Hidden on mobile for performance.
 */
export function HeroCircuitGlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return; // skip animation on mobile

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });

    tl.fromTo(
      el,
      { "--m1": "4%", "--o1": "0.6" },
      { "--m1": "110%", "--o1": "0", duration: 3.5, ease: "power2.out" },
      0
    );

    tl.fromTo(
      el,
      { "--m2": "3%", "--o2": "0.45" },
      { "--m2": "85%", "--o2": "0", duration: 3, ease: "power2.out" },
      0.8
    );

    tl.fromTo(
      el,
      { "--m3": "6%", "--o3": "0.3" },
      { "--m3": "130%", "--o3": "0", duration: 4, ease: "power1.out" },
      1.6
    );

    return () => { tl.kill(); };
  }, []);

  /* Chip core = ~68% from left, ~33% from top (from user screenshot annotation) */
  const mask = (sizeVar: string, opacityVar: string, fallbackSize: string, fallbackOp: string, softEdge: string) =>
    `radial-gradient(ellipse var(${sizeVar}, ${fallbackSize}) var(${sizeVar}, ${fallbackSize}) at 68% 33%, rgba(0,0,0,var(${opacityVar}, ${fallbackOp})) 0%, rgba(0,0,0,var(${opacityVar}, ${fallbackOp})) ${softEdge}, transparent 100%)`;

  const svgStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "right",
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none hidden lg:block"
      aria-hidden="true"
    >
      {/* Pulse 1 — main wave */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: mask("--m1", "--o1", "4%", "0", "55%"),
          WebkitMaskImage: mask("--m1", "--o1", "4%", "0", "55%"),
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-traces.svg" alt="" style={{ ...svgStyle, opacity: 0.5 }} />
      </div>

      {/* Pulse 2 — secondary */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: mask("--m2", "--o2", "3%", "0", "45%"),
          WebkitMaskImage: mask("--m2", "--o2", "3%", "0", "45%"),
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-traces.svg" alt="" style={{ ...svgStyle, opacity: 0.35 }} />
      </div>

      {/* Pulse 3 — ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: mask("--m3", "--o3", "6%", "0", "35%"),
          WebkitMaskImage: mask("--m3", "--o3", "6%", "0", "35%"),
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-traces.svg" alt="" style={{ ...svgStyle, opacity: 0.25, filter: "blur(2px)" }} />
      </div>
    </div>
  );
}
