import type { ReactNode } from "react";

interface TabIconFrameProps {
  children: ReactNode;
}

/** Shared 66x50 line-art frame of the small pictures inside the server tab buttons. */
function TabIconFrame({ children }: TabIconFrameProps) {
  return (
    <svg
      aria-hidden="true"
      width="66"
      height="50"
      viewBox="0 0 66 50"
      fill="#FFFFFF"
      stroke="#101C17"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function ServerOnpremTabIcon() {
  return (
    <TabIconFrame>
      <path d="M9 46h48" stroke="#9AA8A0" />
      <rect x="21" y="4" width="24" height="40" rx="3" />
      <path d="M26 11h14M26 16h14M26 21h14" />
      <path d="M27 36h.01" stroke="#0F9748" strokeWidth="3.4" />
      <path d="M33 36h7" />
    </TabIconFrame>
  );
}

export function ServerDcTabIcon() {
  return (
    <TabIconFrame>
      <path d="M3 46h60" stroke="#9AA8A0" />
      <rect x="6" y="5" width="15" height="39" rx="3" />
      <rect x="25.5" y="5" width="15" height="39" rx="3" />
      <rect x="45" y="5" width="15" height="39" rx="3" />
      <path d="M10 12h7M10 17h7M10 22h7M29.5 12h7M29.5 17h7M29.5 22h7M49 12h7M49 17h7M49 22h7" />
      <path d="M13.5 36h.01M33 36h.01M52.5 36h.01" stroke="#0F9748" strokeWidth="3.4" />
    </TabIconFrame>
  );
}

export function ServerVpsTabIcon() {
  return (
    <TabIconFrame>
      <rect x="15" y="31" width="36" height="13" rx="3" />
      <rect x="10" y="18" width="46" height="13" rx="3" />
      <rect x="5" y="5" width="56" height="13" rx="3" stroke="#0B7A3B" />
      <path d="M11 11.5h.01M16 24.5h.01M21 37.5h.01" stroke="#0F9748" strokeWidth="3.4" />
      <path d="M40 11.5h14M40 24.5h9M39 37.5h6" />
    </TabIconFrame>
  );
}
