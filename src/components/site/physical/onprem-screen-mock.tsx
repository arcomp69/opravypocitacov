import "./onprem-screen.css";
import { ScreenFrame } from "@/components/site/physical/physical-panel";

/**
 * Decorative hardware-status console of a server standing in the customer's
 * office: front view of the drive bays, power supplies, temperatures and the
 * last backup. Generic on purpose (no vendor console); every value is made up.
 */

type BayState = "online" | "spare" | "empty";

interface Bay {
  slot: number;
  state: BayState;
  note: string;
}

const BAYS: readonly Bay[] = [
  { slot: 0, state: "online", note: "4 TB" },
  { slot: 1, state: "online", note: "4 TB" },
  { slot: 2, state: "online", note: "4 TB" },
  { slot: 3, state: "online", note: "4 TB" },
  { slot: 4, state: "online", note: "4 TB" },
  { slot: 5, state: "online", note: "4 TB" },
  { slot: 6, state: "spare", note: "rezerva" },
  { slot: 7, state: "empty", note: "voľná" },
];

const NAV: readonly string[] = ["Prehľad", "Hardvér", "Zálohy", "Udalosti"];

const POWER: readonly { name: string; state: string; value: string }[] = [
  { name: "Zdroj 1", state: "OK", value: "146 W" },
  { name: "Zdroj 2", state: "OK", value: "139 W" },
  { name: "UPS", state: "Zo siete", value: "nabitá" },
];

/** `level` is the temperature on a 0 to 100 °C scale. */
const TEMPERATURES: readonly { name: string; value: string; level: number }[] = [
  { name: "Procesor 1", value: "46 °C", level: 46 },
  { name: "Procesor 2", value: "44 °C", level: 44 },
  { name: "Okolie", value: "22 °C", level: 22 },
];

/** The last seven nights, oldest first; the screen "is" a Monday morning. */
const BACKUP_DAYS: readonly string[] = ["Ut", "St", "Št", "Pi", "So", "Ne", "Po"];

const ICONS = {
  pulse: "M1.5 8.5h3l1.5-4 2.6 7.5 1.8-5 1 1.5h3.1",
  user: "M8 8a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 8 8Zm-4.8 5.4c.5-2.2 2.4-3.4 4.8-3.4s4.3 1.2 4.8 3.4",
  srv: "M2.5 3h11v4h-11V3Zm0 6h11v4h-11V9Zm2.3-4h.01m-.01 6h.01M8 5h3.5M8 11h3.5",
} as const;

function Ico({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 16 16">
      <path d={ICONS[name]} />
    </svg>
  );
}

/** Front of the chassis: power button on the left ear, eight hot-swap bays. */
function Chassis() {
  return (
    <div className="oh-box">
      <div className="oh-ear">
        <i className="oh-pwr" />
        <i className="oh-led" />
        <i className="oh-led" />
      </div>
      <div className="oh-bays">
        {BAYS.map((bay) => (
          <div key={bay.slot} className={`oh-bay oh-bay-${bay.state}`}>
            <b>{bay.slot}</b>
            <span>{bay.note}</span>
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}

function PowerCard() {
  return (
    <div className="oh-card">
      <div className="oh-card-h">
        <b>Napájanie</b>
      </div>
      {POWER.map((unit) => (
        <div key={unit.name} className="oh-row">
          <span>{unit.name}</span>
          <em className="oh-st">
            <span>{unit.state}</span>
          </em>
          <i>{unit.value}</i>
        </div>
      ))}
    </div>
  );
}

function TemperatureCard() {
  return (
    <div className="oh-card">
      <div className="oh-card-h">
        <b>Teploty</b>
      </div>
      {TEMPERATURES.map((sensor) => (
        <div key={sensor.name} className="oh-row">
          <span>{sensor.name}</span>
          <span className="oh-bar">
            <span style={{ width: `${sensor.level}%` }} />
          </span>
          <i>{sensor.value}</i>
        </div>
      ))}
    </div>
  );
}

function BackupCard() {
  return (
    <div className="oh-card oh-backup">
      <div className="oh-card-h">
        <b>Záloha</b>
        <em className="oh-st">
          <span>Dokončená</span>
        </em>
      </div>
      <div className="oh-last">
        <strong>dnes 02:10</strong>
        <small>212 GB za 18 min</small>
      </div>
      <div className="oh-days">
        {BACKUP_DAYS.map((day) => (
          <span key={day}>
            <i />
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Decorative hardware-status screen of the on-premises variant. */
export function OnpremScreenMock() {
  return (
    <ScreenFrame className="oh-screen">
      <div className="oh-top">
        <i className="oh-logo">
          <Ico name="pulse" />
        </i>
        <b>Stav servera</b>
        <span className="oh-tabs">
          {NAV.map((item, index) => (
            <span key={item} className={index === 0 ? "oh-on" : undefined}>
              {item}
            </span>
          ))}
        </span>
        <span className="oh-live">Dohľad aktívny</span>
        <span className="oh-user">
          <Ico name="user" />
          <span>spravca</span>
        </span>
      </div>

      <div className="oh-main">
        <div className="oh-head">
          <i className="oh-head-ic">
            <Ico name="srv" />
          </i>
          <div>
            <strong>
              srv-01
              <wbr />
              .firma.example
            </strong>
            <small>{"Fyzický server v\u00a0kancelárii"}</small>
          </div>
          <span className="oh-ok">Všetko v poriadku</span>
        </div>

        <div className="oh-card oh-array">
          <div className="oh-card-h">
            <b>Diskové pole</b>
            <span>{"RAID 6, šesť diskov a\u00a0jeden rezervný"}</span>
            <em className="oh-st">
              <span>V poriadku</span>
            </em>
          </div>
          <Chassis />
        </div>

        <div className="oh-tiles">
          <PowerCard />
          <TemperatureCard />
          <BackupCard />
        </div>
      </div>
    </ScreenFrame>
  );
}
