import type { ReactNode } from "react";
import { ServerDcIllustration } from "@/components/site/illustrations/server-dc";
import { ServerOnpremIllustration } from "@/components/site/illustrations/server-onprem";
import {
  ServerDcTabIcon,
  ServerOnpremTabIcon,
  ServerVpsTabIcon,
} from "@/components/site/illustrations/server-tab-icons";
import { ServerPanel } from "@/components/site/server-panel";
import { ServerTabs } from "@/components/site/server-tabs";
import { VpsPanel } from "@/components/site/vps/vps-panel";
import type { VpsPlan } from "@/components/site/vps/vps-price-table";

interface ServerVariant {
  id: "onprem" | "dc" | "vps";
  /** Tab title. */
  title: string;
  /** Second line of the tab button (hidden up to 900px). */
  tabNote: string;
  icon: ReactNode;
  /** Dark detail panel shown while the tab is selected. */
  panel: ReactNode;
}

const VPS_PLANS: readonly VpsPlan[] = [
  {
    name: "Jednoosobové účtovníctvo",
    price: "40\u00a0€",
    users: "1",
    usersUnit: "používateľ",
    cores: 6,
    ram: "8\u00a0GB",
    disk: "150\u00a0GB SSD",
  },
  {
    name: "Malá účtovná kancelária",
    price: "80\u00a0€",
    users: "2",
    usersUnit: "používatelia",
    cores: 8,
    ram: "16\u00a0GB",
    disk: "300\u00a0GB SSD",
  },
  {
    name: "Väčšia účtovná kancelária",
    price: "150\u00a0€",
    users: "do\u00a05",
    usersUnit: "používateľov súčasne",
    cores: 16,
    ram: "32\u00a0GB",
    disk: "600\u00a0GB SSD",
    note: "Jeden server alebo dva, výkon rozdelíme podľa potreby.",
  },
];

const VARIANTS: readonly ServerVariant[] = [
  {
    id: "vps",
    title: "Virtuálne servery (VPS)",
    tabNote: "Od 40\u00a0€ mesačne bez DPH",
    icon: <ServerVpsTabIcon />,
    panel: (
      <VpsPanel
        eyebrow="Virtuálny server so správou"
        title="Virtuálne servery (VPS)"
        description={
          "Firemný server bez investície do vlastného hardvéru. Pripravíme ho, spravujeme a\u00a0zálohujeme. Vy sa pripájate odkiaľkoľvek a\u00a0platíte mesačne."
        }
        tableTitle="Koľko stojí virtuálny server"
        columns={{
          server: "Server",
          users: "Používatelia",
          cores: "Jadrá",
          ram: "RAM",
          disk: "Disk",
          price: "Mesačne bez DPH",
        }}
        units={{ cores: "jadier", ram: "RAM", perMonth: "mesačne bez DPH" }}
        plans={VPS_PLANS}
        custom={{
          title: "Potrebujete viac?",
          text: "Viac miesta, vyšší výkon, viac používateľov alebo Active Directory? Pripravíme vám server na mieru.",
          linkLabel: "Napíšte nám",
          href: "#kontakt",
        }}
        includedLabel={"V\u00a0cene každého servera"}
        included={[
          "Licencia Windows Server",
          "Licencie na vzdialenú plochu",
          "Presun dát zo starého servera",
          "Denné zálohy a\u00a0snapshoty",
          "Monitoring 24/7 a\u00a0aktualizácie",
          "Vlastná sieť a\u00a0VPN pre zamestnancov",
        ]}
        ctaLabel={"Mám záujem o\u00a0virtuálny server"}
        helpLabel="Neviem si vybrať, poraďte mi"
      />
    ),
  },
  {
    id: "onprem",
    title: "Fyzický server u\u00a0vás",
    tabNote: "Dell PowerEdge vo vašej firme",
    icon: <ServerOnpremTabIcon />,
    panel: (
      <ServerPanel
        eyebrow="Server vo vašej firme"
        title={"Fyzický server u\u00a0vás"}
        description={
          "Dell PowerEdge priamo vo vašich priestoroch. Plná kontrola nad dátami a\u00a0minimálna latencia, ideálne pre firmy s\u00a0internými aplikáciami."
        }
        features={[
          "Servery Dell PowerEdge",
          "Inštalácia a\u00a0správa na mieste",
          "Zálohovanie cez Acronis",
          "Monitoring 24/7",
        ]}
        illustration={<ServerOnpremIllustration />}
        ctaLabel={"Mám záujem o\u00a0cenovú ponuku"}
      />
    ),
  },
  {
    id: "dc",
    title: "Hosting v\u00a0dátovom centre",
    tabNote: "Dedikovaný server bez starostí",
    icon: <ServerDcTabIcon />,
    panel: (
      <ServerPanel
        eyebrow={"Dedikovaný server v\u00a0dátovom centre"}
        title={"Hosting v\u00a0dátovom centre"}
        description={
          "Dedikovaný server v\u00a0profesionálnom dátovom centre. Redundantné napájanie, klimatizácia a\u00a0konektivita bez starostí o\u00a0fyzickú infraštruktúru."
        }
        features={[
          "Redundantné napájanie",
          "Garantovaná konektivita",
          "Fyzická bezpečnosť dátového centra",
          "Vzdialená správa",
        ]}
        illustration={<ServerDcIllustration />}
        ctaLabel={"Mám záujem o\u00a0cenovú ponuku"}
      />
    ),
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
            Virtuálny server s&nbsp;licenciou Windows a&nbsp;správou od 40&nbsp;€ mesačne bez DPH.
            Fyzický server u&nbsp;vás alebo v&nbsp;dátovom centre naceníme na mieru.
          </p>
        </div>
        <ServerTabs
          tabs={VARIANTS.map((variant) => ({
            id: variant.id,
            title: variant.title,
            tabNote: variant.tabNote,
            icon: variant.icon,
            panel: variant.panel,
          }))}
        />
      </div>
    </section>
  );
}
