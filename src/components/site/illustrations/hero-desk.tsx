import { cn } from "@/lib/utils";

export interface HeroDeskProps {
  className?: string;
}

/** Office desk with a monitor, a laptop and a resolved helpdesk ticket (hero tile 1). */
export function HeroDesk({ className }: HeroDeskProps) {
  return (
    <svg
      viewBox="0 0 440 260"
      aria-hidden="true"
      className={cn("block h-auto w-full font-sans", className)}
    >
      <defs>
        <linearGradient id="hero-desk-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF"/>
          <stop offset="1" stopColor="#DDE5E0"/>
        </linearGradient>
        <linearGradient id="hero-desk-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2BBE6C"/>
          <stop offset="1" stopColor="#0F9748"/>
        </linearGradient>
      </defs>
      <path d="M64 212V96a76 76 0 0 1 76-76h160a76 76 0 0 1 76 76v116z" fill="#234534" opacity=".55"/>
      <ellipse cx="220" cy="254" rx="190" ry="6" fill="#060D0A" opacity=".45"/>
      <rect x="52" y="224" width="10" height="30" rx="2" fill="#8FA097"/>
      <rect x="378" y="224" width="10" height="30" rx="2" fill="#8FA097"/>
      <rect x="20" y="212" width="400" height="13" rx="6.5" fill="#B7C4BC"/>
      <rect x="20" y="212" width="400" height="7" rx="3.5" fill="#E6ECE8"/>
      <rect x="208" y="176" width="18" height="30" fill="#9FAEA5"/>
      <rect x="176" y="204" width="82" height="8" rx="4" fill="#CBD5CF"/>
      <rect x="112" y="38" width="210" height="142" rx="12" fill="url(#hero-desk-1)"/>
      <rect x="120" y="46" width="194" height="118" rx="6" fill="#F3F6F4"/>
      <path d="M126 46h26v118h-26a6 6 0 0 1-6-6V52a6 6 0 0 1 6-6z" fill="#13251D"/>
      <rect x="129" y="58" width="14" height="5" rx="2.5" fill="#2BBE6C"/>
      <rect x="129" y="72" width="14" height="5" rx="2.5" fill="#3D574A"/>
      <rect x="129" y="86" width="14" height="5" rx="2.5" fill="#3D574A"/>
      <rect x="129" y="100" width="14" height="5" rx="2.5" fill="#3D574A"/>
      <rect x="162" y="56" width="62" height="7" rx="3.5" fill="#13251D"/>
      <rect x="278" y="54" width="28" height="11" rx="5.5" fill="#D5EEDD"/>
      <rect x="162" y="74" width="44" height="30" rx="5" fill="#FFFFFF" stroke="#E0E6E2"/>
      <rect x="212" y="74" width="44" height="30" rx="5" fill="#FFFFFF" stroke="#E0E6E2"/>
      <rect x="262" y="74" width="44" height="30" rx="5" fill="#FFFFFF" stroke="#E0E6E2"/>
      <circle cx="171" cy="83" r="3" fill="#0F9748"/>
      <rect x="178" y="81" width="20" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="168" y="92" width="26" height="6" rx="3" fill="#13251D"/>
      <circle cx="221" cy="83" r="3" fill="#0F9748"/>
      <rect x="228" y="81" width="20" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="218" y="92" width="18" height="6" rx="3" fill="#13251D"/>
      <circle cx="271" cy="83" r="3" fill="#E3A21A"/>
      <rect x="278" y="81" width="20" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="268" y="92" width="22" height="6" rx="3" fill="#13251D"/>
      <rect x="162" y="110" width="92" height="46" rx="5" fill="#FFFFFF" stroke="#E0E6E2"/>
      <rect x="171" y="136" width="9" height="13" rx="2" fill="#CFE9D8"/>
      <rect x="185" y="128" width="9" height="21" rx="2" fill="#CFE9D8"/>
      <rect x="199" y="132" width="9" height="17" rx="2" fill="#CFE9D8"/>
      <rect x="213" y="122" width="9" height="27" rx="2" fill="url(#hero-desk-2)"/>
      <rect x="227" y="127" width="9" height="22" rx="2" fill="#CFE9D8"/>
      <rect x="262" y="110" width="44" height="46" rx="5" fill="#FFFFFF" stroke="#E0E6E2"/>
      <circle cx="271" cy="121" r="2.5" fill="#0F9748"/>
      <rect x="277" y="119" width="22" height="4" rx="2" fill="#A3B0A8"/>
      <circle cx="271" cy="133" r="2.5" fill="#0F9748"/>
      <rect x="277" y="131" width="18" height="4" rx="2" fill="#A3B0A8"/>
      <circle cx="271" cy="145" r="2.5" fill="#0F9748"/>
      <rect x="277" y="143" width="22" height="4" rx="2" fill="#A3B0A8"/>
      <circle cx="217" cy="172" r="2" fill="#0F9748"/>
      <rect x="36" y="134" width="108" height="74" rx="8" fill="#2A4234"/>
      <rect x="41" y="139" width="98" height="62" rx="4" fill="#F3F6F4"/>
      <rect x="49" y="148" width="42" height="6" rx="3" fill="#13251D"/>
      <rect x="49" y="160" width="76" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="49" y="169" width="60" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="49" y="181" width="40" height="13" rx="6.5" fill="url(#hero-desk-2)"/>
      <path d="M24 206h132a3 3 0 0 1 0 6H24a3 3 0 0 1 0-6z" fill="#F4F7F5"/>
      <rect x="78" y="206" width="24" height="2.5" rx="1.2" fill="#B7C4BC"/>
      <rect x="371" y="196" width="8" height="12" fill="#9FAEA5"/>
      <rect x="355" y="206" width="40" height="6" rx="3" fill="#CBD5CF"/>
      <rect x="334" y="120" width="82" height="78" rx="8" fill="#2A4234"/>
      <rect x="339" y="125" width="72" height="62" rx="4" fill="#F3F6F4"/>
      <rect x="347" y="134" width="34" height="5" rx="2.5" fill="#13251D"/>
      <rect x="347" y="145" width="54" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="347" y="154" width="42" height="4" rx="2" fill="#A3B0A8"/>
      <rect x="343" y="129" width="64" height="54" rx="3" fill="none" stroke="#2BBE6C" strokeWidth="2" strokeDasharray="5 4"/>
      <path d="M381 160l15 6-6.5 2-2 6.5z" fill="#0F9748" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round"/>
      <g className="[filter:drop-shadow(0_10px_14px_rgba(0,0,0,.32))]">
        <rect x="238" y="12" width="196" height="60" rx="14" fill="#FFFFFF"/>
        <circle cx="264" cy="42" r="13" fill="#D5EEDD"/>
        <path d="M258.5 42.5l4 4 7.5-8" fill="none" stroke="#0B7A3B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        <text x="286" y="38" fontSize="14" fontWeight="600" fill="#101C17">Tlačiareň netlačí</text>
        <text x="286" y="56" fontSize="12" fill="#55615B">Vyriešené na diaľku</text>
      </g>
    </svg>
  );
}
