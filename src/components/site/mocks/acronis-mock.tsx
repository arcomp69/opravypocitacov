/**
 * Acronis Cyber Protect Cloud: a hand-drawn crop of the console,
 * Devices > All devices with the protection plan panel of one server open.
 * Illustration only (no vendor assets), so the root is aria-hidden.
 * Labels are English, as in the console technicians use (a Slovak UI is not confirmed).
 */
import type { ReactNode } from "react";

type DeviceKind = "server" | "workstation" | "cloud";

interface Device {
  name: string;
  kind: DeviceKind;
  lastBackup: string;
  selected?: boolean;
}

const DEVICES: readonly Device[] = [
  { name: "firma.example", kind: "cloud", lastBackup: "Dec 17, 11:30 PM" },
  { name: "NB-KONATEL", kind: "workstation", lastBackup: "Dec 17, 12:31 PM" },
  { name: "NB-OBCHOD1", kind: "workstation", lastBackup: "Dec 17, 12:34 PM" },
  { name: "NB-OBCHOD2", kind: "workstation", lastBackup: "Dec 16, 12:30 PM" },
  { name: "PC-SKLAD", kind: "workstation", lastBackup: "Dec 17, 12:30 PM" },
  { name: "PC-UCTAREN", kind: "workstation", lastBackup: "Dec 17, 12:32 PM" },
  { name: "SRV-SUBORY", kind: "server", lastBackup: "Dec 17, 10:14 PM", selected: true },
  { name: "SRV-UCTO", kind: "server", lastBackup: "Dec 17, 10:41 PM" },
  { name: "SRV-HV01", kind: "server", lastBackup: "Dec 17, 11:02 PM" },
];

interface PlanModule {
  title: string;
  summary: string;
  enabled: boolean;
}

const PLAN_MODULES: readonly PlanModule[] = [
  {
    title: "Backup",
    summary: "Entire machine to Cloud storage, Monday to Friday at 10:00 PM (Always incremental)",
    enabled: true,
  },
  {
    title: "Disaster recovery",
    summary: "Recovery server: auto, Cloud network infrastructure: auto",
    enabled: true,
  },
  {
    title: "Antivirus & Antimalware protection",
    summary: "Self-protection on, Real-time protection on",
    enabled: true,
  },
  { title: "URL filtering", summary: "0 denied, 44 allowed", enabled: false },
];

type NavIcon = "monitoring" | "devices" | "management" | "recovery" | "email" | "software";

interface NavSection {
  label: string;
  icon: NavIcon;
  items?: readonly { label: string; active?: boolean }[];
}

/** Section order as in the real console; the alert badge is left out so the nav stays calm. */
const NAV: readonly NavSection[] = [
  { label: "MONITORING", icon: "monitoring" },
  {
    label: "DEVICES",
    icon: "devices",
    items: [{ label: "All devices", active: true }, { label: "Hyper-V" }, { label: "Microsoft 365" }],
  },
  { label: "MANAGEMENT", icon: "management" },
  { label: "SOFTWARE MANAGEMENT", icon: "software" },
  { label: "DISASTER RECOVERY", icon: "recovery" },
  { label: "EMAIL SECURITY", icon: "email" },
];

/** Narrow humanist UI stack (the console uses an Open Sans-like face), instead of the site font. */
const CONSOLE_FONT = '"Segoe UI", "Open Sans", Roboto, "Helvetica Neue", Arial, sans-serif';

const NAV_ICON_PATHS: Record<NavIcon, ReactNode> = {
  monitoring: (
    <>
      <path d="M3.5 15.5a8.5 8.5 0 1 1 17 0" />
      <path d="M12 15.5l4-5" />
      <path d="M2.5 18.5h19" />
    </>
  ),
  devices: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="1" />
      <path d="M8.5 20h7M12 16.5V20" />
    </>
  ),
  management: (
    <>
      <rect x="8" y="3.5" width="12.5" height="12.5" rx="1" />
      <path d="M8 8H4.5a1 1 0 0 0-1 1v10.5a1 1 0 0 0 1 1H15a1 1 0 0 0 1-1V16" />
    </>
  ),
  recovery: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M13 6.5l-4 6h3.2l-1.2 5 4-6h-3.2z" />
    </>
  ),
  software: (
    <>
      <path d="M8 4.500H4a1 1 0 0 0-1 1V19a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5.500a1 1 0 0 0-1-1h-4" />
      <path d="M12 3v11M8.5 10.500L12 14l3.5-3.5" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="M3.5 6l8.5 7 8.5-7M3.5 18l6-6M20.5 18l-6-6" />
    </>
  ),
};

function NavGlyph({ icon, className }: { icon: NavIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {NAV_ICON_PATHS[icon]}
    </svg>
  );
}

/** Blue square device-type icon of the device table. */
function DeviceGlyph({ kind }: { kind: DeviceKind }) {
  return (
    <svg viewBox="0 0 20 20" className="size-[16px] shrink-0 @min-[560px]:size-[18px]" fill="none">
      <rect width="20" height="20" rx="2.5" fill="#2668C5" />
      <g stroke="#fff" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
        {kind === "server" && <path d="M5.5 5h9v4h-9zM5.5 11h9v4h-9zM7.5 7h.01M7.5 13h.01" />}
        {kind === "workstation" && <path d="M4.5 5.500h11v7h-11zM8 15.500h4M10 12.500v3" />}
        {kind === "cloud" && (
          <path d="M7 14a2.7 2.7 0 0 1-.3-5.4 3.6 3.6 0 0 1 6.9.6A2.4 2.4 0 0 1 13.4 14z" />
        )}
      </g>
    </svg>
  );
}

function OkDot({ className = "size-[14px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`shrink-0 ${className}`}>
      <circle cx="8" cy="8" r="8" fill="#7FB800" />
      <path
        d="M4.6 8.200l2.3 2.3 4.5-4.7"
        fill="none"
        stroke="#fff"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative block h-[16px] w-[30px] shrink-0 rounded-full ${on ? "bg-[#97C11F]" : "bg-[#C3D3EC]"}`}
    >
      <span
        className={`absolute top-[2px] size-[12px] rounded-full bg-white ${on ? "right-[2px]" : "left-[2px]"}`}
      />
    </span>
  );
}

function Chevron({ muted }: { muted?: boolean }) {
  return (
    <svg
      viewBox="0 0 8 12"
      className={`h-[10px] w-[7px] shrink-0 ${muted ? "text-[#B9C9E4]" : "text-[#2668C5]"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1.5 1.500L6 6l-4.5 4.5" />
    </svg>
  );
}

function Checkbox() {
  return <span className="hidden size-[12px] rounded-[2px] border border-[#B9C9E4] bg-white @min-[560px]:block" />;
}

/** Dark navy navigation: icon rail on phones, full menu from 400px container width. */
function ConsoleNav() {
  return (
    <div className="flex w-[40px] shrink-0 flex-col bg-[#00204D] text-white @min-[400px]:w-[132px]">
      <div className="hidden px-2 pt-2.5 pb-1.5 @min-[400px]:block">
        <span className="block text-[13px] leading-[1.2] tracking-[-0.01em] whitespace-nowrap">Cyber Protect Cloud</span>
        <span className="mt-2 flex items-center gap-1.5 rounded-[3px] border border-white/20 bg-white/[0.06] px-1.5 py-[3px] text-[12px]">
          <svg viewBox="0 0 12 12" className="size-[11px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.1} strokeLinejoin="round">
            <path d="M1.5 10.500V5L6 1.500 10.500 5v5.500zM4.500 10.500v-3h3v3M4 5.200h1M7 5.200h1" />
          </svg>
          <span className="min-w-0 flex-1 truncate">Firma s.r.o.</span>
          <svg viewBox="0 0 10 6" className="h-[5px] w-[9px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <ul className="mt-2 flex flex-col @min-[400px]:mt-0.5">
        {NAV.map((section) => (
          <li key={section.label}>
            <span
              className={`flex h-[38px] items-center justify-center gap-[5px] @min-[400px]:h-[34px] @min-[400px]:justify-start @min-[400px]:pr-1 @min-[400px]:pl-2 ${
                section.items ? "bg-[#2668C5] @min-[400px]:bg-transparent" : ""
              }`}
            >
              <NavGlyph icon={section.icon} className="size-[19px] shrink-0 @min-[400px]:size-[16px]" />
              <span className="hidden text-[12px] leading-[1.15] font-bold tracking-[-0.02em] @min-[400px]:block">{section.label}</span>
            </span>
            {section.items && (
              <ul className="hidden @min-[400px]:block">
                {section.items.map((item) => (
                  <li
                    key={item.label}
                    className={`flex h-[27px] items-center pr-2 pl-[29px] text-[12px] whitespace-nowrap ${
                      item.active ? "bg-[#2668C5]" : "text-white/95"
                    }`}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const LIST_GRID =
  "grid grid-cols-[16px_80px_44px_1fr] items-center gap-x-[5px] px-1.5 @min-[560px]:grid-cols-[12px_28px_84px_44px_1fr] @min-[560px]:gap-x-1.5 @min-[560px]:px-2";

/** "All devices" table from 496px container width; the details panel covers its later columns like in the real console. */
function DeviceList() {
  return (
    <div className="hidden w-[107px] min-w-0 flex-none flex-col bg-white @min-[496px]:flex @min-[560px]:w-auto @min-[560px]:flex-1">
      <div className="flex h-[38px] shrink-0 items-center px-1.5 text-[16px] whitespace-nowrap @min-[560px]:px-2 text-[#243143]">
        All devices
      </div>
      <div className="flex h-[30px] shrink-0 items-center gap-1.5 border-y border-[#E3E9F2] bg-[#F7F9FC] px-1.5 text-[12px] @min-[560px]:px-2 font-semibold text-[#2668C5]">
        <svg viewBox="0 0 12 12" className="size-[11px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7}>
          <circle cx="5" cy="5" r="3.6" />
          <path d="M8 8l3 3" strokeLinecap="round" />
        </svg>
        Search
      </div>
      <div className={`${LIST_GRID} border-b border-[#E3E9F2] py-[6px] text-[12px] font-semibold whitespace-nowrap text-[#243143]`}>
        <Checkbox />
        <span>
          <span className="hidden @min-[560px]:inline">Type</span>
        </span>
        <span>
          Name <span className="text-[#2668C5]">↑</span>
        </span>
        <span>Status</span>
        <span>Last backup</span>
      </div>
      <ul className="text-[12px] whitespace-nowrap text-[#243143]">
        {DEVICES.map((device) => (
          <li
            key={device.name}
            className={`${LIST_GRID} h-[31px] border-b border-[#EEF2F7] ${device.selected ? "bg-[#E6EEF9]" : ""}`}
          >
            {device.selected ? <Checkbox /> : <span className="hidden @min-[560px]:block" />}
            <DeviceGlyph kind={device.kind} />
            <span className="truncate">{device.name}</span>
            <span className="flex items-center gap-1.5">
              <OkDot className="size-[13px]" />
              OK
            </span>
            <span className="text-[#56657A]">{device.lastBackup}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Icon paths of the device panel's left tab strip: protection (active), DR, recovery, details, activities. */
const PANEL_TABS: readonly string[] = [
  "M12 3l7 2.500v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V5.500zM8.800 11.800l2.400 2.400 4.200-4.600",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM13 7l-4 5.500h3L11 17l4-5.500h-3z",
  "M12 3v9M8.500 6.500L12 3l3.500 3.500M4 13l8 4 8-4M4 17l8 4 8-4",
  "M5 4h14v16H5zM8 8.500h8M8 12h8M8 15.500h5",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500V12l3 2",
];

/** Slide-over panel of the selected device with its applied protection plan. */
function PlanPanel() {
  return (
    <div className="relative flex min-w-0 flex-1 flex-col bg-[#F4F7FB] shadow-[-6px_0_14px_rgba(0,32,77,.14)] @min-[560px]:w-[300px] @min-[560px]:flex-none">
      <div className="flex h-[38px] shrink-0 items-center justify-between border-b border-[#E3E9F2] bg-white px-3">
        <span className="text-[16px] text-[#243143]">SRV-SUBORY</span>
        <svg viewBox="0 0 12 12" className="size-[11px] text-[#2668C5]" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <path d="M1 1l10 10M11 1L1 11" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-[30px] shrink-0 flex-col items-center border-r border-[#E3E9F2] bg-white text-[#2668C5] @min-[560px]:flex">
          {PANEL_TABS.map((d, index) => (
            <span key={d} className={`grid h-[34px] w-full place-items-center ${index === 0 ? "bg-[#E6EEF9]" : ""}`}>
              <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <path d={d} />
              </svg>
            </span>
          ))}
        </div>
        <div className="m-1.5 mb-0 min-w-0 flex-1 rounded-t-[3px] border border-b-0 border-[#DCE3EE] bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-[#E3E9F2] px-2 py-[6px]">
            <span className="min-w-0 truncate text-[14px] text-[#243143]">Ochrana serverov</span>
            <svg viewBox="0 0 14 4" className="h-[4px] w-[14px] shrink-0" fill="#2668C5">
              <circle cx="2" cy="2" r="1.4" />
              <circle cx="7" cy="2" r="1.4" />
              <circle cx="12" cy="2" r="1.4" />
            </svg>
          </div>
          {PLAN_MODULES.map((module) => (
            <div key={module.title} className="flex items-center gap-2 border-b border-[#E3E9F2] px-2 py-[7px]">
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[13px] leading-[1.3] font-semibold text-[#243143]">{module.title}</span>
                <span className="mt-px block truncate text-[11px] leading-[1.4] text-[#56657A] @min-[400px]:text-[12px]">
                  {module.summary}
                </span>
              </span>
              <Toggle on={module.enabled} />
              <Chevron muted={!module.enabled} />
            </div>
          ))}
          <div className="px-2 pt-2 @min-[496px]:px-1 @min-[560px]:px-2">
            <div className="flex items-center gap-[5px] rounded-[2px] border border-[#D5E4AE] bg-[#F3F8E6] px-[5px] py-[5px] text-[12px] whitespace-nowrap text-[#243143]">
              <OkDot className="size-[13px]" />
              <span className="min-w-0 truncate">Backup succeeded</span>
              <span className="ml-auto text-[11px] text-[#56657A] @min-[400px]:text-[12px]">Dec 17, 10:14 PM</span>
            </div>
            <div className="mt-[7px] w-[46%] rounded-[3px] border border-[#2668C5] py-[3px] text-center text-[12px] font-semibold text-[#2668C5]">
              Run now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AcronisMock() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      style={{ fontFamily: CONSOLE_FONT }}
      className="@container overflow-hidden rounded-2xl border border-[#D3DBE7] bg-white select-none"
    >
      <div className="skip-offscreen flex h-[380px] items-stretch overflow-hidden">
        <ConsoleNav />
        <DeviceList />
        <PlanPanel />
      </div>
    </div>
  );
}
