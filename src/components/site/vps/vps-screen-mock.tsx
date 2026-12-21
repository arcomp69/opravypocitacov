import { Fragment } from "react";
import type { ReactNode } from "react";

/**
 * Decorative remote-desktop session shown next to the price table. Every name,
 * invoice and figure is made up. The three plan states are all rendered; the
 * stylesheet shows the one selected on VpsPlanScope (`data-plan`).
 */

type PlanTriple = readonly [string, string, string];

interface PlanUsage {
  host: string;
  name: string;
  cores: string;
  ram: string;
  disk: string;
  cpuLoad: string;
  ramUsed: string;
  diskUsed: string;
  logins: string;
}

const PLAN_USAGE: readonly [PlanUsage, PlanUsage, PlanUsage] = [
  {
    host: "uctovnictvo-01",
    name: "Jednoosobové účtovníctvo",
    cores: "6 jadier",
    ram: "8 GB RAM",
    disk: "150 GB SSD",
    cpuLoad: "7 %",
    ramUsed: "3,4 GB",
    diskUsed: "38 GB",
    logins: "ucto1",
  },
  {
    host: "kancelaria-01",
    name: "Malá účtovná kancelária",
    cores: "8 jadier",
    ram: "16 GB RAM",
    disk: "300 GB SSD",
    cpuLoad: "11 %",
    ramUsed: "6,2 GB",
    diskUsed: "84 GB",
    logins: "ucto1, ucto2",
  },
  {
    host: "uctaren-01",
    name: "Väčšia účtovná kancelária",
    cores: "16 jadier",
    ram: "32 GB RAM",
    disk: "600 GB SSD",
    cpuLoad: "14 %",
    ramUsed: "13,8 GB",
    diskUsed: "212 GB",
    logins: "ucto1 až ucto5",
  },
];

function pick(key: keyof PlanUsage): PlanTriple {
  return [PLAN_USAGE[0][key], PLAN_USAGE[1][key], PLAN_USAGE[2][key]];
}

type InvoiceStatus = "paid" | "open" | "overdue";

interface Invoice {
  number: string;
  customer: string;
  due: string;
  amount: string;
  status: InvoiceStatus;
  selected?: boolean;
}

const STATUS_LABEL: Record<InvoiceStatus, string> = {
  paid: "Uhradená",
  open: "Neuhradená",
  overdue: "Po splatnosti",
};

const STATUS_CLASS: Record<InvoiceStatus, string> = {
  paid: "vx-st",
  open: "vx-st vx-st-w",
  overdue: "vx-st vx-st-r",
};

const INVOICES: readonly Invoice[] = [
  { number: "20260412", customer: "Firma Alfa", due: "01. 01. 2027", amount: "1 248,00 €", status: "open" },
  { number: "20260411", customer: "Firma Beta", due: "31. 12. 2026", amount: "396,50 €", status: "open", selected: true },
  { number: "20260410", customer: "Firma Gama", due: "29. 12. 2026", amount: "2 870,00 €", status: "paid" },
  { number: "20260409", customer: "Firma Delta", due: "26. 12. 2026", amount: "154,80 €", status: "paid" },
  { number: "20260408", customer: "Firma Kappa", due: "24. 12. 2026", amount: "3 610,00 €", status: "paid" },
  { number: "20260407", customer: "Firma Alfa", due: "19. 12. 2026", amount: "720,00 €", status: "overdue" },
  { number: "20260406", customer: "Firma Omega", due: "17. 12. 2026", amount: "1 092,40 €", status: "paid" },
  { number: "20260405", customer: "Firma Sigma", due: "15. 12. 2026", amount: "468,00 €", status: "paid" },
  { number: "20260404", customer: "Firma Beta", due: "12. 12. 2026", amount: "2 215,00 €", status: "paid" },
  { number: "20260403", customer: "Firma Lambda", due: "10. 12. 2026", amount: "936,00 €", status: "paid" },
  { number: "20260402", customer: "Firma Gama", due: "08. 12. 2026", amount: "1 480,00 €", status: "paid" },
  { number: "20260401", customer: "Firma Delta", due: "05. 12. 2026", amount: "612,00 €", status: "paid" },
  { number: "20260400", customer: "Firma Omega", due: "03. 12. 2026", amount: "2 048,50 €", status: "paid" },
  { number: "20260399", customer: "Firma Kappa", due: "01. 12. 2026", amount: "385,00 €", status: "paid" },
  { number: "20260398", customer: "Firma Sigma", due: "28. 11. 2026", amount: "1 760,00 €", status: "paid" },
];

const DESKTOP_ICONS: readonly { label: string; tile: string; icon: string }[] = [
  { label: "Účtovníctvo", tile: "vx-tile-a", icon: "doc" },
  { label: "Doklady", tile: "vx-tile-b", icon: "folder" },
  { label: "Výkon", tile: "vx-tile-d", icon: "chart" },
  { label: "Kôš", tile: "vx-tile-c", icon: "bin" },
];

const MENU: readonly string[] = ["Súbor", "Evidencia", "Doklady", "Banka", "Zostavy", "Nástroje", "Pomocník"];

const NAV: readonly { heading: string; items: readonly string[] }[] = [
  { heading: "Fakturácia", items: ["Vydané faktúry", "Prijaté faktúry", "Zálohové faktúry"] },
  { heading: "Financie", items: ["Banka", "Pokladňa", "Účtovný denník"] },
  { heading: "Evidencia", items: ["Adresár", "Sklad", "Majetok", "Mzdy"] },
];

/** Hidden SVG sprite with the icons of the screen. Render once per page. */
export function VpsSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <symbol id="vx-i-min" viewBox="0 0 16 16"><path d="M4 8.5h8" /></symbol>
        <symbol id="vx-i-max" viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="7" /></symbol>
        <symbol id="vx-i-x" viewBox="0 0 16 16"><path d="m4.5 4.5 7 7m0-7-7 7" /></symbol>
        <symbol id="vx-i-pin" viewBox="0 0 16 16"><path d="M6 2h4l-.5 4 2 2.6h-7L6.5 6 6 2Zm2 6.6V14" /></symbol>
        <symbol id="vx-i-bars" viewBox="0 0 16 16"><path d="M3 13v-2m3.3 2V9m3.3 4V6.5M13 13V3.5" strokeWidth="1.8" /></symbol>
        <symbol id="vx-i-doc" viewBox="0 0 16 16"><path d="M4 2h5.5L12 4.5V14H4V2Zm2 5h4M6 9.5h4M6 12h2.5" /></symbol>
        <symbol id="vx-i-folder" viewBox="0 0 16 16"><path d="M2 4h4.2l1.3 1.6H14V12.5H2V4Z" /></symbol>
        <symbol id="vx-i-bin" viewBox="0 0 16 16"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.3 4.5l.6 9h6.2l.6-9M6.8 7v4m2.4-4v4" /></symbol>
        <symbol id="vx-i-plus" viewBox="0 0 16 16"><path d="M8 3.5v9M3.5 8h9" /></symbol>
        <symbol id="vx-i-edit" viewBox="0 0 16 16"><path d="m3 13 .6-2.8L10.8 3l2.2 2.2-7.2 7.2L3 13Z" /></symbol>
        <symbol id="vx-i-print" viewBox="0 0 16 16"><path d="M4.5 6V2.5h7V6M4.5 11.5H2.5V6h11v5.5h-2M4.5 9.5h7v4h-7v-4Z" /></symbol>
        <symbol id="vx-i-out" viewBox="0 0 16 16"><path d="M8 2.5v7.5m0 0L5 7m3 3 3-3M3 12.5h10" /></symbol>
        <symbol id="vx-i-find" viewBox="0 0 16 16"><path d="M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm3.3-1.2L13.5 13.5" /></symbol>
        <symbol id="vx-i-srv" viewBox="0 0 16 16"><path d="M2.5 3h11v4h-11V3Zm0 6h11v4h-11V9Zm2.3-4h.01m-.01 6h.01M8 5h3.5M8 11h3.5" /></symbol>
        <symbol id="vx-i-chart" viewBox="0 0 16 16"><path d="M2.5 13.5h11M4 11V8m3 3V4.5M10 11V6.5m3 4.5V9" /></symbol>
        <symbol id="vx-i-menu" viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="2" /><path d="M3 7h10" /></symbol>
      </defs>
    </svg>
  );
}

function Ico({ name }: { name: string }) {
  return (
    <svg>
      <use href={`#vx-i-${name}`} />
    </svg>
  );
}

/** The same text for each of the three plans; the stylesheet shows one. */
function ByPlan({ values }: { values: PlanTriple }) {
  return (
    <>
      <span className="vx-p1">{values[0]}</span>
      <span className="vx-p2">{values[1]}</span>
      <span className="vx-p3">{values[2]}</span>
    </>
  );
}

function Tile({ tile, icon }: { tile: string; icon: string }) {
  return (
    <i className={`vx-tile ${tile}`}>
      <Ico name={icon} />
    </i>
  );
}

interface MeterProps {
  label: string;
  value: PlanTriple;
  /** Sparkline or bar between the value and the reading. */
  graphic: ReactNode;
  reading: PlanTriple;
}

function Meter({ label, value, graphic, reading }: MeterProps) {
  return (
    <div className="vx-meter">
      <span>{label}</span>
      <b>
        <ByPlan values={value} />
      </b>
      {graphic}
      <i>
        <ByPlan values={reading} />
      </i>
    </div>
  );
}

function InvoiceWindow() {
  return (
    <div className="vx-win vx-app">
      <div className="vx-tb">
        <i className="vx-tb-ic vx-tile-a"><Ico name="doc" /></i>
        <b>Účtovníctvo 2026 – Vydané faktúry</b>
        <span className="vx-ctl">
          <i><Ico name="min" /></i>
          <i><Ico name="max" /></i>
          <i><Ico name="x" /></i>
        </span>
      </div>
      <div className="vx-menu">
        {MENU.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="vx-tools">
        <span className="vx-tool vx-tool-pri"><Ico name="plus" /><span>Nová faktúra</span></span>
        <span className="vx-tool"><Ico name="edit" /><span>Upraviť</span></span>
        <span className="vx-tool"><Ico name="print" /><span>Tlač</span></span>
        <span className="vx-tool vx-tool-x"><Ico name="out" /><span>Export</span></span>
        <span className="vx-find"><Ico name="find" /><span>Hľadať doklad</span></span>
      </div>
      <div className="vx-body">
        <div className="vx-nav">
          {NAV.map((group, groupIndex) => (
            <Fragment key={group.heading}>
              <em>{group.heading}</em>
              {group.items.map((item, itemIndex) => (
                <span key={item} className={groupIndex === 0 && itemIndex === 0 ? "vx-on" : undefined}>
                  {item}
                </span>
              ))}
            </Fragment>
          ))}
        </div>
        <div className="vx-grid">
          <div className="vx-row vx-row-h">
            <span>Číslo</span>
            <span>Odberateľ</span>
            <span className="vx-d">Splatnosť</span>
            <span className="vx-num">Suma</span>
            <span>Stav</span>
          </div>
          {INVOICES.map((invoice) => (
            <div key={invoice.number} className={`vx-row${invoice.selected ? " vx-row-sel" : ""}`}>
              <span>{invoice.number}</span>
              <span>{invoice.customer}</span>
              <span className="vx-d">{invoice.due}</span>
              <span className="vx-num">{invoice.amount}</span>
              <span className={STATUS_CLASS[invoice.status]}>{STATUS_LABEL[invoice.status]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="vx-sb">
        <span>Doklady: 412 · Označené: 1</span>
        <span>Používateľ: ucto1</span>
      </div>
    </div>
  );
}

function PerformanceWindow() {
  return (
    <div className="vx-win vx-perf">
      <div className="vx-tb">
        <i className="vx-tb-ic vx-tile-d"><Ico name="chart" /></i>
        <b>Výkon servera</b>
        <span className="vx-ctl">
          <i><Ico name="min" /></i>
          <i><Ico name="x" /></i>
        </span>
      </div>
      <div className="vx-perf-b">
        <div className="vx-srv">
          <i className="vx-srv-ic"><Ico name="srv" /></i>
          <div>
            <strong><ByPlan values={pick("host")} /></strong>
            <small><ByPlan values={pick("name")} /></small>
          </div>
          <span className="vx-run">Beží</span>
        </div>
        <Meter
          label="Procesor"
          value={pick("cores")}
          graphic={
            <svg className="vx-spark" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path
                d="M0 15l8-2 7 3 8-6 7 4 8-1 7-5 8 6 8-3 7 2 8-7 8 5 8-2 8 3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          }
          reading={pick("cpuLoad")}
        />
        <Meter
          label="Pamäť"
          value={pick("ram")}
          graphic={<span className="vx-bar vx-bar-ram" />}
          reading={pick("ramUsed")}
        />
        <Meter
          label="Disk"
          value={pick("disk")}
          graphic={<span className="vx-bar vx-bar-disk" />}
          reading={pick("diskUsed")}
        />
        <div className="vx-perf-f">
          <span>
            Prihlásení: <ByPlan values={pick("logins")} />
          </span>
          <span>Záloha: dnes 02:10</span>
        </div>
      </div>
    </div>
  );
}

/** Decorative remote-desktop screen; hidden from assistive technology and snippets. */
export function VpsScreenMock() {
  return (
    <div className="vx-stage" aria-hidden="true" data-nosnippet="">
      <div className="vx-screen">
        <div className="vx-conn">
          <Ico name="pin" />
          <Ico name="bars" />
          <span className="vx-conn-host">
            <ByPlan values={pick("host")} />
            .firma.example
          </span>
          <i className="vx-conn-btn"><Ico name="min" /></i>
          <i className="vx-conn-btn"><Ico name="max" /></i>
          <i className="vx-conn-btn"><Ico name="x" /></i>
        </div>

        <ul className="vx-icons">
          {DESKTOP_ICONS.map((item) => (
            <li key={item.label}>
              <Tile tile={item.tile} icon={item.icon} />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>

        <InvoiceWindow />
        <PerformanceWindow />

        <div className="vx-task">
          <i className="vx-start"><Ico name="menu" /></i>
          <span className="vx-tsearch"><Ico name="find" /><span>Hľadať</span></span>
          <i className="vx-tapp"><Tile tile="vx-tile-a" icon="doc" /></i>
          <i className="vx-tapp"><Tile tile="vx-tile-d" icon="chart" /></i>
          <span className="vx-tray">
            <Ico name="bars" />
            <span className="vx-clock">
              <span>9:41</span>
              <span>21. 12. 2026</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
