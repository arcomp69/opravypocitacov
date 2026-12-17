import { ButtonLink, CONTACT, NewTabHint } from "./ui";
import { ServiceIcon, ServicesVan, type ServiceIconName } from "./illustrations/services-icons";

interface ServiceItem {
  icon: ServiceIconName;
  title: string;
  text: string;
  href: string;
  external?: boolean;
}

interface ServiceCategory {
  title: string;
  subtitle: string;
  /** Tint of the category header tile. */
  tintClass: string;
  items: readonly ServiceItem[];
}

const CATEGORIES: readonly ServiceCategory[] = [
  {
    title: "Každodenná prevádzka",
    subtitle: "Ľudia, počítače a\u00a0nákup techniky",
    tintClass: "bg-[#E6F4EB]",
    items: [
      {
        icon: "headset",
        title: "IT outsourcing",
        text: "Externé IT oddelenie: helpdesk, správa používateľov a\u00a0technická podpora pre zamestnancov na servisnú zmluvu.",
        href: "#kontakt",
      },
      {
        icon: "monitor",
        title: "Správa pracovných staníc",
        text: "Inštalácia, aktualizácie, antivírus a\u00a0údržba firemných počítačov a\u00a0notebookov.",
        href: "#kontakt",
      },
      {
        icon: "cart",
        title: "Predaj IT techniky a\u00a0licencií",
        text: "Počítače, notebooky, servery, sieťové prvky a\u00a0príslušenstvo. Licencie Microsoft 365, ESET a\u00a0Acronis.",
        href: CONTACT.eshopHref,
        external: true,
      },
    ],
  },
  {
    title: "Infraštruktúra",
    subtitle: "Sieť, servery a\u00a0prístup odkiaľkoľvek",
    tintClass: "bg-[#EAF1F6]",
    items: [
      {
        icon: "wifi",
        title: "Sieťová infraštruktúra",
        text: "Návrh, kabeláž a\u00a0správa firemných sietí. WiFi pokrytie, switche, routery a\u00a0firewally.",
        href: "#kontakt",
      },
      {
        icon: "server",
        title: "Správa serverov",
        text: "Inštalácia, konfigurácia a\u00a0údržba. Zálohovanie, virtualizácia a\u00a0disaster recovery.",
        href: "#servery",
      },
      {
        icon: "lock",
        title: "VPN a\u00a0vzdialený prístup",
        text: "Bezpečné pripojenie do firemnej siete odkiaľkoľvek. Konfigurácia VPN, vzdialenej plochy a\u00a0bezpečnostných politík.",
        href: "#kontakt",
      },
    ],
  },
  {
    title: "Bezpečnosť a\u00a0komunikácia",
    subtitle: "Ochrana dát, pošta a\u00a0kamery",
    tintClass: "bg-[#F6F1E6]",
    items: [
      {
        icon: "shield",
        title: "Kybernetická bezpečnosť",
        text: "Ochrana pred hrozbami, nastavenie firewallov, šifrovanie dát a\u00a0pravidelný bezpečnostný audit.",
        href: "#riesenia",
      },
      {
        icon: "mail",
        title: "E-mailové riešenia",
        text: "Webhosting, domény, správa pošty a\u00a0migrácia na Microsoft 365 Exchange Online.",
        href: "#riesenia",
      },
      {
        icon: "camera",
        title: "Kamerové systémy",
        text: "Správa a\u00a0údržba CCTV a\u00a0IP kamier, vzdialený prístup k\u00a0záznamom.",
        href: "#kontakt",
      },
    ],
  },
];

interface ServiceRowProps {
  item: ServiceItem;
}

function ServiceRow({ item }: ServiceRowProps) {
  return (
    <a
      href={item.href}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex gap-4 rounded-2xl px-[18px] py-4 text-ink no-underline transition-[background-color,color,border-color] hover:bg-nav-hover hover:text-ink"
    >
      <ServiceIcon name={item.icon} className="mt-0.5 flex-none" />
      <span>
        <span className="block text-[17px] font-semibold">
          {item.title}
          {item.external ? <NewTabHint /> : null}
        </span>
        <span className="mt-[3px] block text-[15px] leading-[1.5] text-text-muted">{item.text}</span>
      </span>
    </a>
  );
}

/** "Služby": nine services in three tinted category panels plus the on-site banner. */
export function Services() {
  return (
    <section id="sluzby" aria-labelledby="sluzby-heading" className="bg-white">
      <div className="container-site section-y">
        <h2
          id="sluzby-heading"
          className="max-w-[760px] text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em] text-balance"
        >
          Jeden kontaktný bod pre celé vaše{"\u00a0"}IT
        </h2>
        <p className="mt-4 max-w-[560px] text-[clamp(17px,1.4vw,20px)] text-text-muted">
          Deväť oblastí služieb od jedného dodávateľa. Nemusíte riešiť viacero firiem, stačí zavolať nám.
        </p>

        <div className="mt-[clamp(36px,4.5vw,56px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_1px_2px_rgba(16,28,23,.04),0_14px_40px_rgba(16,28,23,.07)]">
          {CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="-mr-px -mb-px border-r border-b border-line px-2.5 pt-2.5 pb-3.5"
            >
              <div className={`mb-1.5 rounded-2xl px-5 pt-5 pb-[18px] ${category.tintClass}`}>
                <h3 className="text-[20px] leading-[1.55] tracking-[-0.01em]">{category.title}</h3>
                <p className="mt-0.5 text-[15px] text-[#34413B]">{category.subtitle}</p>
              </div>
              {category.items.map((item) => (
                <ServiceRow key={item.title} item={item} />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-[clamp(20px,3vw,36px)] gap-y-[18px] rounded-3xl bg-[#E6F4EB] px-[clamp(22px,3vw,40px)] py-[22px]">
          <ServicesVan className="flex-none" />
          <p className="m-0 flex-[1_1_380px] font-display text-[clamp(20px,1.8vw,24px)] leading-[1.3] font-semibold tracking-[-0.012em] text-balance">
            Netrápte sa prenášaním zariadení. Ak je to možné, zásah vykonáme priamo u{"\u00a0"}vás.
          </p>
          <ButtonLink href="#kontakt" variant="primary" size="lg">
            Dohodnúť servisnú zmluvu
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
