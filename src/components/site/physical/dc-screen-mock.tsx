import "./dc-screen.css";
import { ScreenFrame } from "@/components/site/physical/physical-panel";

/**
 * Decorative remote-management console of a dedicated server in a data centre:
 * its place in the rack between two power feeds, the feeds and network links,
 * remote actions and the access log. Generic on purpose; every value is made up.
 */

type DeviceKind = "own" | "switch" | "patch" | "server" | "storage" | "blank";

interface RackDevice {
  /** Highest rack unit the device occupies. */
  top: number;
  /** Height in rack units. */
  units: 1 | 2;
  kind: DeviceKind;
}

/** Highest and lowest rack unit of the drawn part of the cabinet. */
const RACK_TOP = 28;
const RACK_BOTTOM = 3;

const RACK_UNITS: readonly number[] = Array.from(
  { length: RACK_TOP - RACK_BOTTOM + 1 },
  (_, index) => RACK_TOP - index,
);

/** The customer's server; the unit above it stays empty so the rails show. */
const OWN: RackDevice = { top: 22, units: 2, kind: "own" };

const RACK_DEVICES: readonly RackDevice[] = [
  { top: 28, units: 1, kind: "patch" },
  { top: 27, units: 1, kind: "switch" },
  { top: 26, units: 1, kind: "server" },
  { top: 25, units: 1, kind: "blank" },
  { top: 24, units: 1, kind: "switch" },
  OWN,
  { top: 20, units: 1, kind: "server" },
  { top: 19, units: 1, kind: "patch" },
  { top: 18, units: 2, kind: "storage" },
  { top: 16, units: 1, kind: "blank" },
  { top: 15, units: 1, kind: "server" },
  { top: 14, units: 1, kind: "server" },
  { top: 12, units: 1, kind: "switch" },
  { top: 11, units: 1, kind: "patch" },
  { top: 10, units: 2, kind: "storage" },
  { top: 8, units: 1, kind: "blank" },
  { top: 7, units: 1, kind: "server" },
  { top: 6, units: 1, kind: "server" },
  { top: 5, units: 2, kind: "storage" },
  { top: 3, units: 1, kind: "blank" },
];

/** Grid rows of a device: row 1 is the highest drawn unit. */
function rackRows(device: RackDevice): string {
  return `${RACK_TOP - device.top + 1} / span ${device.units}`;
}

const FEEDS: readonly { id: "a" | "b"; name: string; state: string; load: string }[] = [
  { id: "a", name: "Vetva A", state: "Aktívna", load: "1,2 A" },
  { id: "b", name: "Vetva B", state: "Aktívna", load: "1,1 A" },
];

const LINKS: readonly { name: string; state: string; path: string }[] = [
  {
    name: "Linka 1",
    state: "Aktívna",
    path: "M0 13l6-3 6 2 6-6 6 3 6-4 6 5 6-2 6-4 6 3 6 2",
  },
  {
    name: "Linka 2",
    state: "Aktívna",
    path: "M0 12l6 1 6-4 6 2 6 3 6-5 6 1 6 3 6-6 6 4 6-1",
  },
];

type AccessKind = "remote" | "site";

const ACCESS: readonly { time: string; what: string; who: string; kind: AccessKind }[] = [
  { time: "21. 12. 09:38", what: "Vzdialená konzola", who: "spravca", kind: "remote" },
  { time: "18. 12. 14:22", what: "Otvorenie racku 14", who: "technik DC", kind: "site" },
  { time: "18. 12. 14:20", what: "Vstup do sály B", who: "technik DC", kind: "site" },
];

const ICONS = {
  srv: "M2.5 3h11v4h-11V3Zm0 6h11v4h-11V9Zm2.3-4h.01m-.01 6h.01M8 5h3.5M8 11h3.5",
  user: "M8 8a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 8 8Zm-4.8 5.4c.5-2.2 2.4-3.4 4.8-3.4s4.3 1.2 4.8 3.4",
  screen: "M2.5 3.5h11V11h-11V3.5ZM6 13.5h4M8 11v2.5M5.2 6l1.5 1.3-1.5 1.3",
  restart: "M12.6 8a4.6 4.6 0 1 1-1.5-3.4M12.8 2.4v2.8H10",
  power: "M8 2.5v5M4.8 4.6a4.6 4.6 0 1 0 6.4 0",
  door: "M4.5 13.5v-11h7v11M3 13.5h10M9.3 8.2h.01",
} as const;

function Ico({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 16 16">
      <path d={ICONS[name]} />
    </svg>
  );
}

/** Front of the customer's server: label, status lights, drive caddies, vent. */
function OwnServerFront() {
  return (
    <>
      <b className="dr-own-tag">server-01</b>
      <span className="dr-own-ctl">
        <i />
        <i />
        <i />
      </span>
      <span className="dr-own-bays">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} />
        ))}
      </span>
      <span className="dr-own-vent" />
    </>
  );
}

/** Part of the rack front: the customer's server between power strips A and B. */
function Rack() {
  return (
    <div className="dr-rack">
      <div className="dr-rack-h">
        <b>Rack 14</b>
        <span>Sála B</span>
      </div>
      <div className="dr-cab">
        <div
          className="dr-grid"
          style={{ gridTemplateRows: `repeat(${RACK_UNITS.length}, var(--dr-u))` }}
        >
          <i className="dr-frame" />
          {RACK_UNITS.map((unit, index) => (
            <span key={unit} className="dr-u" style={{ gridRow: index + 1 }}>
              {unit}
            </span>
          ))}
          <i className="dr-pdu dr-pdu-a" />
          <i className="dr-pdu dr-pdu-b" />
          <i className="dr-rail dr-rail-l" />
          <i className="dr-rail dr-rail-r" />
          {RACK_DEVICES.map((device) => (
            <div
              key={device.top}
              className={`dr-dev dr-dev-${device.kind}`}
              style={{ gridRow: rackRows(device) }}
            >
              {device.kind === "own" ? <OwnServerFront /> : null}
            </div>
          ))}
          <i className="dr-feed dr-feed-a" style={{ gridRow: rackRows(OWN) }}>
            <b>A</b>
          </i>
          <i className="dr-feed dr-feed-b" style={{ gridRow: rackRows(OWN) }}>
            <b>B</b>
          </i>
        </div>
      </div>
    </div>
  );
}

function PowerCard() {
  return (
    <div className="dr-card">
      <div className="dr-card-h">
        <b>Napájanie</b>
      </div>
      {FEEDS.map((feed) => (
        <div key={feed.id} className="dr-row">
          <i className={`dr-tag dr-tag-${feed.id}`}>{feed.id.toUpperCase()}</i>
          <span>{feed.name}</span>
          <em className="dr-st">
            <span>{feed.state}</span>
          </em>
          <b>{feed.load}</b>
        </div>
      ))}
    </div>
  );
}

function NetworkCard() {
  return (
    <div className="dr-card">
      <div className="dr-card-h">
        <b>Sieť</b>
      </div>
      {LINKS.map((link) => (
        <div key={link.name} className="dr-row">
          <i className="dr-port" />
          <span>{link.name}</span>
          <svg className="dr-spark" viewBox="0 0 60 18" preserveAspectRatio="none">
            <path d={link.path} vectorEffect="non-scaling-stroke" />
          </svg>
          <em className="dr-st">
            <span>{link.state}</span>
          </em>
        </div>
      ))}
    </div>
  );
}

/** Decorative remote-management screen of the data-centre variant. */
export function DcScreenMock() {
  return (
    <ScreenFrame className="dr-screen">
      <div className="dr-top">
        <i className="dr-logo">
          <Ico name="srv" />
        </i>
        <b>Vzdialená správa</b>
        <span className="dr-crumbs">Sála B / Rack 14 / server-01</span>
        <span className="dr-sec">Pripojené</span>
        <span className="dr-user">
          <Ico name="user" />
          <span>spravca</span>
        </span>
      </div>

      <div className="dr-body">
        <Rack />

        <div className="dr-main">
          <div className="dr-head">
            <div>
              <strong>
                server-01
                <wbr />
                .firma.example
              </strong>
              <small>Dedikovaný server, pozícia 21 až 22</small>
            </div>
            <span className="dr-on">Zapnutý</span>
          </div>

          <div className="dr-acts">
            <span className="dr-btn dr-btn-pri">
              <Ico name="screen" />
              <span>Konzola</span>
            </span>
            <span className="dr-btn">
              <Ico name="restart" />
              <span>Reštartovať</span>
            </span>
            <span className="dr-btn">
              <Ico name="power" />
              <span>Vypnúť</span>
            </span>
            <span className="dr-note">Posledný reštart 12. 12. 08:05</span>
          </div>

          <div className="dr-cols">
            <PowerCard />
            <NetworkCard />
          </div>

          <div className="dr-card dr-log">
            <div className="dr-card-h">
              <b>Prístupy</b>
            </div>
            {ACCESS.map((entry) => (
              <div key={entry.time} className="dr-ev">
                <span>{entry.time}</span>
                <span className="dr-what">
                  <Ico name={entry.kind === "site" ? "door" : "screen"} />
                  <span>{entry.what}</span>
                </span>
                <span>{entry.who}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
