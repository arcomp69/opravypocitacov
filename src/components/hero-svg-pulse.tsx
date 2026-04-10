"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Two-phase hero animation:
 * Phase 1 (intro): 3 light beams sweep across circuit lines once
 * Phase 2 (loop): radial pulse expanding from chip core, repeating
 */
export function HeroSvgPulse() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const master = gsap.timeline();

    /* ── Phase 1: Sweep beams (plays once) ── */
    const intro = gsap.timeline();

    intro.fromTo(
      el,
      { "--sweep1": "-30%" },
      { "--sweep1": "130%", duration: 2.5, ease: "power1.inOut" },
      0
    );
    intro.fromTo(
      el,
      { "--sweep2": "130%" },
      { "--sweep2": "-30%", duration: 3, ease: "power1.inOut" },
      0.8
    );
    intro.fromTo(
      el,
      { "--sweep3": "-20%" },
      { "--sweep3": "120%", duration: 2.5, ease: "power1.inOut" },
      0.4
    );

    // Fade out sweep layers at end of intro
    intro.to(el, { "--sweep-opacity": "0", duration: 0.8, ease: "power1.out" }, 2.5);
    // Fade in pulse layers
    intro.fromTo(el, { "--pulse-opacity": "0" }, { "--pulse-opacity": "1", duration: 0.8, ease: "power1.in" }, 2.5);

    master.add(intro);

    /* ── Phase 2: Radial pulse (loops forever) ── */
    const pulse = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });

    pulse.fromTo(
      el,
      { "--p1": "3%", "--a1": "0.7" },
      { "--p1": "100%", "--a1": "0", duration: 3, ease: "power2.out" },
      0
    );
    pulse.fromTo(
      el,
      { "--p2": "2%", "--a2": "0.5" },
      { "--p2": "80%", "--a2": "0", duration: 2.8, ease: "power2.out" },
      0.7
    );
    pulse.fromTo(
      el,
      { "--p3": "5%", "--a3": "0.35" },
      { "--p3": "120%", "--a3": "0", duration: 3.5, ease: "power1.out" },
      1.4
    );

    master.add(pulse, 3);

    return () => { master.kill(); };
  }, []);

  const img = "absolute inset-0 h-full w-full object-cover object-right";

  /* Sweep mask — thin bright band moving across */
  const sweep = (pos: string, fallback: string, angle: string) =>
    `linear-gradient(${angle}, transparent calc(var(${pos}, ${fallback}) - 8%), rgba(0,0,0,0.7) calc(var(${pos}, ${fallback}) - 2%), rgba(0,0,0,1) var(${pos}, ${fallback}), rgba(0,0,0,0.7) calc(var(${pos}, ${fallback}) + 2%), transparent calc(var(${pos}, ${fallback}) + 8%))`;

  /* Radial pulse mask — expanding circle from chip core */
  const pulse = (s: string, a: string, fs: string, fa: string, edge: string) =>
    `radial-gradient(ellipse var(${s},${fs}) var(${s},${fs}) at 68% 33%, rgba(0,0,0,var(${a},${fa})) 0%, rgba(0,0,0,var(${a},${fa})) ${edge}, transparent 100%)`;

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ "--sweep-opacity": "1", "--pulse-opacity": "0" } as React.CSSProperties}>

      {/* ── SWEEP LAYERS (Phase 1) ── */}
      <div style={{ opacity: "var(--sweep-opacity, 1)" } as React.CSSProperties}>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: sweep("--sweep1", "-30%", "135deg"), WebkitMaskImage: sweep("--sweep1", "-30%", "135deg") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(2.5) saturate(0.6)", opacity: 0.65 }} />
        </div>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: sweep("--sweep2", "130%", "45deg"), WebkitMaskImage: sweep("--sweep2", "130%", "45deg") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(2) saturate(0.5)", opacity: 0.5 }} />
        </div>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: sweep("--sweep3", "-20%", "180deg"), WebkitMaskImage: sweep("--sweep3", "-20%", "180deg") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(2.2) saturate(0.4)", opacity: 0.45 }} />
        </div>
      </div>

      {/* ── PULSE LAYERS (Phase 2) ── */}
      <div style={{ opacity: "var(--pulse-opacity, 0)" } as React.CSSProperties}>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: pulse("--p1","--a1","3%","0","50%"), WebkitMaskImage: pulse("--p1","--a1","3%","0","50%") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(3) saturate(0.5) blur(4px)", opacity: 0.7 }} />
        </div>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: pulse("--p2","--a2","2%","0","40%"), WebkitMaskImage: pulse("--p2","--a2","2%","0","40%") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(3) saturate(0.3) blur(3px)", opacity: 0.55 }} />
        </div>
        <div className="absolute inset-0" style={{ mixBlendMode: "screen", maskImage: pulse("--p3","--a3","5%","0","30%"), WebkitMaskImage: pulse("--p3","--a3","5%","0","30%") }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-traces.svg" alt="" className={img} style={{ filter: "brightness(4) saturate(0.2) blur(8px)", opacity: 0.4 }} />
        </div>
      </div>
    </div>
  );
}
