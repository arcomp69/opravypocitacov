"use client";

import { useEffect, useRef } from "react";

/** How long step 1 and step 2 stay before the next one; the stylesheet uses the same times. */
const STEP_MS = [3600, 3400] as const;

export interface VpsConnectPlayProps {
  /** Name shared by the three step radios next to this element. */
  radioName: string;
}

/**
 * Plays the three connection steps once when the screen scrolls into view, and
 * again from whichever step the visitor picks. Renders nothing visible; it
 * drives the step radios that are its siblings. Without script, or with reduced
 * motion, the radios simply show the chosen step.
 */
export function VpsConnectPlay({ radioName }: VpsConnectPlayProps) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const side = markerRef.current?.parentElement;
    if (!side) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const radios = Array.from(
      side.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${radioName}"]`),
    );
    if (radios.length !== 3) return;

    let timers: number[] = [];

    function stop() {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers = [];
      side?.removeAttribute("data-auto");
    }

    function play(from: number) {
      stop();
      radios[from - 1].checked = true;
      if (from >= 3) return;
      side?.setAttribute("data-auto", "");
      let wait = 0;
      for (let step = from; step < 3; step += 1) {
        wait += STEP_MS[step - 1];
        const next = step + 1;
        timers.push(
          window.setTimeout(() => {
            radios[next - 1].checked = true;
            if (next === 3) side?.removeAttribute("data-auto");
          }, wait),
        );
      }
    }

    function handleChange(event: Event) {
      const target = event.target;
      if (target instanceof HTMLInputElement && target.name === radioName) {
        play(Number(target.value));
      }
    }

    side.addEventListener("change", handleChange);

    const stage = side.querySelector(".vx-stage");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          play(1);
        }
      },
      { threshold: 0.5 },
    );
    if (stage) observer.observe(stage);

    return () => {
      observer.disconnect();
      side.removeEventListener("change", handleChange);
      stop();
    };
  }, [radioName]);

  return <span ref={markerRef} hidden />;
}
