import type { ReactNode } from "react";

/**
 * Small line pictures for the feature rows of the physical-server panels,
 * drawn like the pictures in the server tab buttons (ink line, green accent).
 */

const GREEN = "#0F9748";

interface FeatureIconFrameProps {
  children: ReactNode;
}

function FeatureIconFrame({ children }: FeatureIconFrameProps) {
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="35"
      viewBox="0 0 40 32"
      fill="#FFFFFF"
      stroke="#101C17"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Front of a rack server with six drive bays. */
export function ChassisFeatureIcon() {
  return (
    <FeatureIconFrame>
      <rect x="3" y="6" width="34" height="20" rx="2.5" />
      <path d="M9 6v20M9 16h28M18.3 6v20M27.7 6v20" />
      <path
        d="M13.7 11h.01M23 11h.01M32.3 11h.01M13.7 21h.01M23 21h.01M32.3 21h.01"
        stroke={GREEN}
        strokeWidth="3"
      />
    </FeatureIconFrame>
  );
}

/** Toolbox: work done on site. */
export function OnsiteFeatureIcon() {
  return (
    <FeatureIconFrame>
      <path d="M15 12V9.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V12" fill="none" />
      <rect x="5" y="12" width="30" height="15" rx="2.5" />
      <path d="M5 18.5h10.5M24.5 18.5H35" />
      <rect x="15.5" y="16" width="9" height="5" rx="1.5" stroke={GREEN} />
    </FeatureIconFrame>
  );
}

/** Storage with a "back in time" arrow. */
export function BackupFeatureIcon() {
  return (
    <FeatureIconFrame>
      <path d="M4 8.5v15C4 25.4 8 27 13 27s9-1.6 9-3.5v-15" />
      <ellipse cx="13" cy="8.5" rx="9" ry="3.5" />
      <path d="M4 16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" fill="none" />
      <path d="M28.2 13.2a5.6 5.6 0 1 1-1.6 6.6M28.6 9.6v3.8h3.8" fill="none" stroke={GREEN} />
    </FeatureIconFrame>
  );
}

/** Display with a measured curve. */
export function MonitoringFeatureIcon() {
  return (
    <FeatureIconFrame>
      <rect x="5" y="4.5" width="30" height="19" rx="2.5" />
      <path d="M14.5 28.5h11M20 23.5v5" />
      <path d="M9.5 15h5l2.5-5.5 4 9.5 2.5-4h7" fill="none" stroke={GREEN} strokeWidth="1.7" />
    </FeatureIconFrame>
  );
}

/** Two independent power feeds. */
export function PowerFeatureIcon() {
  return (
    <FeatureIconFrame>
      <path d="M15.5 3.5 7 17h5.5L11 28.5 19.5 15H14l1.5-11.5Z" />
      <path d="M29.5 3.5 21 17h5.5L25 28.5 33.5 15H28l1.5-11.5Z" stroke={GREEN} />
    </FeatureIconFrame>
  );
}

/** Network socket with two link lights. */
export function NetworkFeatureIcon() {
  return (
    <FeatureIconFrame>
      <rect x="6" y="5" width="28" height="22" rx="2.5" />
      <path d="M12 22.5v-8h4V12h8v2.5h4v8Z" />
      <path d="M16.5 22.5v-3M20 22.5v-3M23.5 22.5v-3" />
      <path d="M10.5 9.5h.01M29.5 9.5h.01" stroke={GREEN} strokeWidth="3" />
    </FeatureIconFrame>
  );
}

/** Padlock. */
export function SecurityFeatureIcon() {
  return (
    <FeatureIconFrame>
      <path d="M13.5 14v-3.5a6.5 6.5 0 0 1 13 0V14" fill="none" />
      <rect x="9.5" y="14" width="21" height="14" rx="2.5" />
      <path d="M20 19.5v3.5" stroke={GREEN} strokeWidth="2.4" />
    </FeatureIconFrame>
  );
}

/** Display with a command prompt. */
export function RemoteFeatureIcon() {
  return (
    <FeatureIconFrame>
      <rect x="5" y="4.5" width="30" height="19" rx="2.5" />
      <path d="M14.5 28.5h11M20 23.5v5M19.5 17.5h7" />
      <path d="M11 10.5l4 3.5-4 3.5" fill="none" stroke={GREEN} strokeWidth="1.7" />
    </FeatureIconFrame>
  );
}
