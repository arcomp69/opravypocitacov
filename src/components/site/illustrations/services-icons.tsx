import type { ReactNode } from "react";

/** Names of the nine line icons used in the services panels. */
export type ServiceIconName =
  | "headset"
  | "monitor"
  | "cart"
  | "wifi"
  | "server"
  | "lock"
  | "shield"
  | "mail"
  | "camera";

const paths: Record<ServiceIconName, ReactNode> = {
  headset: (
    <>
      <path d="M5 14v-2a7 7 0 0 1 14 0v2" />
      <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M18.5 19c0 1.5-2 2.5-5 2.5" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.5l2 11h10l2-8H7" />
      <circle cx="9" cy="19" r="1.3" />
      <circle cx="17" cy="19" r="1.3" />
    </>
  ),
  wifi: (
    <>
      <path d="M3.5 10a12.5 12.5 0 0 1 17 0M7 13.5a7.5 7.5 0 0 1 10 0M10 17a3.2 3.2 0 0 1 4 0" />
      <path d="M12 20.5h.01" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="2" />
      <rect x="4" y="13" width="16" height="7" rx="2" />
      <path d="M8 7.5h.01M8 16.5h.01M12 7.5h4M12 16.5h4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3M12 14.5v2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7.5l8 6 8-6" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="6" width="13" height="8" rx="2" />
      <path d="M16 8.5l5-2v7l-5-2M8 14v4H4.5M4.5 16v4" />
    </>
  ),
};

export interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

/** 26px brand-green line icon (the design's `.ic` icons). */
export function ServiceIcon({ name, className }: ServiceIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={26}
      height={26}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0B7A3B"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

export interface ServicesVanProps {
  className?: string;
}

/** Service van for the on-site visit banner. */
export function ServicesVan({ className }: ServicesVanProps) {
  return (
    <svg
      aria-hidden="true"
      width={108}
      height={66}
      viewBox="0 0 120 72"
      fill="none"
      className={className}
    >
      <path d="M2 63h116" stroke="#A9D3B8" strokeWidth={2} strokeLinecap="round" />
      <path
        d="M8 52V17a5 5 0 0 1 5-5h57v40z"
        fill="#FFFFFF"
        stroke="#101C17"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d="M70 22h20l18 17v13H70z"
        fill="#0F9748"
        stroke="#101C17"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d="M76 27h12l10 10H76z" fill="#D5EEDD" />
      <path d="M8 38h62" stroke="#0F9748" strokeWidth={5} />
      <rect x="26" y="18" width="20" height="13" rx="2.5" stroke="#101C17" strokeWidth={1.6} />
      <path
        d="M31 24.5l3 3 6-6"
        stroke="#0F9748"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="53" r="9" fill="#101C17" />
      <circle cx="30" cy="53" r="3.5" fill="#C3CEC8" />
      <circle cx="90" cy="53" r="9" fill="#101C17" />
      <circle cx="90" cy="53" r="3.5" fill="#C3CEC8" />
    </svg>
  );
}
