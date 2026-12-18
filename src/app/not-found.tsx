import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Stránka sa nenašla",
};

/** 404 page for every unknown address, with the way back to the main sections. */
export default function NotFound() {
  return (
    <>
      <SiteHeader anchorBase="/" showNotice={false} />
      <main
        id="obsah"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center bg-surface px-[clamp(20px,5vw,72px)] py-[clamp(48px,8vw,116px)] outline-none"
      >
        <div className="w-full max-w-[560px] rounded-3xl bg-white p-[clamp(24px,5vw,44px)] text-center shadow-card">
          <p className="font-display text-[15px] font-semibold text-brand">Chyba 404</p>
          <h1 className="mt-2 text-[clamp(28px,4vw,36px)] leading-[1.15] tracking-[-0.01em] text-ink">
            Stránka sa nenašla
          </h1>
          <p className="mt-3 text-text">
            Odkaz je neplatný alebo sme stránku presunuli. Pokračujte na úvod alebo nám napíšte.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" className="max-[600px]:flex-[1_1_100%]">
              Prejsť na úvod
            </ButtonLink>
            <ButtonLink href="/#sluzby" variant="secondary" className="max-[600px]:flex-[1_1_100%]">
              Služby
            </ButtonLink>
            <ButtonLink href="/#kontakt" variant="secondary" className="max-[600px]:flex-[1_1_100%]">
              Kontakt
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter anchorBase="/" />
    </>
  );
}
