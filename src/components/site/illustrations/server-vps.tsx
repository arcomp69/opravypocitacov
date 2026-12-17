interface VmCard {
  /** Top-left corner of the card in the 440x300 viewBox. */
  x: number;
  y: number;
  /** Width of the filled part of the usage bar (out of 64). */
  usage: number;
}

const VM_CARDS: readonly VmCard[] = [
  { x: 40, y: 22, usage: 26 },
  { x: 164, y: 22, usage: 24 },
  { x: 288, y: 22, usage: 52 },
  { x: 40, y: 116, usage: 30 },
  { x: 164, y: 116, usage: 28 },
];

/** Virtual machines on a shared host with a free slot (tab "Virtuálne servery (VPS)"). */
export function ServerVpsIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      role="img"
      aria-label="Ilustrácia: virtuálne servery na spoločnom hostiteľovi s možnosťou pridať ďalší"
      className="block h-auto w-full font-sans"
    >
      <ellipse cx="220" cy="276" rx="204" ry="8" fill="#060D0A" opacity=".5" />

      {/* Host */}
      <rect
        x="36"
        y="228"
        width="368"
        height="46"
        rx="10"
        fill="#16291F"
        stroke="#2A4234"
        strokeWidth="1.5"
      />
      <path d="M54 251h150" stroke="#0A1410" strokeWidth="16" strokeDasharray="12 5" />
      <rect x="230" y="245" width="96" height="12" rx="6" fill="#0A1410" />
      <rect x="230" y="245" width="58" height="12" rx="6" fill="#0F9748" />
      <path
        d="M360 251h.01M374 251h.01M388 251h.01"
        stroke="#37D07A"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M96 200v26M220 200v26M344 200v26"
        stroke="#37D07A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray=".1 6"
      />

      {/* Virtual machines */}
      {VM_CARDS.map(({ x, y, usage }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="112" height="80" rx="10" fill="#F3F6F4" />
          <rect x={x + 10} y={y + 11} width="46" height="6" rx="3" fill="#13251D" />
          <circle cx={x + 98} cy={y + 14} r="4" fill="#0F9748" />
          <rect x={x + 10} y={y + 28} width="92" height="5" rx="2.5" fill="#C3CEC8" />
          <rect x={x + 10} y={y + 39} width="68" height="5" rx="2.5" fill="#C3CEC8" />
          <rect x={x + 10} y={y + 58} width="64" height="10" rx="5" fill="#D5EEDD" />
          <rect x={x + 10} y={y + 58} width={usage} height="10" rx="5" fill="#0F9748" />
        </g>
      ))}

      {/* Free slot */}
      <rect
        x="289"
        y="117"
        width="110"
        height="78"
        rx="10"
        fill="none"
        stroke="#7FDCA6"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <path d="M344 144v24M332 156h24" stroke="#7FDCA6" strokeWidth="3" strokeLinecap="round" />

      {/* Fast deployment badge */}
      <circle cx="278" cy="20" r="14" fill="#0F9748" stroke="#10201A" strokeWidth="3" />
      <path
        d="M278 13v7.5l5 3"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
