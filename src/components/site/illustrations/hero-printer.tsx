import { cn } from "@/lib/utils";

export interface HeroPrinterProps {
  className?: string;
}

/** Multifunction printer with paper trays and toner bottles (hero tile 3). */
export function HeroPrinter({ className }: HeroPrinterProps) {
  return (
    <svg
      viewBox="0 0 440 260"
      aria-hidden="true"
      className={cn("block h-auto w-full font-sans", className)}
    >
      <defs>
        <linearGradient id="hero-printer-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FAFBFA"/>
          <stop offset="1" stopColor="#D9E2DD"/>
        </linearGradient>
        <linearGradient id="hero-printer-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF"/>
          <stop offset="1" stopColor="#EDF1EF"/>
        </linearGradient>
      </defs>
      <ellipse cx="222" cy="247" rx="178" ry="9" fill="#0B3B22" opacity=".12"/>
      <rect x="44" y="222" width="76" height="22" rx="3" fill="#FFFFFF"/>
      <rect x="44" y="222" width="20" height="22" rx="3" fill="#0F9748"/>
      <rect x="50" y="202" width="72" height="20" rx="3" fill="#F6F8F7"/>
      <rect x="50" y="202" width="20" height="20" rx="3" fill="#2BBE6C"/>
      <rect x="138" y="150" width="194" height="94" rx="9" fill="url(#hero-printer-1)"/>
      <rect x="149" y="160" width="172" height="34" rx="5" fill="#FFFFFF" stroke="#CDD7D1"/>
      <rect x="216" y="173" width="40" height="7" rx="3.5" fill="#B4C0B9"/>
      <text x="158" y="181" fontSize="10.5" fontWeight="600" fill="#55615B">A4</text>
      <rect x="149" y="200" width="172" height="34" rx="5" fill="#FFFFFF" stroke="#CDD7D1"/>
      <rect x="216" y="213" width="40" height="7" rx="3.5" fill="#B4C0B9"/>
      <text x="158" y="221" fontSize="10.5" fontWeight="600" fill="#55615B">A3</text>
      <rect x="126" y="94" width="218" height="60" rx="11" fill="url(#hero-printer-2)"/>
      <rect x="126" y="94" width="218" height="60" rx="11" fill="none" stroke="#D3DCD7"/>
      <rect x="160" y="108" width="132" height="32" rx="7" fill="#13251D"/>
      <path d="M172 122h108l5 18H167z" fill="#FFFFFF"/>
      <path d="M184 128h60M182 134h76" stroke="#C3CEC8" strokeWidth="2.2" strokeLinecap="round"/>
      <circle cx="308" cy="116" r="3" fill="#0F9748"/>
      <rect x="304" y="126" width="28" height="4" rx="2" fill="#C3CEC8"/>
      <rect x="304" y="134" width="20" height="4" rx="2" fill="#C3CEC8"/>
      <rect x="134" y="68" width="202" height="30" rx="8" fill="#E1E8E4"/>
      <rect x="134" y="88" width="202" height="6" fill="#CAD5CF"/>
      <path d="M162 68l16-28h114l16 28z" fill="#C5D1CA"/>
      <path d="M186 60l9-30h80l9 30z" fill="#FFFFFF"/>
      <path d="M204 40h62M201 49h68" stroke="#C3CEC8" strokeWidth="2.2" strokeLinecap="round"/>
      <g transform="rotate(-9 356 92)">
        <rect x="326" y="70" width="64" height="40" rx="8" fill="#13251D"/>
        <rect x="332" y="76" width="36" height="28" rx="4" fill="#234534"/>
        <rect x="336" y="81" width="20" height="5" rx="2.5" fill="#37D07A"/>
        <rect x="336" y="90" width="28" height="3" rx="1.5" fill="#5E7B6B"/>
        <rect x="336" y="96" width="18" height="3" rx="1.5" fill="#5E7B6B"/>
        <circle cx="379" cy="83" r="4" fill="#37D07A"/>
        <circle cx="379" cy="97" r="4" fill="#3D574A"/>
      </g>
      <rect x="356" y="204" width="24" height="40" rx="6" fill="#13251D"/>
      <rect x="362" y="195" width="12" height="11" rx="2.5" fill="#2A4234"/>
      <rect x="356" y="218" width="24" height="10" fill="#E3A21A"/>
      <rect x="386" y="212" width="22" height="32" rx="6" fill="#0F9748"/>
      <rect x="391" y="204" width="12" height="10" rx="2.5" fill="#0B7A3B"/>
      <rect x="386" y="224" width="22" height="8" fill="#D5EEDD"/>
    </svg>
  );
}
