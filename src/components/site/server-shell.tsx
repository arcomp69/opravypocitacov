import "./server-shell.css";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/site/ui";

export interface ServerShellProps {
  /** Extra class of the variant, e.g. a hook for its own stylesheet. */
  className?: string;
  children: ReactNode;
}

/** Dark rounded panel of one server variant. */
export function ServerShell({ className, children }: ServerShellProps) {
  return (
    <div
      className={`sp-panel${className ? ` ${className}` : ""} mt-4 flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 rounded-3xl bg-[linear-gradient(150deg,#1B3528_0,#10201A_55%,#0C1813_100%)] p-[clamp(22px,4vw,56px)] text-white shadow-[0_2px_4px_rgba(16,28,23,0.06),0_22px_54px_rgba(16,28,23,0.18)]`}
    >
      {children}
    </div>
  );
}

export interface ServerIntroProps {
  /** Small green line above the heading. */
  eyebrow: string;
  title: string;
  description: string;
}

/** Top band of a panel: eyebrow and heading on the left, lead text on the right. */
export function ServerIntro({ eyebrow, title, description }: ServerIntroProps) {
  return (
    <div className="sp-intro">
      <div className="sp-intro-h">
        <p className="text-[15px] font-semibold text-[#7FDCA6]">{eyebrow}</p>
        <h3 className="mt-2 text-[clamp(28px,2.8vw,44px)] leading-[1.1] tracking-[-0.022em]">
          {title}
        </h3>
      </div>
      <p className="sp-lead text-[clamp(17px,1.4vw,20px)] leading-normal text-[#D3DDD7]">
        {description}
      </p>
    </div>
  );
}

export interface ServerBezelProps {
  children: ReactNode;
}

/** Translucent frame around a window or a screen inside the dark panel. */
export function ServerBezel({ children }: ServerBezelProps) {
  return <div className="sp-bezel">{children}</div>;
}

export interface ServerCtaProps {
  /** Label of the main button. */
  ctaLabel: string;
  /** Label of the secondary link next to or under the button. */
  helpLabel: string;
}

/** The two links of a panel; both lead to the contact section. */
export function ServerCta({ ctaLabel, helpLabel }: ServerCtaProps) {
  return (
    <div className="sp-cta">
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
        {helpLabel}
      </a>
    </div>
  );
}
