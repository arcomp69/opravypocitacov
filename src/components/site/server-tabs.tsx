"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export interface ServerTab {
  id: string;
  /** Tab title. */
  title: string;
  /** Second line of the tab button (hidden up to 900px). */
  tabNote: string;
  icon: ReactNode;
  /** Detail panel, rendered on the server and shown while the tab is selected. */
  panel: ReactNode;
}

export interface ServerTabsProps {
  tabs: readonly ServerTab[];
}

const TAB_BASE =
  "m-0 flex w-full cursor-pointer appearance-none items-center gap-4 rounded-3xl border-0 py-3.5 pr-5 pl-3.5 text-left text-ink";
const TAB_ON = "bg-white shadow-[inset_0_0_0_2px_#0B7A3B,0_12px_30px_rgba(16,28,23,0.12)]";
const TAB_OFF = "bg-surface shadow-[inset_0_0_0_1px_#E3E7E4]";
const ICON_BASE = "flex h-[68px] w-[92px] flex-none items-center justify-center rounded-2xl";

/** The three server variant buttons; only the state lives on the client. */
export function ServerTabs({ tabs }: ServerTabsProps) {
  const [selected, setSelected] = useState(tabs[0]?.id);

  return (
    <>
      <div
        role="group"
        aria-label="Variant servera"
        className="mt-[clamp(32px,4vw,48px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4"
      >
        {tabs.map((tab) => {
          const on = tab.id === selected;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelected(tab.id)}
              aria-pressed={on}
              aria-controls={`server-panel-${tab.id}`}
              className={`${TAB_BASE} ${on ? TAB_ON : TAB_OFF}`}
            >
              <span className={`${ICON_BASE} ${on ? "bg-mint" : "bg-[#E6EAE7]"}`}>{tab.icon}</span>
              <span className="min-w-0">
                <span className="block font-display text-[20px] leading-tight font-semibold tracking-[-0.01em]">
                  {tab.title}
                </span>
                <span className="mt-[3px] block text-[15px] leading-[1.4] text-text-muted max-[900px]:hidden">
                  {tab.tabNote}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div key={tab.id} id={`server-panel-${tab.id}`} hidden={tab.id !== selected}>
          {tab.panel}
        </div>
      ))}
    </>
  );
}
