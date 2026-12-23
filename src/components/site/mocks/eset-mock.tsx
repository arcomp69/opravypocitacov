import type { ReactNode } from "react";

/**
 * ESET PROTECT web console, "Počítače" (Computers) screen: group tree, status
 * filters and the device table. Drawn in code; no vendor artwork is used.
 * Labels follow the Slovak ESET PROTECT UI. The layout reacts to the width of
 * the mock itself (container queries), not the viewport.
 */

type DeviceKind = "desktop" | "laptop" | "server";
type DeviceStatus = "ok" | "warning";

interface Device {
  name: string;
  kind: DeviceKind;
  status: DeviceStatus;
  /** Connected within the last 16 minutes: the console shows a green dot. */
  online: boolean;
  lastConnected: string;
  /** Seconds, shown only where the column is wide enough. */
  sec: string;
  alerts: number;
  os: string;
}

// prettier-ignore
const DEVICES: readonly Device[] = [
  { name: "PC-UCTAREN", kind: "desktop", status: "ok", online: true, lastConnected: "18. 12. 2026 09:41", sec: "07", alerts: 0, os: "Windows 11 Pro" },
  { name: "PC-RECEPCIA", kind: "desktop", status: "ok", online: true, lastConnected: "18. 12. 2026 09:40", sec: "52", alerts: 0, os: "Windows 11 Pro" },
  { name: "NB-OBCHOD-02", kind: "laptop", status: "ok", online: true, lastConnected: "18. 12. 2026 09:38", sec: "19", alerts: 0, os: "Windows 11 Pro" },
  { name: "NB-KONATEL", kind: "laptop", status: "ok", online: false, lastConnected: "17. 12. 2026 17:12", sec: "44", alerts: 0, os: "Windows 11 Pro" },
  { name: "PC-SKLAD", kind: "desktop", status: "warning", online: true, lastConnected: "18. 12. 2026 09:36", sec: "31", alerts: 1, os: "Windows 10 Pro" },
  { name: "SRV-SUBORY", kind: "server", status: "ok", online: true, lastConnected: "18. 12. 2026 09:40", sec: "26", alerts: 0, os: "Windows Server 2022" },
  { name: "SRV-POSTA", kind: "server", status: "ok", online: true, lastConnected: "18. 12. 2026 09:39", sec: "03", alerts: 0, os: "Windows Server 2022" },
  { name: "NB-SERVIS-01", kind: "laptop", status: "ok", online: true, lastConnected: "18. 12. 2026 09:37", sec: "48", alerts: 0, os: "Windows 11 Pro" },
  { name: "PC-OBCHOD-01", kind: "desktop", status: "ok", online: true, lastConnected: "18. 12. 2026 09:35", sec: "12", alerts: 0, os: "Windows 11 Pro" },
];

interface GroupNode {
  label: string;
  depth: 0 | 1;
  expanded?: boolean;
  selected?: boolean;
  dynamic?: boolean;
}

const GROUPS: readonly GroupNode[] = [
  { label: "Všetko", depth: 0, expanded: true, selected: true },
  { label: "Kancelária", depth: 1 },
  { label: "Notebooky", depth: 1 },
  { label: "Servery", depth: 1 },
  { label: "Stratené a nájdené", depth: 1 },
  { label: "Windows počítače", depth: 0, expanded: false, dynamic: true },
];

type NavIcon = "dashboard" | "incidents" | "computers" | "vulnerabilities" | "reports" | "tasks" | "settings";

/** `flag` draws the small blue notification tab on the left edge of the item. */
const NAV: readonly { icon: NavIcon; active?: boolean; flag?: boolean }[] = [
  { icon: "dashboard" },
  { icon: "incidents" },
  { icon: "computers", active: true },
  { icon: "vulnerabilities" },
  { icon: "reports" },
  { icon: "tasks" },
  { icon: "settings", flag: true },
];

// For SVG attributes only; Tailwind class names must keep these hex values as literals.
const TEAL = "#0096A1";
const OK = "#7AB800";
const WARN = "#F5B400";

const NAV_PATHS: Record<NavIcon, ReactNode> = {
  dashboard: (
    <g fill="currentColor" stroke="none">
      {[3.5, 10.8].map((y) => [3.5, 10.8].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="5.7" height="5.7" rx="1" />))}
    </g>
  ),
  incidents: (
    <>
      <circle cx="5" cy="10" r="2.2" />
      <circle cx="15" cy="5" r="2.2" />
      <circle cx="15" cy="15" r="2.2" />
      <path d="M7 9l6-3M7 11l6 3" />
    </>
  ),
  computers: (
    <>
      <rect x="2.5" y="4" width="15" height="9.5" rx="1" />
      <path d="M7 17h6M10 13.5V17" />
    </>
  ),
  vulnerabilities: (
    <>
      <path d="M10 2.5l6 2.2v4.6c0 3.7-2.4 6.6-6 8.2-3.6-1.6-6-4.5-6-8.2V4.7z" />
      <path d="M7.3 10l2 2 3.5-3.8" />
    </>
  ),
  reports: <path d="M3 16l4-5 3 2.5 6-8M3 3v14h14" />,
  tasks: (
    <>
      <rect x="4" y="3.5" width="12" height="14" rx="1" />
      <path d="M7 8h6M7 11h6M7 14h3.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="10" cy="10" r="6.4" strokeWidth="2.6" strokeDasharray="2.7 2.327" strokeLinecap="butt" />
      <circle cx="10" cy="10" r="4.6" />
      <circle cx="10" cy="10" r="1.7" />
    </>
  ),
};

function Icon({ children, className = "size-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className}`}
    >
      {children}
    </svg>
  );
}

/** Device glyph with the small status badge the console draws on its corner. */
function DeviceIcon({ kind, status }: { kind: DeviceKind; status: DeviceStatus }) {
  return (
    <svg viewBox="0 0 22 20" fill="none" className="size-[18px] flex-none">
      <g stroke="#5F6B73" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
        {kind === "desktop" && (
          <>
            <rect x="2" y="2.5" width="14" height="9.5" rx="1" />
            <path d="M6.5 15.5h5M9 12v3.5" />
          </>
        )}
        {kind === "laptop" && (
          <>
            <rect x="3.5" y="3" width="11" height="8" rx="1" />
            <path d="M1.5 14.5h15l-1.5-2.5H3z" />
          </>
        )}
        {kind === "server" && (
          <>
            <rect x="3" y="2" width="12" height="5.5" rx="1" />
            <rect x="3" y="9.5" width="12" height="5.5" rx="1" />
            <path d="M5.5 4.8h.5M5.5 12.3h.5" />
          </>
        )}
      </g>
      <circle cx="16" cy="14" r="5" fill={status === "ok" ? OK : WARN} stroke="#fff" strokeWidth="1.2" />
      {status === "ok" ? (
        <path d="M13.7 14.1l1.6 1.6 3-3.2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      ) : (
        <path d="M16 11.4v3M16 16.3v.2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      )}
    </svg>
  );
}

function Checkbox({ checked = false }: { checked?: boolean }) {
  return (
    <span
      className={`grid size-[13px] flex-none place-items-center rounded-[2px] border ${
        checked ? "border-[#0096A1] bg-[#0096A1]" : "border-[#A9B1B7] bg-white"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 10 10" className="size-[9px]" fill="none" stroke="#fff" strokeWidth="1.6">
          <path d="M2 5.2l2 2 4-4.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/** One of the four severity toggles above the table (error, warning, OK, unmanaged). */
function SeverityToggle({ color, shape }: { color: string; shape: "tri" | "bang" | "tick" | "dot" }) {
  return (
    <span className="grid size-[22px] place-items-center border-r border-[#D3D8DC] bg-white last:border-r-0">
      <svg viewBox="0 0 14 14" className="size-[13px]" fill="none">
        {shape === "tri" ? <path d="M7 1.5l6 10.5H1z" fill={color} /> : <circle cx="7" cy="7" r="6" fill={color} />}
        {shape === "tick" && <path d="M4 7.2l2 2 4-4.2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />}
        {(shape === "bang" || shape === "tri") && <path d="M7 4.6v3.2M7 9.8v.2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />}
      </svg>
    </span>
  );
}

const Caret = ({ open, light }: { open?: boolean; light?: boolean }) => (
  <svg viewBox="0 0 8 8" className={`size-2 flex-none ${open ? "" : "-rotate-90"}`} fill={light ? "currentColor" : "#6B767D"}>
    <path d="M0.5 2h7L4 6.5z" />
  </svg>
);

const GRID =
  "grid items-center gap-x-1.5 px-1.5 @[570px]:px-2 grid-cols-[13px_18px_minmax(0,1fr)_auto] @[660px]:gap-x-2 @[660px]:px-2.5 @[660px]:grid-cols-[13px_18px_minmax(0,1fr)_auto_72px] @[760px]:grid-cols-[13px_18px_minmax(0,1.1fr)_auto_72px_minmax(0,1fr)]";

/** Thin vertical divider between top-bar items, as in the console's header strip. */
const Sep = () => <span className="hidden h-9 w-px flex-none bg-[#4A4F55] @[420px]:block" />;

const DATE_COL = "w-[112px] @[420px]:w-[121px] @[570px]:w-[139px]";
const BTN = "flex h-[26px] items-center gap-1.5 rounded-[2px] px-2.5 font-semibold tracking-[.03em] whitespace-nowrap uppercase";

export function EsetMock() {
  return (
    <div aria-hidden="true" data-nosnippet="" className="@container">
      <div className="overflow-hidden rounded-2xl border border-[#CBD2D6] bg-[#ECEEF0] text-[11px] leading-none text-[#2F383E] select-none [font-family:'Segoe_UI',Roboto,'Helvetica_Neue',Arial,sans-serif] @[420px]:text-[12px]">
        {/* Top bar */}
        <div className="flex h-9 items-center gap-2.5 border-b border-[#2A2D32] bg-[#363A40] pr-3 pl-3 text-[#C9CED2]">
          <span className="text-[12px] tracking-[.02em] whitespace-nowrap text-white">
            <span className="font-bold">ESET</span> <span className="font-light tracking-[.08em]">PROTECT</span>
          </span>
          <svg viewBox="0 0 12 12" className="size-3 flex-none" fill="#8D969C">
            {[1.5, 6, 10.5].map((y) => [1.5, 6, 10.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />))}
          </svg>
          <span className="ml-auto hidden h-[22px] w-[128px] items-center gap-1.5 rounded-[3px] border border-[#6A7178] bg-[#2C3035] px-1.5 text-[#9AA3A9] @[420px]:flex">
            <Icon className="size-3">
              <circle cx="8.5" cy="8.5" r="5" />
              <path d="M12.5 12.5L17 17" />
            </Icon>
            Vyhľadať…
            <Icon className="ml-auto size-3">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M7.8 8a2.3 2.3 0 114 1.5c-.9.8-1.8 1.2-1.8 2.4M10 14.6v.2" />
            </Icon>
          </span>
          <Sep />
          <span className="hidden items-center gap-1.5 tracking-[.03em] uppercase @[570px]:flex">
            Pomocník
            <Caret open light />
          </span>
          <span className="hidden @[570px]:block">
            <Sep />
          </span>
          <span className="ml-auto flex items-center gap-1.5 tracking-[.03em] uppercase @[420px]:ml-0">
            <Icon className="size-3.5">
              <circle cx="10" cy="7" r="3.2" />
              <path d="M3.5 17c.6-3.4 3.2-5 6.5-5s5.9 1.6 6.5 5" />
            </Icon>
            <span className="translate-y-px @[420px]:translate-y-0">technik</span>
          </span>
          <Sep />
          <Icon className="hidden size-3.5 @[420px]:block">
            <path d="M8 3H4v14h4M9 10h8M14 6.5l3.5 3.5-3.5 3.5" />
          </Icon>
        </div>

        {/* The explicit height (the content is exactly this tall at every width) lets the body be skipped off screen. */}
        <div className="skip-offscreen flex h-[344px]">
          {/* Collapsed main menu */}
          <div className="flex w-7 flex-none flex-col bg-[#363A40] pt-1 text-[#AEB6BB] @[420px]:w-[34px] @[570px]:w-10">
            {NAV.map((item) => (
              <span key={item.icon} className={`relative grid h-[33px] place-items-center ${item.active ? "bg-[#4A4F56] text-white" : ""}`}>
                <Icon className="size-[17px]">{NAV_PATHS[item.icon]}</Icon>
                {item.flag && (
                  <svg viewBox="0 0 12 11" className="absolute top-0.5 left-0 h-[11px] w-3" fill="none">
                    <path d="M0 0h9l3 3v8H0z" fill="#2F8FD8" />
                    <path d="M4.6 4.2L6 3v5.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            ))}
            <span className="mt-auto grid h-8 place-items-center border-t border-[#4A4F55] text-[#8D969C]">
              <Icon className="size-3.5">
                <path d="M7 5l5 5-5 5M12 5l5 5-5 5" />
              </Icon>
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            {/* Page title + filter bar */}
            <div className="flex items-center gap-2.5 px-3 pt-2.5 pb-2">
              <span className="text-[15px] text-[#1F272C] @[420px]:text-[16px]">Počítače</span>
              <span className="ml-1 flex overflow-hidden rounded-[3px] border border-[#D3D8DC]">
                <SeverityToggle color="#D9534F" shape="tri" />
                <SeverityToggle color={WARN} shape="bang" />
                <SeverityToggle color={OK} shape="tick" />
                <SeverityToggle color="#A9B1B7" shape="dot" />
              </span>
              <span className="hidden items-center gap-1.5 whitespace-nowrap text-[#4A555C] @[500px]:flex">
                <Checkbox checked />
                Zobraziť podskupiny
              </span>
              <span className="ml-auto whitespace-nowrap text-[#0096A1]">Pridať filter</span>
            </div>

            <div className="flex min-h-0 flex-1 gap-1.5 px-1 pb-2 @[420px]:px-1.5 @[570px]:gap-2 @[570px]:px-3">
              {/* Group tree */}
              <div className="hidden w-[152px] flex-none flex-col @[570px]:w-[166px] border border-[#D9DDE0] bg-white @[500px]:flex">
                <div className="flex h-7 items-center justify-between border-b border-[#E3E6E8] bg-[#F4F5F6] px-2.5 font-semibold text-[#3B454B]">
                  Skupiny
                  <Icon className="size-3 text-[#7A858C]">{NAV_PATHS.settings}</Icon>
                </div>
                <div className="py-1">
                  {GROUPS.map((group) => (
                    <div
                      key={group.label}
                      className={`flex h-[26px] items-center gap-[5px] pr-2 whitespace-nowrap ${
                        group.depth === 1 ? "pl-[14px]" : "pl-2"
                      } ${group.selected ? "bg-[#DDF1F3] text-[#00707A]" : ""}`}
                    >
                      {group.depth === 0 && <Caret open={group.expanded} />}
                      <svg
                        viewBox="0 0 16 14"
                        className="size-[13px] flex-none"
                        fill="none"
                        stroke={group.dynamic ? TEAL : "#7A858C"}
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      >
                        <path d="M1.5 3h4.5l1.5 1.8h7v7.7h-13z" strokeDasharray={group.dynamic ? "2 1.4" : undefined} />
                      </svg>
                      <span className="min-w-0 truncate">{group.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex h-7 items-center justify-between border-t border-[#E3E6E8] bg-[#F4F5F6] px-2.5 font-semibold text-[#3B454B]">
                  Značky
                  <Caret />
                </div>
              </div>

              {/* Device table */}
              <div className="relative flex min-w-0 flex-1 flex-col border border-[#D9DDE0] bg-white">
                <span className="absolute top-7 right-0 bottom-0 w-[7px] border-l border-[#E3E6E8] bg-[#F4F5F6]">
                  <span className="absolute inset-x-px top-px h-[45%] rounded-full bg-[#BCC3C8]" />
                </span>
                <div
                  className={`${GRID} h-7 border-r-[7px] border-b border-[#DADEE1] border-r-[#F4F5F6] bg-[#F4F5F6] font-semibold text-[#3B454B]`}
                >
                  <Checkbox />
                  <span />
                  <span className="flex min-w-0 items-center gap-1">
                    <span className="truncate">Názov počítača</span>
                    <svg viewBox="0 0 8 8" className="hidden size-[7px] flex-none @[570px]:block" fill="#6B767D">
                      <path d="M4 1.5L7.5 6h-7z" />
                    </svg>
                  </span>
                  <span className={`${DATE_COL} truncate`}>Naposledy pripojené</span>
                  <span className="hidden @[660px]:block">Upozornenia</span>
                  <span className="hidden truncate @[760px]:block">Názov OS</span>
                </div>
                {/* Fixed-height body: the last row is cut off like a real scrolled list. */}
                <div className="h-[223px] overflow-hidden">
                  {DEVICES.map((device, index) => (
                    <div
                      key={device.name}
                      className={`${GRID} mr-[7px] h-[29px] border-b border-[#E6E9EB] @[420px]:h-[26px] ${index === 0 ? "bg-[#E3F3F5]" : ""}`}
                    >
                      <Checkbox checked={index === 0} />
                      <DeviceIcon kind={device.kind} status={device.status} />
                      <span className="truncate text-[#1F272C]">{device.name}</span>
                      <span
                        className={`${DATE_COL} flex items-center gap-1 whitespace-nowrap tabular-nums text-[#4A555C] @[420px]:gap-1.5`}
                      >
                        <span className={`size-1.5 flex-none rounded-full ${device.online ? "bg-[#7AB800]" : "bg-transparent"}`} />
                        {device.lastConnected}
                        <span className="-ml-1 hidden @[420px]:-ml-1.5 @[570px]:inline">:{device.sec}</span>
                      </span>
                      <span
                        className={`hidden tabular-nums @[660px]:block ${device.alerts ? "font-semibold text-[#C98A00]" : "text-[#8A949A]"}`}
                      >
                        {device.alerts}
                      </span>
                      <span className="hidden truncate text-[#4A555C] @[760px]:block">{device.os}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="flex items-center gap-1.5 border-t border-[#D3D8DC] bg-[#F7F8F9] px-1.5 py-[7px] @[420px]:gap-2 @[420px]:px-2.5 @[570px]:px-3">
              <span className={`${BTN} bg-[#0096A1] text-white`}>Pridať zariadenie</span>
              <span className={`${BTN} border border-[#0096A1] bg-white text-[#00838D]`}>
                Počítač
                <Caret open light />
              </span>
              <span className={`${BTN} hidden border border-[#B4BCC2] bg-white text-[#4A555C] @[420px]:flex`}>Značky</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
