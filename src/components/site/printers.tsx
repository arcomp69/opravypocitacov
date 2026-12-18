import type { ReactNode } from "react";
import { ButtonLink, CheckIcon } from "@/components/site/ui";

interface PrinterFeature {
  title: string;
  text: string;
  /** Contents of the 24x24 line icon. */
  icon: ReactNode;
}

const FEATURES: readonly PrinterFeature[] = [
  {
    title: "Predaj a\u00a0prenájom",
    text: "Multifunkčné zariadenia A3/A4 pre kanceláriu",
    icon: (
      <>
        <path d="M7 8V4h10v4" />
        <rect x="4" y="8" width="16" height="8" rx="2" />
        <rect x="7" y="13" width="10" height="7" rx="1" />
      </>
    ),
  },
  {
    title: "Servis a\u00a0údržba",
    text: "Pravidelná údržba, opravy a\u00a0diagnostika",
    icon: (
      <path d="M14.5 5.5a4.5 4.5 0 0 0-5.8 5.8L3.5 16.5l4 4 5.2-5.2a4.5 4.5 0 0 0 5.8-5.8l-3 3-2.5-2.5z" />
    ),
  },
  {
    title: "Spotrebný materiál",
    text: "Tonery a\u00a0papier s\u00a0dodaním priamo k\u00a0vám",
    icon: (
      <>
        <path d="M4 8l8-4 8 4v8l-8 4-8-4z" />
        <path d="M4 8l8 4 8-4M12 12v8" />
      </>
    ),
  },
];

const RENTAL_INCLUDES: readonly string[] = [
  "Plnohodnotné kopírovacie zariadenie A3/A4",
  "Kompletný servis v\u00a0cene",
  "Spotrebný materiál v\u00a0cene",
];

/** "Predaj a prenájom tlačiarní": tinted banner with three features and the rental price card. */
export function Printers() {
  return (
    <section id="tlaciarne" aria-labelledby="tlaciarne-heading" className="bg-white">
      <div className="container-site pb-[clamp(64px,8vw,116px)]">
        <div className="flex flex-wrap items-center gap-x-[clamp(32px,5vw,80px)] gap-y-10 overflow-hidden rounded-3xl bg-[linear-gradient(115deg,#D9EFE1_0,#EAF5EC_48%,#F5F1E4_100%)] p-[clamp(28px,4.5vw,64px)]">
          <div className="min-w-0 flex-[1.35_1_400px]">
            <p className="text-[17px] font-semibold text-[#0A5E2E]">EPSON a&nbsp;Konica Minolta</p>
            <h2
              id="tlaciarne-heading"
              className="mt-2 text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em]"
            >
              Predaj a&nbsp;prenájom tlačiarní
            </h2>
            <p className="mt-[18px] max-w-[560px] text-[clamp(17px,1.4vw,20px)] text-[#34413B]">
              Autorizovaný predaj multifunkčných zariadení A3/A4. Pri prenájme ušetríte počiatočnú
              investíciu a&nbsp;platíte len mesačný paušál vrátane servisu.
            </p>
            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-3.5">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl bg-white/[0.72] p-[18px] max-[600px]:flex max-[600px]:gap-3.5 max-[600px]:px-4 max-[600px]:py-3.5"
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="inline flex-none align-baseline text-brand"
                  >
                    {feature.icon}
                  </svg>
                  <div className="mt-2.5 max-[600px]:mt-0">
                    <p className="text-[17px] font-semibold">{feature.title}</p>
                    <p className="mt-[3px] text-[15px] leading-[1.45] text-[#34413B]">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_320px] justify-center">
            <div className="relative w-full max-w-[400px]">
              <div
                aria-hidden="true"
                className="absolute top-3.5 right-1.5 -bottom-3.5 left-1.5 rotate-[4deg] rounded-3xl bg-white/55"
              />
              <div
                aria-hidden="true"
                className="absolute top-1.5 right-0.5 -bottom-2 left-0.5 rotate-[-2.5deg] rounded-3xl bg-white/80"
              />
              <div className="relative rounded-3xl bg-white p-[clamp(24px,3vw,36px)] shadow-[0_2px_4px_rgba(16,28,23,0.06),0_24px_56px_rgba(11,59,34,0.18)]">
                <p className="text-[17px] font-semibold text-text-muted">Prenájom od</p>
                <p className="mt-1 font-display text-[clamp(68px,7vw,92px)] leading-none font-semibold tracking-[-0.04em] text-brand">
                  45&nbsp;€
                </p>
                <p className="mt-2 text-[17px] text-pretty text-text-muted">mesačne za zariadenie, bez&nbsp;DPH</p>
                <div className="my-[22px] h-px bg-line" />
                <ul className="m-0 grid list-none gap-[11px] p-0 text-[17px]">
                  {RENTAL_INCLUDES.map((item) => (
                    <li key={item} className="flex gap-[11px]">
                      <CheckIcon className="text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href="#kontakt"
                  variant="primary"
                  className="mt-[26px] flex min-h-[50px] w-full"
                >
                  Nezáväzná ponuka
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
