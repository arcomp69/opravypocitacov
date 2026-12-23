import { Fragment } from "react";
import type { ReactNode } from "react";
import { SCREEN_APPS } from "@/components/site/vps/vps-screen-apps";
import { VpsHomeDesktop } from "@/components/site/vps/vps-connect-scene";
import type { RowStatus, ScreenApp } from "@/components/site/vps/vps-screen-apps";
import { ByPlan, Ico, pick } from "@/components/site/vps/vps-screen-parts";
import type { PlanTriple } from "@/components/site/vps/vps-screen-parts";

/**
 * Decorative remote-desktop session shown next to the price table. Every name,
 * document and figure is made up. The three plan states are all rendered; the
 * stylesheet shows the one selected on VpsPlanScope (`data-plan`). Each plan
 * shows a different business program, so the screen does not read as a server
 * for accounting only. In front of the session sits the customer's own desktop
 * (VpsHomeDesktop) with the two steps that lead to it.
 */

const APP_ICONS: PlanTriple = [SCREEN_APPS[0].icon, SCREEN_APPS[1].icon, SCREEN_APPS[2].icon];
const APP_SHORTCUTS: PlanTriple = [
  SCREEN_APPS[0].shortcut,
  SCREEN_APPS[1].shortcut,
  SCREEN_APPS[2].shortcut,
];

const STATUS_CLASS: Record<RowStatus, string> = {
  ok: "vx-st",
  warn: "vx-st vx-st-w",
  bad: "vx-st vx-st-r",
};

/** Window class per plan; the stylesheet shows the one that matches `data-plan`. */
const APP_WINDOW_CLASS: PlanTriple = ["vx-w1", "vx-w2", "vx-w3"];

const DESKTOP_ICONS: readonly { label: string; tile: string; icon: string }[] = [
  { label: "Doklady", tile: "vx-tile-b", icon: "folder" },
  { label: "Výkon", tile: "vx-tile-d", icon: "chart" },
  { label: "Kôš", tile: "vx-tile-c", icon: "bin" },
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
        <symbol id="vx-i-box" viewBox="0 0 16 16"><path d="M2.5 5 8 2.5 13.5 5v6L8 13.5 2.5 11V5Zm0 0L8 7.5 13.5 5M8 7.5v6" /></symbol>
        <symbol id="vx-i-grid" viewBox="0 0 16 16"><path d="M3 3h4v4H3V3Zm6 0h4v4H9V3ZM3 9h4v4H3V9Zm6 0h4v4H9V9Z" /></symbol>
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
        <symbol id="vx-i-shield" viewBox="0 0 16 16"><path d="M8 1.8 3 3.8v3.9c0 3 2 5.3 5 6.5 3-1.2 5-3.5 5-6.5V3.8L8 1.8Zm-2.2 6.3 1.6 1.6 2.9-3.2" /></symbol>
        <symbol id="vx-i-screen" viewBox="0 0 16 16"><path d="M2 3h12v7.5H2V3Zm4 10.5h4M8 10.5v3" /></symbol>
        <symbol id="vx-i-globe" viewBox="0 0 16 16"><path d="M8 2.2a5.8 5.8 0 1 0 0 11.6A5.8 5.8 0 0 0 8 2.2ZM2.2 8h11.6M8 2.2c-2.2 2.2-2.2 9.4 0 11.6m0-11.6c2.2 2.2 2.2 9.4 0 11.6" /></symbol>
        <symbol id="vx-i-mail" viewBox="0 0 16 16"><path d="M2.5 4h11v8h-11V4Zm0 .6L8 8.6l5.5-4" /></symbol>
        <symbol id="vx-i-laptop" viewBox="0 0 16 16"><path d="M3.5 3.5h9V10h-9V3.5ZM1.8 12.5h12.4" /></symbol>
        <symbol id="vx-i-down" viewBox="0 0 16 16"><path d="m4.5 6.5 3.5 3.5 3.5-3.5" /></symbol>
      </defs>
    </svg>
  );
}

function Tile({ tile, icon }: { tile: string; icon: string }) {
  return (
    <i className={`vx-tile ${tile}`}>
      <Ico name={icon} />
    </i>
  );
}

/** Tile of the business program: its icon follows the selected plan. */
function AppTile() {
  return (
    <i className="vx-tile vx-tile-a">
      {APP_ICONS.map((icon, index) => (
        <svg key={icon} className={`vx-p${index + 1}`}>
          <use href={`#vx-i-${icon}`} />
        </svg>
      ))}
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

function AppWindow({ app, windowClass }: { app: ScreenApp; windowClass: string }) {
  return (
    <div className={`vx-win vx-app ${windowClass}`}>
      <div className="vx-tb">
        <i className="vx-tb-ic vx-tile-a"><Ico name={app.icon} /></i>
        <b>{app.title}</b>
        <span className="vx-ctl">
          <i><Ico name="min" /></i>
          <i><Ico name="max" /></i>
          <i><Ico name="x" /></i>
        </span>
      </div>
      <div className="vx-menu">
        {app.menu.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="vx-tools">
        <span className="vx-tool vx-tool-pri"><Ico name="plus" /><span>{app.primaryTool}</span></span>
        <span className="vx-tool"><Ico name="edit" /><span>Upraviť</span></span>
        <span className="vx-tool"><Ico name="print" /><span>Tlač</span></span>
        <span className="vx-tool vx-tool-x"><Ico name="out" /><span>Export</span></span>
        <span className="vx-find"><Ico name="find" /><span>{app.search}</span></span>
      </div>
      <div className="vx-body">
        <div className="vx-nav">
          {app.nav.map((group, groupIndex) => (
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
            <span>{app.columns[0]}</span>
            <span>{app.columns[1]}</span>
            <span className="vx-d">{app.columns[2]}</span>
            <span className="vx-num">{app.columns[3]}</span>
            <span>{app.columns[4]}</span>
          </div>
          {app.rows.map((row) => (
            <div key={row.code} className={`vx-row${row.selected ? " vx-row-sel" : ""}`}>
              <span>{row.code}</span>
              <span>{row.label}</span>
              <span className="vx-d">{row.extra}</span>
              <span className="vx-num">{row.figure}</span>
              <span className={STATUS_CLASS[row.status]}>{app.statusLabels[row.status]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="vx-sb">
        <span>{app.footLeft}</span>
        <span>{app.footRight}</span>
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
        <VpsHomeDesktop />
        <div className="vx-remote">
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
            <li>
              <AppTile />
              <span>
                <ByPlan values={APP_SHORTCUTS} />
              </span>
            </li>
            {DESKTOP_ICONS.map((item) => (
              <li key={item.label}>
                <Tile tile={item.tile} icon={item.icon} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          {SCREEN_APPS.map((app, index) => (
            <AppWindow key={app.title} app={app} windowClass={APP_WINDOW_CLASS[index]} />
          ))}
          <PerformanceWindow />

          <div className="vx-task">
            <i className="vx-start"><Ico name="menu" /></i>
            <span className="vx-tsearch"><Ico name="find" /><span>Hľadať</span></span>
            <i className="vx-tapp"><AppTile /></i>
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
    </div>
  );
}
