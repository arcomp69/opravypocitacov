import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  CONTACT,
  ExternalArrowIcon,
  HOVER_UNDERLINE,
  NewTabHint,
  PhoneIcon,
} from "./ui";

export interface SiteHeaderProps {
  /**
   * Prefix for the section anchors. Leave empty on the homepage ("#sluzby");
   * pass "/" on other routes so the links lead back to the homepage ("/#sluzby").
   */
  anchorBase?: "" | "/";
  /** Route of the current page ("/podpora"); marks the matching nav item. */
  current?: string;
}

interface NavItem {
  label: string;
  /** Section id on the homepage, or an absolute route. */
  target: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Služby", target: "#sluzby" },
  { label: "Riešenia", target: "#riesenia" },
  { label: "Servery", target: "#servery" },
  { label: "Tlačiarne", target: "#tlaciarne" },
  { label: "O\u00a0nás", target: "#o-nas" },
  { label: "Kontakt", target: "#kontakt" },
  { label: "Podpora", target: CONTACT.supportHref },
];

const navLinkClass =
  "rounded-lg px-3 py-[11px] text-ink no-underline transition-[background-color,color,border-color] hover:bg-nav-hover hover:text-ink aria-[current=page]:bg-nav-hover max-[900px]:focus-visible:-outline-offset-2";

/** The white site header with the main navigation. */
export function SiteHeader({ anchorBase = "", current }: SiteHeaderProps) {
  return (
    <>
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-ink focus:shadow-raised"
      >
        Preskočiť na obsah
      </a>
      <header className="border-b border-line bg-white">
        <div className="container-site flex flex-wrap items-center gap-x-7 gap-y-1 py-2.5 max-[360px]:gap-x-3">
          {/* No prefetch: on the homepage it would download the page a second time. */}
          <Link href="/" prefetch={false} aria-label="AR COMP, úvod" className="flex min-h-11 items-center">
            <Image
              src="/logo.png"
              alt="AR COMP"
              width={778}
              height={263}
              preload
              sizes="107px"
              className="block aspect-[3239/1095] h-9 w-auto"
            />
          </Link>
          <nav
            aria-label="Hlavná navigácia"
            className="flex flex-auto flex-wrap gap-x-0.5 gap-y-0 text-[15px] [scrollbar-width:none] max-[900px]:order-3 max-[900px]:-mx-3 max-[900px]:basis-full max-[900px]:flex-nowrap max-[900px]:overflow-x-auto max-[900px]:whitespace-nowrap"
          >
            {NAV_ITEMS.map((item) =>
              item.target.startsWith("#") && anchorBase === "" ? (
                <a key={item.target} href={item.target} className={navLinkClass}>
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.target}
                  href={item.target.startsWith("#") ? `${anchorBase}${item.target}` : item.target}
                  aria-current={item.target === current ? "page" : undefined}
                  className={navLinkClass}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="ml-auto flex items-center gap-x-5 gap-y-2 max-[360px]:gap-x-2.5">
            <a
              href={CONTACT.phoneHref}
              aria-label={`Zavolať ${CONTACT.phoneDisplay}`}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-[15px] font-semibold text-ink hover:text-ink max-[900px]:rounded-lg max-[900px]:border max-[900px]:border-line-strong",
                HOVER_UNDERLINE,
              )}
            >
              <PhoneIcon className="text-brand" />
              <span className="max-[900px]:hidden">{CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT.eshopHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-white px-4 text-[15px] font-semibold text-ink no-underline transition-[background-color,color,border-color] hover:bg-surface-hover hover:text-ink max-[360px]:px-3"
            >
              E-shop
              <ExternalArrowIcon />
              <NewTabHint />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
