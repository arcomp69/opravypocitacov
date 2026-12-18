import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink, HeadsetIcon, HOVER_UNDERLINE } from "@/components/site/ui";
import { ConnectBox } from "./connect-box";

const description = "Pripojte sa k technikovi AR COMP pre vzdialenú podporu.";

export const metadata: Metadata = {
  title: "Vzdialená podpora",
  description,
  robots: { index: false, follow: false },
  // openGraph is not merged with the layout's, so every field is repeated here.
  openGraph: {
    title: "Vzdialená podpora | AR COMP",
    description,
    url: "/podpora",
    // The root opengraph-image file is not inherited once openGraph is overridden.
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AR COMP" }],
    siteName: "AR COMP",
    locale: "sk_SK",
    type: "website",
  },
};

const ISL_CLIENT_DOWNLOAD_URL =
  "https://www.islonline.net/start/ISLLightClient?branch=any&stable_since=2014-01-01";

export default function SupportPage() {
  return (
    <>
      <SiteHeader anchorBase="/" showNotice={false} current="/podpora" />
      <main
        id="obsah"
        tabIndex={-1}
        className="flex flex-1 outline-none items-center justify-center bg-surface px-[clamp(20px,5vw,72px)] py-[clamp(48px,8vw,116px)]"
      >
        <div className="w-full max-w-[520px] rounded-3xl bg-white p-[clamp(24px,5vw,44px)] text-center shadow-card">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-mint text-brand">
            <HeadsetIcon size={32} />
          </div>

          <h1 className="text-[clamp(28px,4vw,36px)] leading-[1.15] tracking-[-0.01em] text-ink">
            Vzdialená podpora
          </h1>
          <p className="mt-3 text-text">
            Zadajte kód relácie, ktorý vám nadiktoval technik AR&nbsp;COMP, a&nbsp;kliknite na
            pripojenie.
          </p>

          <ConnectBox />

          <div className="mt-8 flex items-center gap-3">
            <div aria-hidden="true" className="h-px flex-1 bg-line" />
            <span className="text-[15px] text-text-soft">alebo</span>
            <div aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>

          <ButtonLink
            href={ISL_CLIENT_DOWNLOAD_URL}
            external
            variant="secondary"
            size="xl"
            className="mt-6 w-full py-2.5 max-[600px]:text-left"
          >
            <svg
              aria-hidden="true"
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-none"
            >
              <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14" />
            </svg>
            Stiahnuť ISL Light Client manuálne
          </ButtonLink>

          <Link
            href="/"
            className={`mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand hover:text-brand-hover ${HOVER_UNDERLINE}`}
          >
            <svg
              aria-hidden="true"
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="flex-none"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            Späť na hlavnú stránku
          </Link>
        </div>
      </main>
      <SiteFooter anchorBase="/" />
    </>
  );
}
