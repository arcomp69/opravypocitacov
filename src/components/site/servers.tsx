import type { ReactNode } from "react";
import { ServerDcIllustration } from "@/components/site/illustrations/server-dc";
import { ServerOnpremIllustration } from "@/components/site/illustrations/server-onprem";
import {
  ServerDcTabIcon,
  ServerOnpremTabIcon,
  ServerVpsTabIcon,
} from "@/components/site/illustrations/server-tab-icons";
import { ServerVpsIllustration } from "@/components/site/illustrations/server-vps";
import { ServerPanel } from "@/components/site/server-panel";
import { ServerTabs } from "@/components/site/server-tabs";

interface ServerVariant {
  id: "onprem" | "dc" | "vps";
  /** Tab title, also the heading of the detail panel. */
  title: string;
  /** Second line of the tab button (hidden up to 900px). */
  tabNote: string;
  /** Small green line above the panel heading. */
  eyebrow: string;
  description: string;
  features: readonly string[];
  icon: ReactNode;
  illustration: ReactNode;
}

const VARIANTS: readonly ServerVariant[] = [
  {
    id: "onprem",
    title: "Fyzický server u\u00a0vás",
    tabNote: "Dell PowerEdge vo vašej firme",
    eyebrow: "Server vo vašej firme",
    description:
      "Dell PowerEdge priamo vo vašich priestoroch. Plná kontrola nad dátami a\u00a0minimálna latencia, ideálne pre firmy s\u00a0internými aplikáciami.",
    features: [
      "Servery Dell PowerEdge",
      "Inštalácia a\u00a0správa na mieste",
      "Zálohovanie cez Acronis",
      "Monitoring 24/7",
    ],
    icon: <ServerOnpremTabIcon />,
    illustration: <ServerOnpremIllustration />,
  },
  {
    id: "dc",
    title: "Hosting v\u00a0dátovom centre",
    tabNote: "Dedikovaný server bez starostí",
    eyebrow: "Dedikovaný server v\u00a0dátovom centre",
    description:
      "Dedikovaný server v\u00a0profesionálnom dátovom centre. Redundantné napájanie, klimatizácia a\u00a0konektivita bez starostí o\u00a0fyzickú infraštruktúru.",
    features: [
      "Redundantné napájanie",
      "Garantovaná konektivita",
      "Fyzická bezpečnosť dátového centra",
      "Vzdialená správa",
    ],
    icon: <ServerDcTabIcon />,
    illustration: <ServerDcIllustration />,
  },
  {
    id: "vps",
    title: "Virtuálne servery (VPS)",
    tabNote: "Zdroje podľa aktuálnej potreby",
    eyebrow: "Virtualizované prostredie",
    description:
      "Flexibilné virtualizované prostredie. Zdroje rýchlo prispôsobíme aktuálnym potrebám a\u00a0platíte len za to, čo využívate.",
    features: [
      "Flexibilné škálovanie",
      "Rýchle nasadenie",
      "Snapshoty a\u00a0zálohy",
      "Nižšie náklady na štart",
    ],
    icon: <ServerVpsTabIcon />,
    illustration: <ServerVpsIllustration />,
  },
];

/** "Prenájom a správa serverov": heading plus the interactive variant picker. */
export function Servers() {
  return (
    <section id="servery" aria-labelledby="servery-heading" className="bg-white">
      <div className="container-site section-y">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-4">
          <h2
            id="servery-heading"
            className="flex-[0_1_auto] text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em]"
          >
            Prenájom a&nbsp;správa serverov
          </h2>
          <p className="max-w-[500px] flex-[1_1_320px] text-[clamp(17px,1.4vw,20px)] text-text-muted">
            Tri spôsoby, ako získať výkonný server pre firmu. Každý variant zahŕňa správu,
            monitoring a&nbsp;zálohovanie.
          </p>
        </div>
        <ServerTabs
          tabs={VARIANTS.map((variant) => ({
            id: variant.id,
            title: variant.title,
            tabNote: variant.tabNote,
            icon: variant.icon,
            panel: (
              <ServerPanel
                eyebrow={variant.eyebrow}
                title={variant.title}
                description={variant.description}
                features={variant.features}
                illustration={variant.illustration}
              />
            ),
          }))}
        />
      </div>
    </section>
  );
}
