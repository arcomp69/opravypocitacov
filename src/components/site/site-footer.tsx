import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTACT, HOVER_UNDERLINE, NewTabHint } from "./ui";

export interface SiteFooterProps {
  /**
   * Prefix for the section anchors. Leave empty on the homepage ("#sluzby");
   * pass "/" on other routes so the links lead back to the homepage ("/#sluzby").
   */
  anchorBase?: "" | "/";
}

interface FooterLink {
  label: string;
  /** Section anchor ("#sluzby"), internal route ("/podpora") or full URL. */
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: readonly FooterLink[];
}

const COLUMNS: readonly FooterColumn[] = [
  {
    title: "Služby",
    links: [
      { label: "IT outsourcing", href: "#sluzby" },
      { label: "Správa pracovných staníc", href: "#sluzby" },
      { label: "Sieťová infraštruktúra", href: "#sluzby" },
      { label: "VPN a\u00a0vzdialený prístup", href: "#sluzby" },
      { label: "Kamerové systémy", href: "#sluzby" },
    ],
  },
  {
    title: "Softvér a\u00a0bezpečnosť",
    links: [
      { label: "Microsoft 365", href: "#riesenia" },
      { label: "Sophos", href: "#riesenia" },
      { label: "ESET", href: "#riesenia" },
      { label: "Acronis Cyber Protect Cloud", href: "#riesenia" },
      { label: "Kerio Control", href: "#riesenia" },
      { label: "E-mailové riešenia", href: "#sluzby" },
    ],
  },
  {
    title: "Servery a\u00a0tlač",
    links: [
      { label: "Fyzický server u\u00a0vás", href: "#servery" },
      { label: "Hosting v\u00a0dátovom centre", href: "#servery" },
      { label: "Virtuálne servery (VPS)", href: "#servery" },
      { label: "Prenájom tlačiarní", href: "#tlaciarne" },
      { label: "Servis a\u00a0spotrebný materiál", href: "#tlaciarne" },
    ],
  },
  {
    title: "AR COMP",
    links: [
      { label: "O\u00a0nás", href: "#o-nas" },
      { label: "Kontakt", href: "#kontakt" },
      { label: "Vzdialená podpora", href: CONTACT.supportHref },
      { label: "E-shop", href: CONTACT.eshopHref, external: true },
    ],
  },
];

const linkClass = cn(
  "block py-[11px] text-on-dark no-underline hover:text-on-dark focus-visible:outline-brand-bright",
  HOVER_UNDERLINE,
);

const pillClass = cn(
  "inline-flex min-h-12 items-center gap-[9px] rounded-lg border border-white/40 px-5 font-semibold text-white no-underline hover:text-white focus-visible:outline-brand-bright",
  HOVER_UNDERLINE,
);

const titleClass = "mb-1.5 font-semibold text-white";

interface FooterNavLinkProps {
  link: FooterLink;
  anchorBase: "" | "/";
}

function FooterNavLink({ link, anchorBase }: FooterNavLinkProps) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {link.label}
        <NewTabHint />
      </a>
    );
  }
  if (link.href.startsWith("#") && anchorBase === "") {
    return (
      <a href={link.href} className={linkClass}>
        {link.label}
      </a>
    );
  }
  return (
    <Link
      href={link.href.startsWith("#") ? `${anchorBase}${link.href}` : link.href}
      className={linkClass}
    >
      {link.label}
    </Link>
  );
}

/** Dark site footer with the light logo, contact pills and link columns. */
export function SiteFooter({ anchorBase = "" }: SiteFooterProps) {
  return (
    <footer className="bg-ink text-[15px] text-on-dark">
      <div className="container-site pt-[clamp(36px,4.5vw,56px)] pb-7">
        <div className="mb-[clamp(28px,3vw,40px)] flex flex-wrap items-center justify-between gap-x-10 gap-y-[22px] border-b border-white/[0.14] pb-[clamp(28px,3vw,36px)]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3.5">
            <Image
              src="/logo-light.png"
              alt="AR COMP"
              width={778}
              height={263}
              sizes="125px"
              className="block aspect-[778/263] h-[42px] w-auto"
            />
            <p className="max-w-[330px] text-[17px] leading-[1.45] text-[#D3DDD7]">
              IT služby pre firmy v&nbsp;Trenčíne, Nitre a&nbsp;okolí od roku 2006.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.phoneHref} className={pillClass}>
              {CONTACT.phoneDisplay}
            </a>
            <a href={CONTACT.emailHref} className={pillClass}>
              {CONTACT.email}
            </a>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-x-8 gap-y-7">
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className={titleClass}>{column.title}</p>
              {column.links.map((link) => (
                <FooterNavLink key={link.label} link={link} anchorBase={anchorBase} />
              ))}
            </nav>
          ))}
          <div>
            <p className={titleClass}>Predajňa</p>
            <p className="mt-[11px] leading-[1.6]">
              {CONTACT.shopStreet}
              <br />
              {CONTACT.shopPostalCode} {CONTACT.shopCity}
              <br />
              {CONTACT.shopHours}
            </p>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Otvoriť v&nbsp;Mapách
              <NewTabHint />
            </a>
          </div>
        </div>
        <p className="mt-[clamp(28px,3vw,40px)] border-t border-white/[0.14] pt-[22px] text-[#9FB0A7]">
          © {new Date().getFullYear()} A&nbsp;&amp;&nbsp;R s.r.o., {CONTACT.companyAddress}, IČO: {CONTACT.ico}. Všetky práva
          vyhradené.
        </p>
      </div>
    </footer>
  );
}
