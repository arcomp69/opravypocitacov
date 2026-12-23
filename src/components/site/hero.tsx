import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { HeroDesk } from "./illustrations/hero-desk";
import { HeroPrinter } from "./illustrations/hero-printer";
import { HeroRack } from "./illustrations/hero-rack";
import { ButtonLink } from "./ui";

interface HeroTile {
  href: string;
  title: ReactNode;
  text: ReactNode;
  cta: string;
  illustration: ReactNode;
  /** Background and text colour of the whole tile. */
  tileClassName: string;
  /** Optional background behind the illustration. */
  artClassName?: string;
  textClassName: string;
  /** Colours of the button-like label at the bottom. */
  ctaClassName: string;
}

const TILES: readonly HeroTile[] = [
  {
    href: "#sluzby",
    title: <>Externé IT oddelenie s&nbsp;helpdeskom</>,
    text: <>Správa používateľov, počítačov a&nbsp;siete na servisnú zmluvu.</>,
    cta: "Pozrieť služby",
    illustration: <HeroDesk />,
    tileClassName:
      "bg-[linear-gradient(165deg,#1B3528_0,#10201A_58%,#0C1813_100%)] text-white hover:text-white",
    textClassName: "text-[#D3DDD7]",
    ctaClassName: "bg-white text-ink",
  },
  {
    href: "#servery",
    title: <>Virtuálny server od&nbsp;40&nbsp;€ mesačne</>,
    text: (
      <>
        Vrátane licencie Windows Server, záloh a&nbsp;správy. Alebo server u&nbsp;vás vo firme či
        v&nbsp;dátovom centre.
      </>
    ),
    cta: "Pozrieť cenník",
    illustration: <HeroRack />,
    tileClassName: "bg-white text-ink hover:text-ink",
    artClassName: "bg-[linear-gradient(180deg,#EEF1EF_0,#FFFFFF_100%)]",
    textClassName: "text-text-muted",
    ctaClassName: "bg-brand text-white",
  },
  {
    href: "#tlaciarne",
    title: <>Prenájom tlačiarne od&nbsp;45&nbsp;€ mesačne</>,
    text: <>EPSON a&nbsp;Konica Minolta vrátane servisu a&nbsp;spotrebného materiálu.</>,
    cta: "Chcem ponuku",
    illustration: <HeroPrinter />,
    tileClassName:
      "bg-[linear-gradient(170deg,#D9EFE1_0,#E9F5ED_55%,#F1F7F2_100%)] text-ink hover:text-ink",
    textClassName: "text-[#34413B]",
    ctaClassName: "bg-ink text-white",
  },
];

/** Hero: headline, lead with two CTAs and the three large entry tiles. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[radial-gradient(1100px_520px_at_12%_-5%,#E3F2E8_0,rgba(227,242,232,0)_62%),radial-gradient(900px_560px_at_92%_8%,#F4EEE2_0,rgba(244,238,226,0)_60%),linear-gradient(180deg,#F4F6F5_0,#F4F6F5_72%,#FFFFFF_100%)]"
    >
      <div className="container-site pt-[clamp(36px,6vw,88px)] pb-[clamp(40px,5vw,64px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-[clamp(32px,6vw,96px)] gap-y-5">
          <h1
            id="hero-title"
            className="max-w-[780px] flex-[1.2_1_440px] text-[clamp(min(40px,10.4vw),5.2vw,72px)] leading-[1.04] tracking-[-0.03em]"
          >
            <span className="mb-[clamp(10px,1.2vw,16px)] block font-sans text-[clamp(15px,1.2vw,17px)] font-semibold leading-snug tracking-normal text-brand">
              IT služby pre firmy v&nbsp;Trenčíne a&nbsp;Nitre
            </span>
            Komplexná správa IT&nbsp;infraštruktúry
          </h1>
          <div className="max-w-[540px] flex-[1_1_380px] pb-2">
            <p className="m-0 text-[clamp(17px,1.4vw,20px)] leading-normal text-pretty text-text">
              Hardvér, softvér, bezpečnosť a&nbsp;podpora od jedného partnera. O&nbsp;firemné IT
              v&nbsp;Trenčíne, Nitre a&nbsp;okolí sa staráme od roku&nbsp;2006.
            </p>
            <div className="mt-[26px] flex flex-wrap gap-3">
              <ButtonLink
                href="#kontakt"
                variant="primary"
                size="xl"
                className="max-[600px]:flex-[1_1_100%]"
              >
                Dohodnúť konzultáciu
              </ButtonLink>
              <ButtonLink
                href="#sluzby"
                variant="secondary"
                size="xl"
                className="max-[600px]:flex-[1_1_100%]"
              >
                Preskúmať služby
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(36px,5vw,72px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
          {TILES.map((tile) => (
            <div
              key={tile.href}
              className={cn(
                "relative flex flex-col overflow-hidden rounded-3xl shadow-raised hover:shadow-hover has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-brand",
                tile.tileClassName,
              )}
            >
              <div className={cn("px-[18px] pt-[30px]", tile.artClassName)}>
                {tile.illustration}
              </div>
              {/* The text grows, so the button-like labels of the three tiles sit on one line. */}
              <div className="flex flex-1 flex-col items-start gap-2.5 px-[30px] pt-[26px] pb-8">
                <h2 className="text-[clamp(24px,2.1vw,30px)] leading-[1.18] tracking-[-0.015em]">
                  {/* Only the title is the link; its ::after covers the whole tile. */}
                  <a
                    href={tile.href}
                    className="text-inherit no-underline hover:text-inherit focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                  >
                    {tile.title}
                  </a>
                </h2>
                <p className={cn("m-0 flex-1 text-[17px] leading-normal", tile.textClassName)}>
                  {tile.text}
                </p>
                <span
                  className={cn(
                    "mt-2.5 inline-flex min-h-11 items-center rounded-lg px-[18px] text-[15px] font-semibold",
                    tile.ctaClassName,
                  )}
                >
                  {tile.cta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
