"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Two-phase hero animation (optimized for older hardware):
 * Phase 1 (intro): single light beam sweeps across once
 * Phase 2 (loop): single radial pulse from chip core
 *
 * Only 1 animated layer at a time (instead of 3) for GPU performance.
 * Uses opacity animation instead of CSS mask for smoother rendering.
 */
export function HeroSvgPulse() {
  const sweepRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sweep = sweepRef.current;
    const pulse = pulseRef.current;
    if (!sweep || !pulse) return;

    const master = gsap.timeline();

    /* Phase 1: single sweep beam */
    master.fromTo(
      sweep,
      { "--pos": "-20%" },
      { "--pos": "120%", duration: 2.5, ease: "power1.inOut" },
      0
    );
    master.to(sweep, { opacity: 0, duration: 0.5 }, 2.2);

    /* Phase 2: looping pulse */
    const loop = gsap.timeline({ repeat: -1, repeatDelay: 2 });

    loop.fromTo(
      pulse,
      { "--size": "5%", "--alpha": "0.6" },
      { "--size": "100%", "--alpha": "0", duration: 3, ease: "power2.out" },
    );

    master.add(loop, 2.5);

    return () => { master.kill(); };
  }, []);

  const imgClass = "absolute inset-0 h-full w-full object-cover object-right";

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Sweep beam (Phase 1) — single layer */}
      <div
        ref={sweepRef}
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          willChange: "transform",
          transform: "translateZ(0)",
          maskImage: "linear-gradient(135deg, transparent calc(var(--pos, -20%) - 6%), rgba(0,0,0,0.8) var(--pos, -20%), transparent calc(var(--pos, -20%) + 6%))",
          WebkitMaskImage: "linear-gradient(135deg, transparent calc(var(--pos, -20%) - 6%), rgba(0,0,0,0.8) var(--pos, -20%), transparent calc(var(--pos, -20%) + 6%))",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-traces-hd.png" alt="" className={imgClass} style={{ filter: "brightness(2.5) saturate(0.6)", opacity: 0.6 }} />
      </div>

      {/* Radial pulse (Phase 2) — single layer, no blur */}
      <div
        ref={pulseRef}
        className="absolute inset-0"
        style={{
          mixBlendMode: "screen",
          willChange: "transform",
          transform: "translateZ(0)",
          maskImage: "radial-gradient(ellipse var(--size, 5%) var(--size, 5%) at 68% 33%, rgba(0,0,0,var(--alpha, 0)) 0%, rgba(0,0,0,var(--alpha, 0)) 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse var(--size, 5%) var(--size, 5%) at 68% 33%, rgba(0,0,0,var(--alpha, 0)) 0%, rgba(0,0,0,var(--alpha, 0)) 40%, transparent 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero-traces-hd.png" alt="" className={imgClass} style={{ filter: "brightness(2.5) saturate(0.4)", opacity: 0.55 }} />
      </div>
    </div>
  );
}
