import type { ReactNode } from "react";

interface Fact {
  value: string;
  label: ReactNode;
}

interface Reason {
  title: string;
  /** Always visible. */
  lead: ReactNode;
  /** Hidden at 900px and below (the design's `.hm`). */
  more: ReactNode;
  /** Children of a 24x24 stroked icon. */
  icon: ReactNode;
}

const FACTS: readonly Fact[] = [
  { value: "2006", label: <>rok, odkedy sa staráme o&nbsp;firemné IT</> },
  { value: "9", label: <>oblastí služieb od jedného dodávateľa</> },
  { value: "2", label: <>mestá s&nbsp;okolím: Trenčín a&nbsp;Nitra</> },
];

const REASONS: readonly Reason[] = [
  {
    title: "Osobný prístup",
    lead: <>Viete, komu voláte a&nbsp;kto príde váš problém riešiť.</>,
    more: <> Žiadne call centrá ani anonymní technici.</>,
    icon: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
  },
  {
    title: "Komplexné riešenia",
    lead: <>Kabeláž, servery, licencie, zálohovanie aj bezpečnosť.</>,
    more: <> Jeden kontakt, žiadne presúvanie medzi dodávateľmi.</>,
    icon: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <path d="M16.5 13.5v6M13.5 16.5h6" />
      </>
    ),
  },
  {
    title: "Dlhoročné skúsenosti",
    lead: <>Na trhu pôsobíme od roku 2006.</>,
    more: <> Staráme sa o&nbsp;firmy v&nbsp;Trenčíne, Nitre a&nbsp;okolí.</>,
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2.5" />
        <path d="M4 10h16M8.5 3v4M15.5 3v4" />
      </>
    ),
  },
  {
    title: "Pre firmy každej veľkosti",
    lead: <>Živnostník s&nbsp;dvoma počítačmi aj firma s&nbsp;desiatkami staníc.</>,
    more: <> Servisnú zmluvu ušijeme na mieru aj firme s&nbsp;vlastným serverom.</>,
    icon: <path d="M4 20V10h6v10M10 20V4h10v16M2.5 20h19M14 8.5h2M14 12.5h2M14 16.5h2" />,
  },
  {
    title: "Certifikovaní partneri",
    lead: <>Microsoft, Sophos, Acronis a&nbsp;ESET Partner, predajca EPSON a&nbsp;Konica Minolta.</>,
    more: <> Pracujeme s&nbsp;overenými riešeniami.</>,
    icon: (
      <>
        <circle cx="12" cy="9.5" r="5.5" />
        <path d="M9.8 9.7l1.6 1.6 3-3.2M8.5 14.2L7 21l5-2.5 5 2.5-1.5-6.8" />
      </>
    ),
  },
  {
    title: "Proaktívna správa",
    lead: <>Nečakáme, kým sa niečo pokazí.</>,
    more: <> Monitorujeme, aktualizujeme a&nbsp;predchádzame problémom skôr, ako o&nbsp;nich viete.</>,
    icon: <path d="M3 12.5h4l2.5-6 4 11 2.5-5h5" />,
  },
];

/** "Prečo my": heading with the facts card on the left, six reasons on the right. */
export function WhyUs() {
  return (
    <section aria-labelledby="preco-my-nadpis" className="bg-surface">
      <div className="container-site section-y flex flex-wrap gap-x-[clamp(40px,6vw,104px)] gap-y-10">
        <div className="min-w-0 max-w-[480px] flex-[1_1_340px]">
          <h2
            id="preco-my-nadpis"
            className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em]"
          >
            Nie sme anonymná korporácia
          </h2>
          <p className="mt-4 text-[clamp(17px,1.4vw,20px)] text-text-muted">
            Sme tím ľudí, ktorí vašu infraštruktúru poznajú osobne.
          </p>
          <div className="mt-8 rounded-3xl bg-white px-[26px] py-2 shadow-card">
            {FACTS.map((fact, index) => (
              <div
                key={fact.value}
                className={`flex items-baseline gap-4 py-[18px] ${
                  index < FACTS.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <span className="w-28 flex-none font-display text-[44px] font-semibold leading-none tracking-[-0.03em] text-brand">
                  {fact.value}
                </span>
                <span className="text-[15px] text-[#34413B]">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 flex-[1.6_1_420px] grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] content-start gap-x-[clamp(28px,4vw,56px)] gap-y-0 max-[600px]:grid-cols-2 max-[600px]:gap-x-5">
          {REASONS.map((reason) => (
            <div key={reason.title} className="border-t border-[#CDD5D0] py-6">
              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="inline flex-none align-baseline stroke-brand"
              >
                {reason.icon}
              </svg>
              <h3 className="mt-3 text-wrap text-[20px] leading-tight tracking-[-0.012em]">{reason.title}</h3>
              <p className="mt-2 text-pretty text-text-muted max-[600px]:text-[15px]">
                {reason.lead}
                <span className="max-[900px]:hidden">{reason.more}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
