"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function ConnectBox() {
  const [code, setCode] = useState("");

  function handleConnect() {
    const trimmed = code.trim();
    if (!trimmed) return;
    window.open(
      `https://www.islonline.com/join/?code=${encodeURIComponent(trimmed)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="mt-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleConnect()}
          placeholder="Zadajte kód relácie"
          className="h-14 flex-1 rounded-lg border border-border bg-card px-4 text-center text-lg font-mono tracking-widest placeholder:text-muted-foreground/40 placeholder:text-sm placeholder:tracking-normal focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <Button
          size="lg"
          onClick={handleConnect}
          disabled={!code.trim()}
          className="h-14 gap-2 px-6 text-sm font-semibold shadow-[0_0_24px_oklch(0.72_0.14_220/0.2)]"
        >
          Pripojiť
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
