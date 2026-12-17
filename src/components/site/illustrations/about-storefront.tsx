export interface AboutStorefrontProps {
  className?: string;
}

/** Decorative drawing of the shop front in OC Južanka (the "O nás" panel). */
export function AboutStorefront({ className }: AboutStorefrontProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 540"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      {/* wall */}
      <rect y="128" width="640" height="278" fill="#FFFFFF" opacity=".62" />
      <path d="M0 128h640" stroke="#B9C7BF" strokeWidth="8" />
      <path d="M0 158h640" stroke="#DCE3DE" strokeWidth="2" />
      {/* floor */}
      <rect y="404" width="640" height="136" fill="#D9E0DB" />
      <path d="M0 405h640" stroke="#B9C7BF" strokeWidth="4" />
      <path
        d="M0 448h640M0 498h640M96 406l-54 134M304 406l-14 134M520 406l30 134"
        stroke="#C7D0CA"
        strokeWidth="2"
      />
      {/* shop body and sign */}
      <rect x="130" y="180" width="380" height="224" rx="6" fill="#101C17" />
      <rect x="152" y="196" width="128" height="16" rx="8" fill="#0F9748" />
      <rect x="290" y="200" width="56" height="8" rx="4" fill="#3D574A" />
      {/* shop window */}
      <rect x="150" y="284" width="226" height="104" rx="3" fill="#E4F0E9" />
      <path d="M168 284l-18 36v-36zM232 284h38l-52 104h-38z" fill="#FFFFFF" opacity=".55" />
      <rect x="178" y="310" width="66" height="44" rx="4" fill="#13251D" />
      <rect x="183" y="315" width="56" height="30" rx="2" fill="#F3F6F4" />
      <path
        d="M211 354v12M198 368h26M254 368h68"
        stroke="#13251D"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="262" y="330" width="52" height="36" rx="3" fill="#13251D" />
      <rect x="266" y="334" width="44" height="26" rx="1.5" fill="#BFE5CD" />
      <rect x="330" y="342" width="34" height="27" rx="4" fill="#FFFFFF" />
      <rect x="336" y="334" width="22" height="10" rx="2" fill="#B9C7BF" />
      <rect x="336" y="353" width="22" height="5" rx="2.5" fill="#0F9748" />
      <rect x="150" y="370" width="226" height="6" fill="#9FAEA5" />
      {/* door */}
      <rect x="396" y="284" width="96" height="120" rx="3" fill="#E4F0E9" />
      <path d="M410 284h22l-36 72v-44z" fill="#FFFFFF" opacity=".55" />
      <path d="M444 284v120" stroke="#101C17" strokeWidth="4" />
      <path d="M435 334v24M453 334v24" stroke="#0F9748" strokeWidth="4" strokeLinecap="round" />
      {/* awning */}
      <path d="M130 228h380l18 36H112z" fill="#FFFFFF" />
      <path
        d="M130 228h42.2L158.2 264H112zM214.4 228h42.2l-6 36h-46.2zM298.8 228h42.2l2 36h-46.2zM383.2 228h42.2l10 36h-46.2zM467.6 228h42.4l18 36h-46.4z"
        fill="#0F9748"
      />
      <rect x="130" y="264" width="380" height="7" fill="#060D0A" opacity=".4" />
      {/* pavement sign */}
      <path
        d="M560 404l13-50h22l13 50z"
        fill="#FFFFFF"
        stroke="#101C17"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect x="574" y="366" width="20" height="6" rx="3" fill="#0F9748" />
      <rect x="571" y="380" width="26" height="4" rx="2" fill="#B9C7BF" />
    </svg>
  );
}
