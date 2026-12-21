"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";

export type VpsPlanId = "1" | "2" | "3";

export interface VpsPlanScopeProps {
  /** Name shared by the plan radios inside; changes of other inputs are ignored. */
  radioName: string;
  id?: string;
  children: ReactNode;
}

function isPlanId(value: string): value is VpsPlanId {
  return value === "1" || value === "2" || value === "3";
}

/**
 * Root of the VPS block. Keeps the selected plan in one `data-plan` attribute
 * that the stylesheet uses to switch the decorative screen. The radios stay
 * uncontrolled, so table and screen (the children) remain server-rendered.
 *
 * Browsers can restore a previously chosen radio on reload or on going back,
 * without a change event, so the state is also read from the radios on show.
 */
export function VpsPlanScope({ radioName, id, children }: VpsPlanScopeProps) {
  const [plan, setPlan] = useState<VpsPlanId>("1");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function syncFromRadios() {
      const checked = rootRef.current?.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${radioName}"]:checked`,
      );
      if (checked && isPlanId(checked.value)) setPlan(checked.value);
    }
    const frame = requestAnimationFrame(syncFromRadios);
    window.addEventListener("pageshow", syncFromRadios);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", syncFromRadios);
    };
  }, [radioName]);

  function handleChange(event: ChangeEvent<HTMLDivElement>) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      target.type === "radio" &&
      target.name === radioName &&
      isPlanId(target.value)
    ) {
      setPlan(target.value);
    }
  }

  return (
    <div ref={rootRef} className="vx-root" id={id} data-plan={plan} onChange={handleChange}>
      {children}
    </div>
  );
}
