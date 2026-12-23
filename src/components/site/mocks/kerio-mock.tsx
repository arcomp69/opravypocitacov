/**
 * Decorative illustration for the Kerio Control card: a crop of the WebAdmin
 * "Traffic Rules" screen. Drawn in code, no vendor artwork. aria-hidden.
 */

type EntityKind = "any" | "firewall" | "lan" | "internet" | "vpn" | "guest" | "service" | "host";
type RuleTint = "inbound" | "outbound" | "plain" | "muted";

interface RuleEntity {
  kind: EntityKind;
  label: string;
}

interface TrafficRule {
  name: string;
  source: readonly RuleEntity[];
  destination: readonly RuleEntity[];
  service: readonly RuleEntity[];
  action: "Allow" | "Drop";
  tint: RuleTint;
  /** The built-in last rule cannot be disabled, so it has no checkbox. */
  locked?: boolean;
}

const ANY: readonly RuleEntity[] = [{ kind: "any", label: "Any" }];
const FIREWALL: RuleEntity = { kind: "firewall", label: "Firewall" };
const LAN: RuleEntity = { kind: "lan", label: "Trusted/Local Interfaces" };
const VPN_CLIENTS: RuleEntity = { kind: "vpn", label: "VPN clients" };
const INTERNET: RuleEntity = { kind: "internet", label: "Internet Interfaces" };
const svc = (label: string): RuleEntity => ({ kind: "service", label });
const host = (label: string): RuleEntity => ({ kind: "host", label });

const TRAFFIC_RULES: readonly TrafficRule[] = [
  {
    name: "VPN Services",
    source: ANY,
    destination: [FIREWALL],
    service: [
      { kind: "service", label: "IPsec services" },
      { kind: "service", label: "Kerio VPN" },
    ],
    action: "Allow",
    tint: "inbound",
  },
  {
    name: "Vzdialená plocha",
    source: [VPN_CLIENTS],
    destination: [{ kind: "host", label: "SRV-UCTO" }],
    service: [{ kind: "service", label: "RDP" }],
    action: "Allow",
    tint: "plain",
  },
  {
    name: "Internet access (NAT)",
    source: [LAN, VPN_CLIENTS],
    destination: [{ kind: "internet", label: "Internet Interfaces" }],
    service: ANY,
    action: "Allow",
    tint: "outbound",
  },
  {
    name: "Local traffic",
    source: [FIREWALL, LAN, VPN_CLIENTS],
    destination: [FIREWALL, LAN, VPN_CLIENTS],
    service: ANY,
    action: "Allow",
    tint: "outbound",
  },
  {
    name: "Firewall traffic",
    source: [FIREWALL],
    destination: ANY,
    service: ANY,
    action: "Allow",
    tint: "outbound",
  },
  {
    name: "Guests traffic",
    source: [{ kind: "guest", label: "Guest Interfaces" }],
    destination: [FIREWALL],
    service: [{ kind: "service", label: "Guest services" }],
    action: "Allow",
    tint: "muted",
  },
  // prettier-ignore
  { name: "Web server", source: ANY, destination: [FIREWALL], service: [svc("HTTPS")], action: "Allow", tint: "inbound" },
  // prettier-ignore
  { name: "Poštový server", source: ANY, destination: [FIREWALL], service: [svc("SMTP"), svc("IMAPS")], action: "Allow", tint: "inbound" },
  // prettier-ignore
  { name: "VPN pobočka", source: [{ kind: "vpn", label: "VPN tunnel Pobočka" }], destination: [LAN], service: ANY, action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Zálohy do cloudu", source: [host("SRV-SUBORY"), host("SRV-UCTO")], destination: [INTERNET], service: [svc("HTTPS")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "IP telefóny", source: [host("VoIP ústredňa")], destination: [INTERNET], service: [svc("SIP")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Kamery – čas", source: [host("NVR-KAMERY")], destination: [INTERNET], service: [svc("NTP")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Sken do e-mailu", source: [host("MFP-KANCELARIA")], destination: [INTERNET], service: [svc("SMTP")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Dochádzka", source: [host("TERMINAL-VCHOD")], destination: [host("SRV-UCTO")], service: [svc("HTTPS")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Aktualizácie NAS", source: [host("NAS-ARCHIV")], destination: [INTERNET], service: [svc("HTTPS")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Vzdialená správa", source: [VPN_CLIENTS], destination: [LAN], service: [svc("SSH"), svc("HTTPS")], action: "Allow", tint: "plain" },
  // prettier-ignore
  { name: "Hostia – internet", source: [{ kind: "guest", label: "Guest Interfaces" }], destination: [INTERNET], service: [svc("HTTP"), svc("HTTPS")], action: "Allow", tint: "muted" },
  {
    name: "Block other traffic",
    source: ANY,
    destination: ANY,
    service: ANY,
    action: "Drop",
    tint: "inbound",
    locked: true,
  },
];

const TINT_CLASS: Record<RuleTint, string> = {
  inbound: "bg-[#FBD5D2]",
  outbound: "bg-[#CBEBC6]",
  plain: "bg-white",
  muted: "bg-[#EDEDED]",
};

/** Column template: narrow crop shows Name / Source / Action, wider crops add columns. */
const COLS =
  "grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_56px] " +
  "@[470px]:grid-cols-[165px_minmax(0,1fr)_minmax(0,1fr)_58px] " +
  "@[630px]:grid-cols-[165px_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1fr)_58px]";
const FROM_MID = "hidden @[470px]:block";
const FROM_WIDE = "hidden @[630px]:block";
const CELL = "min-w-0 border-r border-white/70 px-[5px] py-[4px] last:border-r-0";
const HEAD = "min-w-0 truncate border-r border-[#D0D0D0] px-[5px] py-[4px] last:border-r-0";
const TOOL_BUTTON =
  "flex flex-none items-center gap-1.5 rounded-[3px] border border-[#A9B8CF] bg-[linear-gradient(#FFFFFF,#E4E9F1)] px-2 py-[3px] text-[#1F1F1F]";
const SHIELD = "M8 1.3 13.6 3v4.3c0 3.4-2.3 6-5.6 7.4-3.3-1.4-5.6-4-5.6-7.4V3z";

/** Small multi-tone pictograms in the spirit of the WebAdmin entity icons (own drawings). */
function EntityIcon({ kind }: { kind: EntityKind }) {
  const common = {
    viewBox: "0 0 16 16",
    className: "size-[15px] flex-none @[320px]:mt-[1px]",
    fill: "none",
    strokeLinejoin: "round",
  } as const;
  switch (kind) {
    case "any":
      return null;
    case "firewall":
      return (
        <svg {...common}>
          <path d={SHIELD} fill="#E9574A" stroke="#A92A1F" strokeWidth={0.9} />
          <path d="M8 3.9 11.2 4.9v2.5c0 2-1.2 3.6-3.2 4.6-2-1-3.2-2.6-3.2-4.6V4.9z" fill="#FFFFFF" />
          <path d="M8 3.9 11.2 4.9v2.5c0 2-1.2 3.6-3.2 4.6z" fill="#F7C9C3" />
        </svg>
      );
    case "lan":
      return (
        <svg {...common}>
          <path d="M2 3.2v10.3" stroke="#7B828C" strokeWidth={1.5} strokeLinecap="round" />
          <rect x="3.6" y="4.4" width="10.6" height="6" rx=".6" fill="#8FC07A" stroke="#3F7A33" strokeWidth={0.9} />
          <rect x="5.2" y="5.9" width="3" height="2.6" fill="#4C5560" />
          <rect x="9.6" y="6.2" width="3" height="1.9" fill="#E6F2DF" stroke="#3F7A33" strokeWidth={0.6} />
          <rect x="5.6" y="10.4" width="6.2" height="2.2" fill="#D9B24A" stroke="#9A7A1E" strokeWidth={0.7} />
        </svg>
      );
    case "internet":
      return (
        <svg {...common}>
          <path
            d="M4.6 12.2a3 3 0 0 1-.2-6 3.9 3.9 0 0 1 7.4.7 2.7 2.7 0 0 1 .1 5.3z"
            fill="#FDECE9"
            stroke="#C0503F"
            strokeWidth={1}
          />
          <path d="M5.2 10.2h5.4" stroke="#E7A79D" strokeWidth={0.9} strokeLinecap="round" />
        </svg>
      );
    case "vpn":
      return (
        <svg {...common}>
          <path d="M1.6 13.6c0-3 1.9-4.7 4.6-4.7s4.6 1.7 4.6 4.7z" fill="#5C8FD0" stroke="#2D5C9C" strokeWidth={0.9} />
          <circle cx="6.2" cy="4.8" r="2.7" fill="#F1D3A8" stroke="#A9834C" strokeWidth={0.9} />
          <circle cx="11.9" cy="11.3" r="3.3" fill="#E9574A" stroke="#A92A1F" strokeWidth={0.8} />
          <path d="M8.8 11.3h6.2M11.9 8.2c-1.5 1.9-1.5 4.3 0 6.2 1.5-1.9 1.5-4.3 0-6.2" stroke="#FFFFFF" strokeWidth={0.7} />
        </svg>
      );
    case "guest":
      return (
        <svg {...common}>
          <path d="M1.6 13.6c0-3 1.9-4.7 4.6-4.7s4.6 1.7 4.6 4.7z" fill="#A5ABB3" stroke="#6B727B" strokeWidth={0.9} />
          <circle cx="6.2" cy="4.8" r="2.7" fill="#C9CED4" stroke="#6B727B" strokeWidth={0.9} />
          <path
            d="M10.9 8.3a1.7 1.7 0 1 1 2.5 1.5c-.6.4-.8.7-.8 1.4M12.6 13.3v.2"
            stroke="#D9382E"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        </svg>
      );
    case "host":
      return (
        <svg {...common}>
          <rect x="1.6" y="2.4" width="12.8" height="8.6" rx=".8" fill="#DDE8F6" stroke="#4A6FA5" strokeWidth={1} />
          <rect x="3.3" y="4.1" width="9.4" height="5.2" fill="#8DB4E6" />
          <path d="M5.2 13.8h5.6M8 11v2.8" stroke="#4A6FA5" strokeWidth={1.3} strokeLinecap="round" />
        </svg>
      );
    case "service":
      return (
        <svg {...common}>
          <rect x="1.4" y="1.8" width="10.6" height="9.2" rx=".6" fill="#DCE9F8" stroke="#6C8DB8" strokeWidth={0.9} />
          <path d="M1.4 4.2H12" stroke="#6C8DB8" strokeWidth={1.6} />
          <path
            d="M10.2 5.9v8.6M5.9 10.2h8.6M7.2 7.2l6 6M13.2 7.2l-6 6"
            stroke="#5F6770"
            strokeWidth={1.7}
            strokeLinecap="round"
          />
          <circle cx="10.2" cy="10.2" r="3" fill="#A9B0B8" stroke="#5F6770" strokeWidth={0.9} />
          <circle cx="10.2" cy="10.2" r="1.1" fill="#FFFFFF" stroke="#5F6770" strokeWidth={0.6} />
        </svg>
      );
  }
}

function Entities({ items }: { items: readonly RuleEntity[] }) {
  return (
    <>
      {items.map((item) => (
        <span key={item.label} className="flex min-w-0 gap-[4px]">
          <EntityIcon kind={item.kind} />
          <span className="truncate">{item.label}</span>
        </span>
      ))}
    </>
  );
}

function Checkbox({ checked, small = false }: { checked: boolean; small?: boolean }) {
  return (
    <span
      className={`flex flex-none items-center justify-center border border-[#8E9AAB] bg-white ${
        small ? "mx-[1.5px] size-[9px] rounded-[1px]" : "mt-[2px] size-[12px] rounded-[2px] @[320px]:mt-[3px]"
      }`}
    >
      {checked ? (
        <svg viewBox="0 0 10 10" className="size-[9px]" fill="none">
          <path d="M1.8 5.3 4 7.5l4.3-5" stroke="#1F4E8C" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  );
}

/** The pale-yellow "rule comment" bubble at the right of every Name cell. */
function CommentIcon() {
  return (
    <svg viewBox="0 0 14 12" className="mt-[3px] hidden h-[11px] w-[13px] flex-none @[470px]:block" fill="none">
      <path
        d="M2.6 1h8.8c.9 0 1.6.7 1.6 1.6v3.6c0 .9-.7 1.6-1.6 1.6H6.3L3.4 10.6V7.8h-.8C1.7 7.8 1 7.1 1 6.2V2.6C1 1.7 1.7 1 2.6 1z"
        fill="#FFF6C9"
        stroke="#D98A1F"
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <path d="M4.2 4.4h.1M7 4.4h.1M9.8 4.4h.1" stroke="#D98A1F" strokeWidth={1.2} strokeLinecap="round" />
    </svg>
  );
}

function ActionIcon({ action }: { action: TrafficRule["action"] }) {
  const allow = action === "Allow";
  return (
    <svg viewBox="0 0 14 14" className="mt-[1px] size-[14px] flex-none @[320px]:mt-[2px]" fill="none">
      <circle cx="7" cy="7" r="6.1" fill={allow ? "#5DB548" : "#E0473C"} stroke={allow ? "#35812A" : "#A3261D"} strokeWidth={0.8} />
      <path
        d={allow ? "M3.9 7.3 6.1 9.4l4-4.7" : "M4.6 4.6l4.8 4.8M9.4 4.6 4.6 9.4"}
        stroke="#FFFFFF"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Kerio Control WebAdmin: Traffic Rules grid, cropped like a screenshot. */
export function KerioMock() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      className="skip-offscreen @container flex min-h-[380px] min-w-0 max-w-[740px] flex-[4_1_280px] overflow-hidden rounded-2xl border border-[#B7C6DC] bg-[#C7D9F5] text-left"
    >
      <div className="flex min-w-0 flex-1 flex-col [font-family:Tahoma,'Segoe_UI',Arial,Helvetica,sans-serif] text-[11px] leading-[17px] text-[#1A1A1A] @[320px]:text-[12px] @[320px]:leading-[18px]">
        <div className="flex items-center gap-2 border-b border-[#A9BBD6] bg-white px-3 py-[6px] @[430px]:gap-2.5 @[430px]:py-[7px]">
          <svg viewBox="0 0 14 24" className="h-[22px] w-[13px] flex-none" fill="none">
            <path d="M7 18v5M4 23h6" stroke="#6B727B" strokeWidth={1.6} strokeLinecap="round" />
            <rect x="2.2" y=".8" width="9.6" height="18" rx="2.2" fill="#4A4F57" stroke="#2B2F35" strokeWidth={0.9} />
            <circle cx="7" cy="4.6" r="2.1" fill="#D9382E" />
            <circle cx="7" cy="9.8" r="2.1" fill="#E8B93A" />
            <circle cx="7" cy="15" r="2.1" fill="#4FA83D" />
          </svg>
          <span className="flex-1 truncate text-[17px] leading-6 text-[#111111] @[430px]:text-[20px]">
            Traffic Rules
          </span>
          <span className="flex flex-none items-center gap-[5px] pl-2">
            <svg viewBox="0 0 14 14" className="mr-[3px] size-[14px]" fill="none">
              <path d="M1.6 13c0-3 2.1-4.6 5.4-4.6s5.4 1.6 5.4 4.6z" fill="#5C8FD0" stroke="#2D5C9C" strokeWidth={0.9} />
              <circle cx="7" cy="4.4" r="2.8" fill="#F1D3A8" stroke="#A9834C" strokeWidth={0.9} />
            </svg>
            Admin
            <svg viewBox="0 0 8 8" className="size-[7px]" fill="#1A1A1A">
              <path d="M.5 2h7L4 6.5z" />
            </svg>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-[6px] px-[5px] pt-[6px]">
          <div className="flex items-center justify-end gap-1.5">
            <span className="hidden @[430px]:inline">Search:</span>
            <span className="flex h-[22px] min-w-0 flex-[0_1_170px] items-center justify-end rounded-[2px] border border-[#98A9C4] bg-white px-1.5 text-[#8A94A3]">
              <span className="flex-1 truncate leading-[20px] @[430px]:hidden">Search</span>
              <svg viewBox="0 0 22 10" className="h-[9px] w-[20px] flex-none" fill="#7FA3D6">
                <path d="M1 2.5h7L4.5 8zM13 7.5h7L16.5 2z" />
              </svg>
            </span>
            <span className={TOOL_BUTTON}>
              <svg viewBox="0 0 12 12" className="size-[11px]" fill="#6C7F9B">
                <path d="M1 1.5h10L7.3 6.2v4.3L4.7 9V6.2z" />
              </svg>
              Test Rules
            </span>
            <span className={`${TOOL_BUTTON} hidden text-[#8B929C] @[630px]:flex`}>Restore View</span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col border border-b-0 border-[#98A9C4] bg-white">
            <div className={`${COLS} border-b border-[#C4C4C4] bg-[linear-gradient(#FAFAFA,#E9E9E9)] text-[#222222]`}>
              <span className={`${HEAD} flex items-center gap-[6px]`}>
                <Checkbox checked={false} small />
                <span className="min-w-0 flex-1 truncate">Name</span>
                <svg viewBox="0 0 8 8" className="size-[7px] flex-none" fill="#4E74A8">
                  <path d="M.5 2h7L4 6.5z" />
                </svg>
              </span>
              <span className={HEAD}>Source</span>
              <span className={`${HEAD} ${FROM_MID}`}>Destination</span>
              <span className={`${HEAD} ${FROM_WIDE}`}>Service</span>
              <span className={HEAD}>Action</span>
            </div>
            {/* Zero flex-basis: the rule list fills the card height and is cropped, it never sets it. */}
            <div className="min-h-0 flex-[1_1_0] overflow-hidden">
              {TRAFFIC_RULES.map((rule) => (
                <div key={rule.name} className={`${COLS} border-b-2 border-white ${TINT_CLASS[rule.tint]}`}>
                  <span className={`${CELL} flex items-start gap-[4px]`}>
                    {rule.locked ? <span className="size-[12px] flex-none" /> : <Checkbox checked />}
                    <span className="min-w-0 flex-1 truncate">{rule.name}</span>
                    <CommentIcon />
                  </span>
                  <span className={CELL}>
                    <Entities items={rule.source} />
                  </span>
                  <span className={`${CELL} ${FROM_MID}`}>
                    <Entities items={rule.destination} />
                  </span>
                  <span className={`${CELL} ${FROM_WIDE}`}>
                    <Entities items={rule.service} />
                  </span>
                  <span className={`${CELL} flex items-start gap-[4px]`}>
                    <ActionIcon action={rule.action} />
                    {rule.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
