import "./physical-panel.css";
import type { ReactNode } from "react";
import {
  ServerBezel,
  ServerCta,
  ServerIntro,
  ServerShell,
} from "@/components/site/server-shell";

export interface PhysicalFeature {
  label: string;
  /** Small decorative picture in front of the label. */
  icon: ReactNode;
}

export interface PhysicalPanelProps {
  /** Unique on the page; used for the ids inside the panel. */
  id: string;
  /** Small green line above the heading. */
  eyebrow: string;
  title: string;
  description: string;
  /** Heading of the light window with the feature list. */
  featuresTitle: string;
  features: readonly PhysicalFeature[];
  /** Decorative screen next to the list; build it with ScreenFrame. */
  screen: ReactNode;
  /** Label of the main button. */
  ctaLabel: string;
  /** Label of the secondary link next to the button. */
  helpLabel: string;
}

function ListIcon() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
      <rect width="34" height="34" rx="9" fill="#DDF0E3" />
      <rect
        x="8.5"
        y="7"
        width="17"
        height="20"
        rx="2.5"
        fill="#fff"
        stroke="#101C17"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 12.5h.01M12.5 17h.01M12.5 21.5h.01"
        stroke="#0F9748"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M16.5 12.5h5M16.5 17h5M16.5 21.5h3"
        stroke="#101C17"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Dark detail panel of a physical-server variant (on the customer's premises or
 * in a data centre): feature window, decorative screen and the two links.
 */
export function PhysicalPanel({
  id,
  eyebrow,
  title,
  description,
  featuresTitle,
  features,
  screen,
  ctaLabel,
  helpLabel,
}: PhysicalPanelProps) {
  const titleId = `${id}-features`;
  return (
    <ServerShell>
      <div className="fy-root">
        <ServerIntro eyebrow={eyebrow} title={title} description={description} />

        <div className="fy-lay">
          <div className="fy-main">
            <ServerBezel>
              <div className="fy-win">
                <div className="fy-bar">
                  <ListIcon />
                  <h4 className="fy-title" id={titleId}>
                    {featuresTitle}
                  </h4>
                </div>
                <ul className="fy-list" aria-labelledby={titleId}>
                  {features.map((feature) => (
                    <li key={feature.label} className="fy-item">
                      {feature.icon}
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ServerBezel>
          </div>
          <div className="fy-side">
            <ServerBezel>{screen}</ServerBezel>
            <ServerCta ctaLabel={ctaLabel} helpLabel={helpLabel} />
          </div>
        </div>
      </div>
    </ServerShell>
  );
}

export interface ScreenFrameProps {
  /** Class of the concrete screen; its stylesheet styles everything inside. */
  className: string;
  children: ReactNode;
}

/** Root of a decorative screen: hidden from assistive technology and from search snippets. */
export function ScreenFrame({ className, children }: ScreenFrameProps) {
  return (
    <div className="fy-stage" aria-hidden="true" data-nosnippet="">
      <div className={`fy-screen ${className}`}>{children}</div>
    </div>
  );
}
