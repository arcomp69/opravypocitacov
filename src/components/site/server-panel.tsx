import type { ReactNode } from "react";
import { ButtonLink } from "@/components/site/ui";

export interface ServerPanelProps {
  /** Small green line above the heading. */
  eyebrow: string;
  title: string;
  description: string;
  features: readonly string[];
  illustration: ReactNode;
  /** Label of the main button. */
  ctaLabel: string;
}

/** White check mark on a green disc, used in the dark detail panel. */
function DiscCheckIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" className="flex-none">
      <circle cx="12" cy="12" r="12" fill="#19A857" />
      <path
        d="M7.5 12.5l3 3 6-6.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Dark detail panel of one server variant. */
export function ServerPanel({
  eyebrow,
  title,
  description,
  features,
  illustration,
  ctaLabel,
}: ServerPanelProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 rounded-3xl bg-[linear-gradient(150deg,#1B3528_0,#10201A_55%,#0C1813_100%)] p-[clamp(22px,4vw,56px)] text-white shadow-[0_2px_4px_rgba(16,28,23,0.06),0_22px_54px_rgba(16,28,23,0.18)]">
      <div className="min-w-0 flex-[1.15_1_400px]">
        <p className="text-[15px] font-semibold text-[#7FDCA6]">{eyebrow}</p>
        <h3 className="mt-2 text-[clamp(28px,2.8vw,44px)] leading-[1.1] tracking-[-0.022em]">
          {title}
        </h3>
        <p className="mt-4 max-w-[540px] text-[clamp(17px,1.4vw,20px)] leading-normal text-[#D3DDD7]">
          {description}
        </p>
        <ul className="mt-6 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-7 gap-y-0 p-0 text-[17px] font-medium">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-3 border-t border-white/[0.14] py-[13px]"
            >
              <DiscCheckIcon />
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-[22px] gap-y-2">
          <ButtonLink
            href="#kontakt"
            variant="light"
            size="lg"
            className="focus-visible:outline-brand-bright"
          >
            {ctaLabel}
          </ButtonLink>
          <a
            href="#kontakt"
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-white underline decoration-1 underline-offset-[5px] hover:text-white hover:decoration-2 focus-visible:outline-brand-bright"
          >
            Neviem si vybrať, poraďte mi
          </a>
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_340px] rounded-2xl bg-white/5 p-[clamp(14px,2.2vw,28px)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]">
        {illustration}
      </div>
    </div>
  );
}
