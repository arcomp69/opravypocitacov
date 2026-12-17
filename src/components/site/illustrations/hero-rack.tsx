import { cn } from "@/lib/utils";

export interface HeroRackProps {
  className?: string;
}

/** Server rack with a monitoring card and a finished backup card (hero tile 2). */
export function HeroRack({ className }: HeroRackProps) {
  return (
    <svg
      viewBox="0 0 440 260"
      aria-hidden="true"
      className={cn("block h-auto w-full font-sans", className)}
    >
      <defs>
        <linearGradient id="hero-rack-1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#274436"/>
          <stop offset="1" stopColor="#1B3127"/>
        </linearGradient>
        <linearGradient id="hero-rack-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2BBE6C" stopOpacity=".35"/>
          <stop offset="1" stopColor="#2BBE6C" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <ellipse cx="220" cy="248" rx="140" ry="9" fill="#10201A" opacity=".1"/>
      <rect x="166" y="238" width="18" height="10" rx="2" fill="#0C1813"/>
      <rect x="256" y="238" width="18" height="10" rx="2" fill="#0C1813"/>
      <rect x="150" y="16" width="140" height="226" rx="14" fill="#16291F"/>
      <rect x="150" y="16" width="140" height="226" rx="14" fill="none" stroke="#2A4234" strokeWidth="1.5"/>
      <rect x="160" y="27" width="120" height="204" rx="6" fill="#0A1410"/>
      <rect x="166" y="34" width="108" height="26" rx="4" fill="url(#hero-rack-1)"/>
      <path d="M175 47h66" stroke="#0A1410" strokeWidth="9" strokeDasharray="8 4"/>
      <circle cx="255" cy="47" r="2.5" fill="#37D07A"/>
      <circle cx="264" cy="47" r="2.5" fill="#37D07A" opacity=".35"/>
      <rect x="166" y="66" width="108" height="26" rx="4" fill="url(#hero-rack-1)"/>
      <path d="M175 79h56" stroke="#0A1410" strokeWidth="14" strokeDasharray="11 4"/>
      <path d="M177 79h54" stroke="#3D5A4B" strokeWidth="2" strokeDasharray="7 8"/>
      <circle cx="246" cy="79" r="2.5" fill="#37D07A"/>
      <circle cx="255" cy="79" r="2.5" fill="#37D07A"/>
      <circle cx="264" cy="79" r="2.5" fill="#E3A21A"/>
      <rect x="166" y="98" width="108" height="26" rx="4" fill="url(#hero-rack-1)"/>
      <path d="M175 111h56" stroke="#0A1410" strokeWidth="14" strokeDasharray="11 4"/>
      <path d="M177 111h54" stroke="#3D5A4B" strokeWidth="2" strokeDasharray="7 8"/>
      <circle cx="246" cy="111" r="2.5" fill="#37D07A"/>
      <circle cx="255" cy="111" r="2.5" fill="#37D07A"/>
      <circle cx="264" cy="111" r="2.5" fill="#37D07A" opacity=".35"/>
      <rect x="166" y="130" width="108" height="26" rx="4" fill="url(#hero-rack-1)"/>
      <path d="M175 143h90" stroke="#0A1410" strokeWidth="14" strokeDasharray="11 4"/>
      <path d="M177 149h86" stroke="#37D07A" strokeWidth="2" strokeDasharray="3 12"/>
      <rect x="166" y="162" width="108" height="26" rx="4" fill="url(#hero-rack-1)"/>
      <path d="M176 171h60M176 180h60" stroke="#0A1410" strokeWidth="5" strokeDasharray="5 3"/>
      <path d="M246 175h20" stroke="#37D07A" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 6.5"/>
      <rect x="166" y="194" width="108" height="30" rx="4" fill="url(#hero-rack-1)"/>
      <rect x="175" y="202" width="46" height="14" rx="3" fill="#0A1410"/>
      <rect x="178" y="205" width="30" height="8" rx="1.5" fill="#37D07A"/>
      <circle cx="258" cy="209" r="6" fill="none" stroke="#5E7B6B" strokeWidth="2"/>
      <path d="M258 204v5" stroke="#5E7B6B" strokeWidth="2" strokeLinecap="round"/>
      <g className="[filter:drop-shadow(0_10px_16px_rgba(16,28,23,.16))]">
        <rect x="22" y="58" width="142" height="92" rx="14" fill="#FFFFFF"/>
        <text x="36" y="83" fontSize="14" fontWeight="600" fill="#101C17">Monitoring 24/7</text>
        <path d="M38 128l14-8 12 5 14-16 12 9 14-14 14 6v22H38z" fill="url(#hero-rack-2)"/>
        <path d="M38 128l14-8 12 5 14-16 12 9 14-14 14 6" fill="none" stroke="#0F9748" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="118" cy="104" r="4" fill="#FFFFFF" stroke="#0F9748" strokeWidth="2.4"/>
      </g>
      <g className="[filter:drop-shadow(0_10px_16px_rgba(16,28,23,.16))]">
        <rect x="258" y="128" width="176" height="76" rx="14" fill="#FFFFFF"/>
        <circle cx="282" cy="156" r="12" fill="#D5EEDD"/>
        <path d="M276.5 156.5l4 4 7.5-8" fill="none" stroke="#0B7A3B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="302" y="154" fontSize="14" fontWeight="600" fill="#101C17">Záloha hotová</text>
        <text x="302" y="171" fontSize="12" fill="#55615B">Acronis, dnes v&nbsp;noci</text>
        <rect x="272" y="187" width="148" height="5" rx="2.5" fill="#0F9748"/>
      </g>
    </svg>
  );
}
