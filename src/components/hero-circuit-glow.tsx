"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

/**
 * Subtle animated "energy pulse" flowing outward from the chip core.
 * Uses traced lines extracted from hero-bg.png (pixel-perfect alignment).
 * Tinted warm orange/copper to match the original image.
 */
export function HeroCircuitGlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });

    // Pulse 1: main energy wave expanding from core
    tl.fromTo(
      el,
      { "--m1": "4%", "--o1": "0.6" },
      { "--m1": "110%", "--o1": "0", duration: 3.5, ease: "power2.out" },
      0
    );

    // Pulse 2: secondary wave, delayed
    tl.fromTo(
      el,
      { "--m2": "3%", "--o2": "0.45" },
      { "--m2": "85%", "--o2": "0", duration: 3, ease: "power2.out" },
      0.8
    );

    // Pulse 3: slow subtle ambient
    tl.fromTo(
      el,
      { "--m3": "6%", "--o3": "0.3" },
      { "--m3": "130%", "--o3": "0", duration: 4, ease: "power1.out" },
      1.6
    );

    return () => { tl.kill(); };
  }, []);

  /* Warm orange/copper tint matching the chip image — NOT white */
  const orangeFilter = "sepia(1) saturate(2.5) hue-rotate(-5deg) brightness(1.2)";
  const orangeFilterSoft = "sepia(1) saturate(2) hue-rotate(-5deg) brightness(1.1) blur(1.5px)";

  const maskAt = (sizeVar: string, opacityVar: string, fallbackSize: string, fallbackOp: string, softEdge: string) =>
    `radial-gradient(ellipse var(${sizeVar}, ${fallbackSize}) var(${sizeVar}, ${fallbackSize}) at 63% 47%, rgba(0,0,0,var(${opacityVar}, ${fallbackOp})) 0%, rgba(0,0,0,var(${opacityVar}, ${fallbackOp})) ${softEdge}, transparent 100%)`;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    >
      {/* Pulse 1 — main wave */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: maskAt("--m1", "--o1", "4%", "0", "55%"),
          WebkitMaskImage: maskAt("--m1", "--o1", "4%", "0", "55%"),
        }}
      >
        <Image
          src="/hero-traces.png"
          alt=""
          fill
          className="object-cover object-right"
          style={{ filter: orangeFilter, opacity: 0.5 }}
        />
      </div>

      {/* Pulse 2 — secondary */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: maskAt("--m2", "--o2", "3%", "0", "45%"),
          WebkitMaskImage: maskAt("--m2", "--o2", "3%", "0", "45%"),
        }}
      >
        <Image
          src="/hero-traces.png"
          alt=""
          fill
          className="object-cover object-right"
          style={{ filter: orangeFilter, opacity: 0.35 }}
        />
      </div>

      {/* Pulse 3 — ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          maskImage: maskAt("--m3", "--o3", "6%", "0", "35%"),
          WebkitMaskImage: maskAt("--m3", "--o3", "6%", "0", "35%"),
        }}
      >
        <Image
          src="/hero-traces.png"
          alt=""
          fill
          className="object-cover object-right"
          style={{ filter: orangeFilterSoft, opacity: 0.25 }}
        />
      </div>
    </div>
  );
}
