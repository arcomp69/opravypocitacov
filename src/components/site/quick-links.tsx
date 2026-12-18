import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT, NewTabHint } from "./ui";

/** Logo green used for the accent stroke of every quick-link icon. */
const ACCENT = "#0F9748";

interface QuickLink {
  href: string;
  label: ReactNode;
  /** Shapes drawn inside a 32x32 viewBox; the base stroke is the text colour. */
  icon: ReactNode;
  external?: boolean;
}

const LINKS: readonly QuickLink[] = [
  {
    href: "#sluzby",
    label: "Správa počítačov",
    icon: (
      <>
        <rect x="4" y="6" width="24" height="16" rx="3" />
        <path d="M11 27h10M16 22v5" />
        <path d="M11 15l3.5 3.5 6.5-7" stroke={ACCENT} strokeWidth="2.2" />
      </>
    ),
  },
  {
    href: "#servery",
    label: "Servery",
    icon: (
      <>
        <rect x="5" y="5" width="22" height="9" rx="3" />
        <rect x="5" y="18" width="22" height="9" rx="3" />
        <path d="M15 9.5h7M15 22.5h7" />
        <circle cx="10" cy="9.5" r="1.4" fill={ACCENT} stroke={ACCENT} />
        <circle cx="10" cy="22.5" r="1.4" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  {
    href: "#sluzby",
    label: <>Siete a&nbsp;WiFi</>,
    icon: (
      <>
        <path d="M4.5 13a16.5 16.5 0 0 1 23 0M9 17.5a10 10 0 0 1 14 0" />
        <path d="M13 21.8a4.5 4.5 0 0 1 6 0" stroke={ACCENT} strokeWidth="2.2" />
        <circle cx="16" cy="26" r="1.4" fill={ACCENT} stroke={ACCENT} />
      </>
    ),
  },
  {
    href: "#riesenia",
    label: <>Licencie a&nbsp;softvér</>,
    icon: (
      <>
        <rect x="4" y="4" width="10" height="10" rx="2.5" />
        <rect x="4" y="18" width="10" height="10" rx="2.5" />
        <rect x="18" y="18" width="10" height="10" rx="2.5" />
        <rect
          x="17.5"
          y="3.5"
          width="10"
          height="10"
          rx="2.5"
          transform="rotate(12 22.5 8.5)"
          stroke={ACCENT}
          strokeWidth="2.2"
        />
      </>
    ),
  },
  {
    href: "#tlaciarne",
    label: "Tlačiarne",
    icon: (
      <>
        <path d="M9 11V5h14v6" />
        <rect x="4" y="11" width="24" height="11" rx="3" />
        <rect x="9" y="18" width="14" height="9" rx="1.5" fill="#FFFFFF" />
        <path d="M12.5 22.5h7" stroke={ACCENT} strokeWidth="2.2" />
      </>
    ),
  },
  {
    href: CONTACT.supportHref,
    label: "Vzdialená podpora",
    icon: (
      <>
        <path d="M6 18v-3a10 10 0 0 1 20 0v3" />
        <rect x="4" y="17" width="5.5" height="8.5" rx="2.5" />
        <rect x="22.5" y="17" width="5.5" height="8.5" rx="2.5" />
        <path d="M25 25.5c0 2-2.5 3.5-6.5 3.5" stroke={ACCENT} strokeWidth="2.2" />
      </>
    ),
  },
  {
    href: CONTACT.eshopHref,
    label: "E-shop",
    external: true,
    icon: (
      <>
        <path d="M4 5h3.5l3 15h13l3-11H9.2" />
        <circle cx="12.5" cy="25.5" r="1.8" />
        <circle cx="22" cy="25.5" r="1.8" />
        <path d="M14 13.5h8" stroke={ACCENT} strokeWidth="2.2" />
      </>
    ),
  },
];

const PARTNERS: readonly string[] = [
  "Microsoft",
  "Sophos",
  "Acronis",
  "ESET",
  "EPSON",
  "Konica Minolta",
  "Dell Technologies",
];

/**
 * One cell of the quick-links grid. The negative margins overlap the cell
 * borders with the frame so that no double lines appear. At 600px and below
 * the cell turns into a row and the last one spans both columns.
 */
const LINK_CLASSES =
  "-mr-px -mb-px flex flex-col gap-3 border-r border-b border-line px-4 py-[18px] text-[15px] font-semibold text-ink no-underline hover:bg-nav-hover hover:text-ink max-[600px]:flex-row max-[600px]:items-center max-[600px]:px-3.5 max-[600px]:py-[13px] max-[600px]:last:col-span-2";

interface QuickLinkIconProps {
  children: ReactNode;
}

function QuickLinkIcon({ children }: QuickLinkIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={28}
      height={28}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-none"
    >
      {children}
    </svg>
  );
}

/** Icon quick-links row and the partner strip below the hero. */
export function QuickLinks() {
  return (
    <section aria-label="Rýchle odkazy" className="bg-white">
      <div className="container-site pt-[clamp(20px,3vw,40px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] overflow-hidden rounded-2xl border border-line bg-white">
          {LINKS.map((link, index) => {
            const content = (
              <>
                <QuickLinkIcon>{link.icon}</QuickLinkIcon>
                {link.label}
              </>
            );
            if (link.external) {
              return (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASSES}
                >
                  {content}
                  <NewTabHint />
                </a>
              );
            }
            if (link.href.startsWith("/")) {
              return (
                <Link key={index} href={link.href} className={LINK_CLASSES}>
                  {content}
                </Link>
              );
            }
            return (
              <a key={index} href={link.href} className={LINK_CLASSES}>
                {content}
              </a>
            );
          })}
        </div>

        <div className="mt-[clamp(24px,3vw,36px)] flex flex-wrap items-center gap-x-12 gap-y-3.5">
          <span className="flex-none text-[15px] text-text-soft">Partneri a&nbsp;značky</span>
          <div className="flex flex-[1_1_560px] flex-wrap justify-between gap-x-6 gap-y-3.5 font-display text-[20px] font-semibold tracking-[-0.01em] text-text-soft max-[900px]:grid max-[900px]:grid-cols-2 max-[900px]:text-[17px]">
            {PARTNERS.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
