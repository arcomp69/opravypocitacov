import { ButtonLink, CheckIcon } from "@/components/site/ui";

/** Listed under the one "V cene prenájmu" heading, so the items do not repeat "v cene". */
const RENTAL_INCLUDES: readonly string[] = [
  "Plnohodnotné kopírovacie zariadenie A3/A4",
  "Kompletný servis",
  "Spotrebný materiál",
];

/** "Predaj a prenájom tlačiarní": tinted banner with the offer on the left and the rental price card. */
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
            <p className="mt-4 max-w-[560px] text-[17px] text-[#34413B]">
              Servis zahŕňa pravidelnú údržbu, opravy a&nbsp;diagnostiku. Tonery a&nbsp;papier
              dodáme priamo k&nbsp;vám.
            </p>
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
                <p className="text-[15px] font-semibold text-[#0A5E2E]">V&nbsp;cene prenájmu</p>
                <ul className="m-0 mt-3 grid list-none gap-[11px] p-0 text-[17px]">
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
