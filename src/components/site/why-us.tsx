import type { ReactNode } from "react";

interface Fact {
  value: string;
  label: ReactNode;
}

interface Reason {
  title: string;
  text: ReactNode;
}

const FACTS: readonly Fact[] = [
  { value: "20+", label: <>rokov na trhu, od&nbsp;roku&nbsp;2006</> },
];

/** Three reasons that say something checkable. What the other sections already say is left out. */
const REASONS: readonly Reason[] = [
  {
    title: "Poznáte svojho technika",
    text: (
      <>
        Viete, komu voláte a&nbsp;kto príde váš problém riešiť. Žiadne call centrá ani anonymní
        technici.
      </>
    ),
  },
  {
    title: "Pre firmy každej veľkosti",
    text: (
      <>
        Živnostník s&nbsp;dvoma počítačmi aj firma s&nbsp;desiatkami staníc. Servisnú zmluvu
        ušijeme na mieru aj firme s&nbsp;vlastným serverom.
      </>
    ),
  },
  {
    title: "Certifikovaní partneri",
    text: (
      <>
        Microsoft, Sophos, Acronis a&nbsp;ESET Partner, predajca EPSON a&nbsp;Konica Minolta.
        Pracujeme s&nbsp;overenými riešeniami.
      </>
    ),
  },
];

/** "Prečo my": heading with the facts card on the left, three reasons as ruled rows on the right. */
export function WhyUs() {
  return (
    <section aria-labelledby="preco-my-nadpis" className="bg-surface">
      <div className="container-site section-y flex flex-wrap items-start gap-x-[clamp(40px,6vw,104px)] gap-y-10">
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
                <span className="min-w-20 flex-none font-display text-[44px] font-semibold leading-none tracking-[-0.03em] text-brand">
                  {fact.value}
                </span>
                <span className="text-[15px] text-[#34413B]">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-[1.6_1_420px] border-b border-[#CDD5D0]">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="grid gap-x-[clamp(24px,3vw,48px)] gap-y-2 border-t border-[#CDD5D0] py-[clamp(22px,2.4vw,30px)] min-[700px]:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]"
            >
              <h3 className="text-[clamp(20px,1.7vw,22px)] leading-tight tracking-[-0.012em] text-balance">
                {reason.title}
              </h3>
              <p className="m-0 text-[17px] text-pretty text-text-muted">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
