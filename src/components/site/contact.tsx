import { ContactMap } from "./illustrations/contact-map";
import { ButtonLink, CONTACT, ExternalArrowIcon, HOVER_UNDERLINE, NewTabHint } from "./ui";

const NBSP = "\u00a0";
/** Phone number that never breaks across lines. */
const PHONE_NOWRAP = CONTACT.phoneDisplay.replaceAll(" ", NBSP);

const SUPPORT_STEPS: readonly string[] = [
  `Zavolajte nám na ${PHONE_NOWRAP}`,
  "Technik vám nadiktuje kód relácie",
  "Kód zadáte na stránke podpory",
];

const ESHOP_CATEGORIES: readonly string[] = [
  "Počítače",
  "Notebooky",
  "Sieťové prvky",
  "Príslušenstvo",
  "Licencie",
];

/** Brighter focus ring for links on the dark card. */
const DARK_FOCUS = "focus-visible:outline-brand-bright";
/** 44px tap target on small screens; the negative margins keep the design's spacing. */
const PHONE_TAP = "max-[900px]:mt-0 max-[900px]:-mb-1 max-[900px]:inline-flex max-[900px]:min-h-11 max-[900px]:items-center";
const EMAIL_TAP = "max-[900px]:-mt-[3px] max-[900px]:-mb-[7px] max-[900px]:inline-flex max-[900px]:min-h-11 max-[900px]:items-center";

function ContactCard() {
  return (
    <div className="flex min-w-0 flex-[5_1_340px] flex-col rounded-3xl bg-[linear-gradient(160deg,#1B3528_0,#10201A_58%,#0C1813_100%)] p-[clamp(26px,3.5vw,44px)] text-white shadow-raised">
      <p className="text-[15px] text-on-dark">Telefón prevádzky</p>
      <a
        href={CONTACT.phoneHref}
        className={`mt-1 whitespace-nowrap font-display text-[clamp(30px,3.2vw,44px)] font-semibold leading-[1.2] tracking-[-0.02em] text-white max-[360px]:text-[26px] ${PHONE_TAP} ${HOVER_UNDERLINE} ${DARK_FOCUS}`}
      >
        {CONTACT.phoneDisplay}
      </a>
      <p className="mt-[26px] text-[15px] text-on-dark">E-mail</p>
      <a
        href={CONTACT.emailHref}
        className={`mt-1 font-display text-[clamp(24px,2.3vw,30px)] font-semibold leading-tight tracking-[-0.015em] text-white [overflow-wrap:anywhere] ${EMAIL_TAP} ${HOVER_UNDERLINE} ${DARK_FOCUS}`}
      >
        {CONTACT.email}
      </a>
      <div className="mt-auto flex flex-wrap gap-3 pt-9">
        <ButtonLink href={CONTACT.emailHref} variant="light" className={`gap-[9px] ${DARK_FOCUS}`}>
          <svg
            aria-hidden="true"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-none"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M4 7.5l8 6 8-6" />
          </svg>
          Napíšte nám
        </ButtonLink>
        <a
          href={CONTACT.phoneHref}
          className={`inline-flex min-h-12 items-center rounded-lg border border-white/45 px-[22px] text-[15px] font-semibold text-white ${HOVER_UNDERLINE} ${DARK_FOCUS}`}
        >
          Zavolať
        </a>
      </div>
    </div>
  );
}

function AddressCard() {
  return (
    <div className="flex min-w-0 flex-[7_1_340px] flex-wrap rounded-3xl border border-line bg-white p-2.5 shadow-card">
      <div className="flex min-w-0 flex-[1_1_250px] flex-col items-start p-[clamp(18px,2.5vw,30px)]">
        <p className="text-[15px] text-text-soft">Adresa prevádzky</p>
        <h3 className="mt-1.5 text-[24px] leading-[1.2] tracking-[-0.015em]">Predajňa AR COMP</h3>
        <p className="mt-2 text-[#34413B]">
          {CONTACT.shopStreet}
          <br />
          {CONTACT.shopPostalCode} {CONTACT.shopCity}
          <br />
          Otvorené {CONTACT.shopHours}
        </p>
        <a
          href={CONTACT.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-brand underline decoration-1 underline-offset-[5px] hover:text-brand-hover hover:decoration-2"
        >
          Otvoriť v&nbsp;Mapách
          <ExternalArrowIcon />
          <NewTabHint />
        </a>
        <p className="mt-auto w-full border-t border-line pt-[18px] text-[15px] text-text-soft">
          Firemné údaje
        </p>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-[#34413B]">
          <strong className="font-semibold text-ink">A&nbsp;&amp;&nbsp;R s.r.o.</strong>
          <br />
          {CONTACT.companyAddress}
          <br />
          IČO: {CONTACT.ico}
        </p>
      </div>
      <div className="flex min-h-[230px] min-w-0 flex-[1.3_1_260px] overflow-hidden rounded-2xl bg-[#EEF1EF]">
        <ContactMap className="block h-full w-full font-sans" />
      </div>
    </div>
  );
}

function RemoteSupportPanel() {
  return (
    <div className="flex min-w-0 flex-[7_1_420px] flex-col items-start rounded-3xl bg-[#E6F4EB] p-[clamp(24px,2.6vw,36px)]">
      <h3 className="text-[24px] tracking-[-0.015em]">Vzdialená podpora</h3>
      <p className="mt-2 max-w-[580px] text-balance text-[#34413B]">
        Cez ISL Light sa technik pripojí k&nbsp;vášmu počítaču a&nbsp;problém vyrieši na diaľku.
      </p>
      <ol className="mb-[26px] mt-[22px] grid w-full list-none grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-x-5 gap-y-3 p-0 text-[15px] leading-[1.45] text-[#27332D]">
        {SUPPORT_STEPS.map((step, index) => (
          <li key={step} className="flex gap-3">
            <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-white font-display font-semibold text-brand">
              {index + 1}
            </span>
            <span className="pt-1">{step}</span>
          </li>
        ))}
      </ol>
      <ButtonLink href={CONTACT.supportHref} className="mt-auto">
        Otvoriť podporu
      </ButtonLink>
    </div>
  );
}

function EshopPanel() {
  return (
    <div className="flex min-w-0 flex-[5_1_320px] flex-col items-start rounded-3xl bg-surface p-[clamp(24px,2.6vw,36px)]">
      <h3 className="text-[24px] tracking-[-0.015em]">E-shop</h3>
      <p className="mt-2 text-[#34413B]">
        Techniku aj softvérové licencie si môžete objednať online.
      </p>
      <div className="mb-[26px] mt-[18px] flex flex-wrap gap-2 text-[15px] text-[#34413B]">
        {ESHOP_CATEGORIES.map((category) => (
          <span
            key={category}
            className="rounded-full bg-white px-3.5 py-1.5 shadow-[inset_0_0_0_1px_#DDE3DF]"
          >
            {category}
          </span>
        ))}
      </div>
      <ButtonLink href={CONTACT.eshopHref} variant="secondary" external className="mt-auto">
        Prejsť do e-shopu
        <ExternalArrowIcon />
      </ButtonLink>
    </div>
  );
}

/** "Kontakt": phone and e-mail, shop address with map, remote support and e-shop. */
export function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-nadpis" className="bg-white">
      <div className="container-site pb-[clamp(64px,8vw,116px)]">
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            id="kontakt-nadpis"
            className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] tracking-[-0.024em]"
          >
            Spojte sa s&nbsp;nami
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-[clamp(17px,1.4vw,20px)] text-pretty text-text-muted">
            Zavolajte, napíšte alebo sa zastavte v&nbsp;predajni. Povieme vám, ako by sme sa
            o&nbsp;vaše IT postarali.
          </p>
        </div>

        <div className="mt-[clamp(36px,4.5vw,56px)] flex flex-wrap gap-6">
          <ContactCard />
          <AddressCard />
        </div>

        <div className="mt-6 flex flex-wrap gap-6">
          <RemoteSupportPanel />
          <EshopPanel />
        </div>
      </div>
    </section>
  );
}
