import type { ReactNode } from "react";

/**
 * Decorative illustration for the Sophos card: a crop of the Sophos Firewall
 * web admin "Control center" (English, as the real console). Drawn in code,
 * no vendor artwork. aria-hidden.
 */

interface NavGroup {
  label: string;
  items: readonly string[];
}

const NAV: readonly NavGroup[] = [
  {
    label: "Monitor & analyze",
    items: ["Control center", "Current activities", "Reports", "Zero-day protection", "Diagnostics"],
  },
  {
    label: "Protect",
    items: ["Rules and policies", "Intrusion prevention", "Web", "Applications", "Wireless", "Email", "Web server"],
  },
  {
    label: "Configure",
    items: ["Remote access VPN", "Site-to-site VPN", "Network", "Routing", "Authentication"],
  },
];

type StatusGlyph = "performance" | "services" | "interfaces" | "vpn";

const SYSTEM_STATUS: readonly { label: string; glyph: StatusGlyph }[] = [
  { label: "Performance", glyph: "performance" },
  { label: "Services", glyph: "services" },
  { label: "Interfaces", glyph: "interfaces" },
  { label: "VPN", glyph: "vpn" },
];

interface Gauge {
  label: string;
  value: string;
  /** Heights 0-16 of the sparkline, oldest first. */
  points: readonly number[];
}

const GAUGES: readonly Gauge[] = [
  { label: "CPU", value: "6%", points: [3, 4, 3, 6, 4, 5, 9, 5, 4, 6, 4, 5] },
  { label: "Memory", value: "38%", points: [9, 9, 10, 10, 9, 10, 10, 11, 10, 10, 11, 10] },
  { label: "Bandwidth", value: "14.2 Mbps", points: [2, 5, 4, 8, 12, 7, 9, 13, 8, 6, 10, 7] },
  { label: "Sessions", value: "284", points: [5, 6, 6, 8, 9, 8, 10, 11, 9, 8, 9, 8] },
];

/** Web activity over the last 24 hours (heights 0-40). */
const WEB_ACTIVITY: readonly number[] = [
  4, 3, 3, 2, 3, 4, 9, 18, 27, 31, 29, 33, 24, 28, 34, 30, 26, 21, 12, 9, 7, 6, 5, 4,
];

const APP_CATEGORIES: readonly { name: string; value: string; share: number }[] = [
  { name: "Infrastructure", value: "2.1 GB", share: 100 },
  { name: "General Internet", value: "1.4 GB", share: 67 },
  { name: "Software Update", value: "890 MB", share: 42 },
  { name: "Conferencing", value: "640 MB", share: 30 },
  { name: "Storage and Backup", value: "410 MB", share: 20 },
];

const HEARTBEAT: readonly { count: number; label: string; color: string }[] = [
  { count: 0, label: "At risk", color: "#D9363E" },
  { count: 0, label: "Missing", color: "#D9363E" },
  { count: 0, label: "Warning", color: "#E8A317" },
  { count: 14, label: "Connected", color: "#2E9E5B" },
];

const DEVICE_COUNTS: readonly { label: string; value: string }[] = [
  { label: "Wireless APs", value: "2 / 0" },
  { label: "Connected remote users", value: "3" },
  { label: "Live users", value: "17" },
];

const RULE_TYPES: readonly { count: number; label: string; color: string }[] = [
  { count: 0, label: "WAF", color: "#8E5BD0" },
  { count: 4, label: "User", color: "#1C7ED6" },
  { count: 12, label: "Network", color: "#2E9E5B" },
];

const RULE_STATES: readonly { count: number; label: string }[] = [
  { count: 1, label: "Unused" },
  { count: 0, label: "Disabled" },
  { count: 0, label: "Changed" },
  { count: 0, label: "New" },
];

const GREEN = "#2E9E5B";
const FROM_MID = "hidden @[470px]:flex";
const FROM_WIDE = "hidden @[600px]:flex";

function linePath(points: readonly number[], width: number, height: number): string {
  const step = width / (points.length - 1);
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${(index * step).toFixed(1)} ${(height - point).toFixed(1)}`)
    .join(" ");
}

function Sparkline({ points }: { points: readonly number[] }) {
  return (
    <svg viewBox="0 0 66 18" preserveAspectRatio="none" className="h-[18px] w-full" fill="none">
      <path d="M0 17.5h66" stroke="#DDE3EA" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <path
        d={linePath(points, 66, 17)}
        stroke="#1C7ED6"
        strokeWidth={1.3}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** White pictogram inside the round green status badge of the System widget. */
function StatusBadge({ glyph }: { glyph: StatusGlyph }) {
  const stroke = { stroke: "#FFFFFF", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 30 30" className="size-[28px] flex-none @[320px]:size-[30px]" fill="none">
      <circle cx="15" cy="15" r="14.5" fill={GREEN} />
      {glyph === "performance" ? (
        <path d="M8 19a7.5 7.5 0 1 1 14 0M15 17l3.6-5.4" {...stroke} />
      ) : null}
      {glyph === "services" ? (
        <>
          <circle cx="15" cy="15" r="2.6" {...stroke} />
          <path d="M15 8v2.2M15 19.8V22M8 15h2.2M19.8 15H22M10.1 10.1l1.5 1.5M18.4 18.4l1.5 1.5M19.9 10.1l-1.5 1.5M11.6 18.4l-1.5 1.5" {...stroke} />
        </>
      ) : null}
      {glyph === "interfaces" ? (
        <path d="M9.5 10.5h11v7.5h-2.8v2h-5.4v-2H9.5zM12.6 10.5v2.6M15 10.5v2.6M17.4 10.5v2.6" {...stroke} />
      ) : null}
      {glyph === "vpn" ? (
        <>
          <rect x="10" y="14" width="10" height="7.5" rx="1.2" {...stroke} />
          <path d="M12.2 14v-2.2a2.8 2.8 0 0 1 5.6 0V14" {...stroke} />
        </>
      ) : null}
    </svg>
  );
}

interface WidgetProps {
  title: string;
  children: ReactNode;
  className?: string;
}

function Widget({ title, children, className = "" }: WidgetProps) {
  return (
    <div className={`min-w-0 rounded-[3px] border border-[#D3DAE2] bg-white ${className}`}>
      <div className="border-b border-[#E7EBF0] px-2.5 py-[5px] font-semibold text-[#22303F]">{title}</div>
      <div className="px-2.5 pt-2 pb-2.5">{children}</div>
    </div>
  );
}

function SystemWidget() {
  return (
    <Widget title="System">
      <div className="grid grid-cols-4 gap-1">
        {SYSTEM_STATUS.map((status) => (
          <span key={status.label} className="flex min-w-0 flex-col items-center gap-1">
            <StatusBadge glyph={status.glyph} />
            <span className="text-[11px] whitespace-nowrap text-[#46525F]">{status.label}</span>
          </span>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#EEF1F4] pt-2">
        {GAUGES.map((gauge) => (
          <span key={gauge.label} className="min-w-0">
            <span className="flex items-baseline justify-between gap-1">
              <span className="text-[#6B7785]">{gauge.label}</span>
              <span className="truncate font-semibold text-[#22303F]">{gauge.value}</span>
            </span>
            <Sparkline points={gauge.points} />
          </span>
        ))}
      </div>
      <p className="mt-2 truncate text-[#6B7785]">
        Running for <span className="text-[#22303F]">41 day(s), 6 hour(s)</span>
      </p>
    </Widget>
  );
}

function RulesWidget() {
  const total = RULE_TYPES.reduce((sum, type) => sum + type.count, 0);
  return (
    <Widget title="Active firewall rules">
      <div className="flex h-[9px] overflow-hidden rounded-[2px] bg-[#E7EBF0]">
        {RULE_TYPES.filter((type) => type.count > 0).map((type) => (
          <span key={type.label} style={{ flexGrow: type.count, backgroundColor: type.color }} />
        ))}
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1">
        {[...RULE_TYPES, { count: total, label: "Scanned", color: "#5C6976" }].map((type) => (
          <span key={type.label} className="min-w-0">
            <span className="block text-[17px] leading-[1.15] font-semibold" style={{ color: type.color }}>
              {type.count}
            </span>
            <span className="block truncate text-[#6B7785]">{type.label}</span>
          </span>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 border-t border-[#EEF1F4] pt-1.5 text-[#46525F]">
        {RULE_STATES.map((state) => (
          <span key={state.label} className="whitespace-nowrap">
            <span className="font-semibold text-[#22303F]">{state.count}</span> {state.label}
          </span>
        ))}
      </div>
    </Widget>
  );
}

function TrafficWidget() {
  const line = linePath(WEB_ACTIVITY, 230, 44);
  return (
    <Widget title="Traffic insight">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[#46525F]">Web activity</span>
        <span className="whitespace-nowrap text-[#6B7785]">
          <span className="font-semibold text-[#22303F]">684 MB</span> max |{" "}
          <span className="font-semibold text-[#22303F]">212 MB</span> avg
        </span>
      </div>
      <svg viewBox="0 0 230 46" preserveAspectRatio="none" className="mt-1 h-[46px] w-full" fill="none">
        <path d="M0 15.5h230M0 30.5h230" stroke="#EEF1F4" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <path d={`${line} L230 46 L0 46 Z`} fill="#D7E9FB" />
        <path d={line} stroke="#1C7ED6" strokeWidth={1.4} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path d="M0 45.5h230" stroke="#C9D2DC" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="mt-2 border-t border-[#EEF1F4] pt-1.5 text-[#46525F]">Allowed app categories</p>
      <div className="mt-1 grid gap-[5px]">
        {APP_CATEGORIES.map((category) => (
          <span key={category.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] items-center gap-2">
            <span className="truncate text-[#22303F]">{category.name}</span>
            <span className="h-[7px] rounded-[1px] bg-[#EEF1F4]">
              <span className="block h-full rounded-[1px] bg-[#1C7ED6]" style={{ width: `${category.share}%` }} />
            </span>
            <span className="w-[46px] text-right whitespace-nowrap text-[#46525F]">{category.value}</span>
          </span>
        ))}
      </div>
    </Widget>
  );
}

function InsightsWidget() {
  return (
    <Widget title="User & device insights">
      <p className="text-[#46525F]">Security Heartbeat</p>
      <div className="mt-1 grid grid-cols-4 gap-1">
        {HEARTBEAT.map((status) => (
          <span key={status.label} className="min-w-0">
            <span className="flex items-center gap-1 text-[17px] leading-[1.15] font-semibold text-[#22303F]">
              <span className="size-[8px] flex-none rounded-full" style={{ backgroundColor: status.color }} />
              {status.count}
            </span>
            <span className="block truncate text-[#6B7785]">{status.label}</span>
          </span>
        ))}
      </div>
      <div className="mt-2 grid gap-[3px] border-t border-[#EEF1F4] pt-1.5">
        {DEVICE_COUNTS.map((item) => (
          <span key={item.label} className="flex justify-between gap-2">
            <span className="truncate text-[#46525F]">{item.label}</span>
            <span className="font-semibold whitespace-nowrap text-[#22303F]">{item.value}</span>
          </span>
        ))}
      </div>
    </Widget>
  );
}

/** Sophos Firewall web admin: Control center, cropped like a screenshot. */
export function SophosMock() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      className="skip-offscreen @container flex min-h-[380px] min-w-0 max-w-[740px] flex-[4_1_280px] overflow-hidden rounded-2xl border border-[#C5CDD7] bg-[#EDF0F4] text-left"
    >
      <div className="flex min-w-0 flex-1 [font-family:'Segoe_UI',Roboto,Arial,Helvetica,sans-serif] text-[11px] leading-[16px] text-[#22303F] @[320px]:text-[12px] @[320px]:leading-[17px]">
        {/* The menu is absolutely positioned so that it is cropped and never sets the card height. */}
        <div className={`${FROM_WIDE} relative w-[146px] flex-none bg-[#17263A] text-[#C6D0DC]`}>
          <div className="absolute inset-0 overflow-hidden">
            <div className="border-b border-white/10 px-3 py-[9px]">
              <span className="block text-[13px] leading-[17px] font-semibold tracking-[0.01em] text-white">
                Sophos Firewall
              </span>
              <span className="block text-[11px] leading-[15px] text-[#8FA0B4]">XGS 116</span>
            </div>
            {NAV.map((group) => (
              <div key={group.label} className="pt-2">
                <span className="block px-3 pb-[3px] text-[11px] leading-[14px] font-semibold tracking-[0.03em] whitespace-nowrap text-[#7B8DA3] uppercase">
                  {group.label}
                </span>
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`block truncate px-3 py-[3px] ${
                      item === "Control center" ? "bg-[#0B63CE] font-semibold text-white" : ""
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-[#D3DAE2] bg-white px-3 py-[7px]">
            <span className="min-w-0 flex-1 truncate text-[17px] leading-6 font-light text-[#17263A] @[430px]:text-[20px]">
              Control center
            </span>
            <span className={`${FROM_WIDE} flex-none text-[#0B63CE]`}>How-to guides</span>
            <span className={`${FROM_MID} flex-none text-[#0B63CE]`}>Log viewer</span>
            <span className={`${FROM_MID} flex-none text-[#0B63CE]`}>Help</span>
            <span className="flex flex-none items-center gap-[5px]">
              admin
              <svg viewBox="0 0 8 8" className="size-[7px]" fill="#22303F">
                <path d="M.5 2h7L4 6.5z" />
              </svg>
            </span>
          </div>

          {/* Zero flex-basis: the widgets fill the card height and are cropped, they never set it. */}
          <div className="min-h-0 flex-[1_1_0] overflow-hidden">
            <div className="grid grid-cols-1 items-start gap-[7px] p-[7px] @[470px]:grid-cols-2">
              <div className="grid min-w-0 gap-[7px]">
                <SystemWidget />
                <RulesWidget />
              </div>
              <div className="grid min-w-0 gap-[7px]">
                <TrafficWidget />
                <InsightsWidget />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
