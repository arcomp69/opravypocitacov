import { CheckIcon } from "./ui";
import { AcronisMock } from "./mocks/acronis-mock";
import { EsetMock } from "./mocks/eset-mock";
import { KerioMock } from "./mocks/kerio-mock";
import { Microsoft365Mock } from "./mocks/m365-mock";
import { SophosMock } from "./mocks/sophos-mock";

interface SolutionCopy {
  category: string;
  title: string;
  text: string;
  features: readonly string[];
  /** Accent colour of the category label and the check marks. */
  accentClass: string;
}

const MICROSOFT: SolutionCopy = {
  category: "Produktivita",
  title: "Microsoft 365",
  text: "Exchange Online, Teams, OneDrive, SharePoint a\u00a0aplikácie Office. Ako Microsoft Partner zabezpečíme nákup licencií, migráciu aj priebežnú správu.",
  features: [
    "Exchange Online e-mail",
    "Microsoft Teams",
    "OneDrive for Business",
    "SharePoint Online",
    "Správa licencií a\u00a0používateľov",
    "Migrácia z\u00a0existujúcich riešení",
  ],
  accentClass: "text-steel",
};

const SOPHOS: SolutionCopy = {
  category: "Kybernetická bezpečnosť",
  title: "Sophos",
  text: "Firewall, ochrana počítačov a\u00a0serverov, Wi-Fi aj switche od jedného výrobcu, spravované z\u00a0jednej konzoly Sophos Central. Ako Sophos Partner dodáme zariadenia aj licencie, nasadíme ich a\u00a0staráme sa o\u00a0ich správu.",
  features: [
    "Sophos Firewall novej generácie",
    "Sophos Endpoint pre počítače a\u00a0servery",
    "Sophos MDR: dohľad odborníkov 24/7",
    "Wi-Fi prístupové body",
    "Sieťové switche",
    "VPN pre pobočky a\u00a0prácu z\u00a0domu",
  ],
  accentClass: "text-[#0B5CAD]",
};

const ESET: SolutionCopy = {
  category: "Ochrana zariadení",
  title: "ESET",
  text: "Ochrana koncových zariadení, serverov a\u00a0e-mailov pred vírusmi, ransomvérom a\u00a0online hrozbami. Licencie pre firmy aj koncových zákazníkov.",
  features: [
    "ESET Endpoint Security",
    "Ochrana serverov",
    "Antispam a\u00a0e-mail filter",
    "Správa cez ESET PROTECT",
  ],
  accentClass: "text-brand",
};

const ACRONIS: SolutionCopy = {
  category: "Zálohovanie",
  title: "Acronis Cyber Protect Cloud",
  text: "Zálohovanie a\u00a0kybernetická ochrana v\u00a0jednom. Ako Acronis Partner nasadzujeme cloudové zálohy, ochranu pred ransomvérom a\u00a0obnovu dát.",
  features: [
    "Cloudové zálohovanie",
    "Anti-ransomware ochrana",
    "Disaster recovery",
    "Monitoring a\u00a0reporty",
  ],
  accentClass: "text-[#7A5A14]",
};

const KERIO: SolutionCopy = {
  category: "Firewall",
  title: "Kerio Control\u00a0/ GFI\u00a0Software",
  text: "Podnikový UTM firewall s\u00a0filtrovaním webového obsahu, integrovaným VPN serverom a\u00a0detekciou narušenia. Pre firmy každej veľkosti.",
  features: [
    "UTM firewall",
    "IPS / IDS ochrana",
    "Integrovaný VPN server",
    "Webový filter a\u00a0reporty",
    "Bandwidth management",
    "Centrálna správa pravidiel",
  ],
  accentClass: "text-ink",
};

interface SolutionTextProps {
  copy: SolutionCopy;
  /** "wide" = side-by-side cards (24px block padding, 20px list gap); "stacked" = cards with the mockup on top. */
  layout: "wide" | "stacked";
}

function SolutionText({ copy, layout }: SolutionTextProps) {
  const wide = layout === "wide";
  return (
    <div
      className={
        wide
          ? "flex-[1_1_300px] px-[clamp(16px,2vw,26px)] py-6"
          : "px-[clamp(16px,2vw,26px)] py-[22px]"
      }
    >
      <p className={`m-0 text-[15px] font-semibold ${copy.accentClass}`}>{copy.category}</p>
      <h3 className="mt-1.5 text-[30px] leading-[1.15] tracking-[-0.02em] text-balance">
        {copy.title}
      </h3>
      <p className="mt-3 text-[17px] text-text-muted">{copy.text}</p>
      <ul
        className={`m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-x-[18px] gap-y-[9px] p-0 text-[15px] text-[#27332D] ${
          wide ? "mt-5" : "mt-[18px]"
        }`}
      >
        {copy.features.map((feature) => (
          <li key={feature} className="flex gap-[9px]">
            <CheckIcon className={copy.accentClass} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

const CARD = "min-w-0 rounded-3xl bg-white p-2.5 shadow-card";
const CARD_WIDE = `${CARD} flex flex-[1_1_100%]`;
const CARD_STACKED = `${CARD} flex flex-[1_1_440px] flex-col`;

/** "Riešenia": the five products we deploy and manage; Sophos is placed ahead of Kerio. */
export function Solutions() {
  return (
    <section id="riesenia" aria-labelledby="riesenia-heading" className="bg-surface">
      <div className="container-site section-y">
        <div className="mx-auto max-w-[820px] text-center">
          <h2
            id="riesenia-heading"
            className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em] text-balance"
          >
            Softvér, ktorý nasadzujeme a{"\u00a0"}spravujeme
          </h2>
          <p className="mx-auto mt-[18px] max-w-[640px] text-[clamp(17px,1.4vw,20px)] text-pretty text-text-muted">
            Ako autorizovaný partner dodáme licencie, zabezpečíme nasadenie a{"\u00a0"}postaráme sa
            o{"\u00a0"}priebežnú podporu.
          </p>
        </div>

        <div className="mt-[clamp(36px,4.5vw,56px)] flex flex-wrap gap-6">
          <article className={`${CARD_WIDE} flex-wrap`}>
            <SolutionText copy={MICROSOFT} layout="wide" />
            <Microsoft365Mock />
          </article>

          <article className={`${CARD_WIDE} flex-wrap-reverse`}>
            <SophosMock />
            <SolutionText copy={SOPHOS} layout="wide" />
          </article>

          <article className={CARD_STACKED}>
            <EsetMock />
            <SolutionText copy={ESET} layout="stacked" />
          </article>

          <article className={CARD_STACKED}>
            <AcronisMock />
            <SolutionText copy={ACRONIS} layout="stacked" />
          </article>

          <article className={`${CARD_WIDE} flex-wrap`}>
            <SolutionText copy={KERIO} layout="wide" />
            <KerioMock />
          </article>
        </div>
      </div>
    </section>
  );
}
