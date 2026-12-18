import { AboutStorefront } from "./illustrations/about-storefront";
import { ButtonLink, CONTACT } from "./ui";

/** "O nás": company text next to the storefront illustration panel. */
export function About() {
  return (
    <section
      id="o-nas"
      aria-labelledby="o-nas-nadpis"
      className="bg-[linear-gradient(180deg,#F4F6F5_0,#FFFFFF_100%)]"
    >
      <div className="container-site pb-[clamp(64px,8vw,116px)]">
        <div className="flex flex-wrap rounded-3xl border border-line bg-white p-2.5 shadow-[0_2px_4px_rgba(16,28,23,.04),0_18px_48px_rgba(16,28,23,.09)]">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col justify-center p-[clamp(20px,4vw,54px)]">
            <h2
              id="o-nas-nadpis"
              className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em]"
            >
              Váš IT partner od roku 2006
            </h2>
            <p className="mt-[18px] text-text-muted">
              AR COMP je značka spoločnosti A&nbsp;&amp;&nbsp;R s.r.o. so sídlom v&nbsp;Trenčíne.
              Staráme sa o&nbsp;IT živnostníkov, kancelárií aj firiem s&nbsp;rozsiahlejšou
              infraštruktúrou v&nbsp;Trenčíne, Nitre a&nbsp;okolí.
            </p>
            <p className="mt-3.5 text-text-muted">
              Náš prístup je jednoduchý: vašu infraštruktúru poznáme osobne a&nbsp;staráme sa
              o&nbsp;ňu, ako keby bola naša.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="#kontakt" className="flex-[0_1_auto] max-[600px]:flex-[1_1_100%]">
                Spojte sa s&nbsp;nami
              </ButtonLink>
              <ButtonLink
                href={CONTACT.mapsHref}
                variant="secondary"
                external
                className="flex-[0_1_auto] max-[600px]:flex-[1_1_100%]"
              >
                Navštíviť predajňu
              </ButtonLink>
            </div>
          </div>

          <div className="relative flex min-w-0 flex-[1_1_360px] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#D5EBDD_0,#EBF0ED_50%,#F3EDDF_100%)]">
            <AboutStorefront className="absolute inset-0 h-full w-full" />
            {/* Keeps the panel's 4:3 proportion (the design's picture slot, without its label). */}
            <div aria-hidden="true" className="relative aspect-[4/3] min-h-[340px] w-full" />
            <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-32px)] items-center gap-3.5 rounded-2xl bg-white py-3 pl-3 pr-5 shadow-[0_2px_4px_rgba(16,28,23,.06),0_14px_34px_rgba(16,28,23,.16)]">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-[#E6F4EB]">
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="flex-none stroke-brand"
                >
                  <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="text-[15px] leading-[1.4] text-[#34413B]">
                <strong className="block font-semibold text-ink">Predajňa AR COMP</strong>
                {CONTACT.shopAddress}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
