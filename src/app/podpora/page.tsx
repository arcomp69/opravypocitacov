import type { Metadata } from "next";
import { Headset, Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ConnectBox } from "./connect-box";

export const metadata: Metadata = {
  title: "Vzdialená podpora | AR COMP",
  description:
    "Pripojte sa k technikovi AR COMP pre vzdialenú podporu.",
  robots: { index: false, follow: false },
};

export default function SupportPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <div className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/8 text-primary">
            <Headset className="h-8 w-8" />
          </div>

          <h1 className="font-[family-name:var(--font-bricolage)] text-3xl font-bold tracking-tight">
            Vzdialená podpora
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Zadajte kód relácie, ktorý vám nadiktoval technik AR COMP,
            a kliknite na pripojenie.
          </p>

          {/* Session code input + connect button */}
          <ConnectBox />

          {/* Divider */}
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground/50">alebo</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Direct download */}
          <div className="mt-6">
            <a
              href="https://www.islonline.net/start/ISLLightClient?branch=any&stable_since=2014-01-01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full h-12 gap-2 text-sm"
              >
                <Download className="h-4 w-4" />
                Stiahnuť ISL Light Client manuálne
              </Button>
            </a>
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Späť na hlavnú stránku
          </Link>
        </div>
      </div>
    </div>
  );
}
