"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ExternalArrowIcon, NewTabHint } from "@/components/site/ui";

const ISL_JOIN_URL = "https://www.islonline.com/join/?code=";

/** Session-code input that opens the ISL Light join page in a new tab. */
export function ConnectBox() {
  const [code, setCode] = useState("");
  /** The technician may dictate the code in groups ("123 456"); spaces are not part of it. */
  const cleaned = code.replace(/\s+/g, "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cleaned) return;
    window.open(
      `${ISL_JOIN_URL}${encodeURIComponent(cleaned)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex gap-2 max-[600px]:flex-col">
      <input
        type="text"
        inputMode="numeric"
        enterKeyHint="go"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Zadajte kód relácie"
        aria-label="Kód relácie"
        autoComplete="off"
        className="h-[52px] min-w-0 flex-1 max-[600px]:flex-none rounded-lg border border-line-strong bg-white px-4 text-center font-mono text-lg tracking-widest text-ink placeholder:font-sans placeholder:text-[15px] placeholder:tracking-normal placeholder:text-text-soft focus:border-brand"
      />
      <button
        type="submit"
        disabled={!cleaned}
        className="inline-flex h-[52px] items-center justify-center gap-2 rounded-lg bg-brand px-[26px] text-[15px] font-semibold text-white transition-[background-color,color,border-color] hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-line disabled:text-text-soft"
      >
        Pripojiť
        <ExternalArrowIcon />
        <NewTabHint />
      </button>
    </form>
  );
}
