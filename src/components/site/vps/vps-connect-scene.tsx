import "./vps-connect.css";
import { ByPlan, Ico, pick } from "@/components/site/vps/vps-screen-parts";
import type { PlanTriple } from "@/components/site/vps/vps-screen-parts";

/**
 * How a customer gets to the server: a VPN client on their own computer
 * (step 1), the remote desktop dialog (step 2), then the session itself
 * (step 3, drawn by VpsScreenMock). Decorative, every name is made up.
 * The step radios sit in front of the bezel, so the stylesheet can show the
 * matching step without script; with no script the screen stays on step 3.
 */

export interface VpsStep {
  /** Short label of the step button. */
  label: string;
  /** One sentence shown under the buttons while the step is on. */
  text: string;
}

const STEP_IDS = ["vx-s1", "vx-s2", "vx-s3"] as const;

/** Account typed into the remote desktop dialog, per plan. */
const LOGINS: PlanTriple = ["FIRMA\\ucto1", "FIRMA\\sklad1", "FIRMA\\obchod1"];

function Cursor({ className }: { className: string }) {
  return (
    <svg className={`vx-cur ${className}`} viewBox="0 0 16 16">
      <path d="M3 1.5v11l2.9-2.6 1.9 4.3 1.8-.8-1.9-4.2 3.8-.2L3 1.5Z" />
    </svg>
  );
}

function ServerHost() {
  return (
    <>
      <ByPlan values={pick("host")} />
      .firma.example
    </>
  );
}

function VpnWindow() {
  return (
    <div className="vx-pos vx-pos-vpn">
      <div className="vx-win vx-vpn">
        <div className="vx-tb">
          <i className="vx-tb-ic vx-tile-v"><Ico name="shield" /></i>
          <b>VPN pripojenie</b>
          <span className="vx-ctl">
            <i><Ico name="min" /></i>
            <i><Ico name="x" /></i>
          </span>
        </div>
        <div className="vx-vpn-b">
          <div className="vx-vpn-id">
            <i className="vx-vpn-big"><Ico name="shield" /></i>
            <div>
              <strong>firma</strong>
              <small>vpn.firma.example</small>
            </div>
          </div>
          <div className="vx-vpn-st">
            <i className="vx-vdot" />
            <span className="vx-swap">
              <span className="vx-vs0">Odpojené</span>
              <span className="vx-vs1">Pripája sa…</span>
              <span className="vx-vs2">Pripojené</span>
            </span>
          </div>
          <div className="vx-swap">
            <span className="vx-btn vx-btn-pri vx-vb0">
              Pripojiť
              <i className="vx-rip" />
            </span>
            <span className="vx-btn vx-vb1">Odpojiť</span>
          </div>
        </div>
      </div>
      <Cursor className="vx-cur-1" />
    </div>
  );
}

function RdpDialog() {
  return (
    <div className="vx-pos vx-pos-rdp">
      <div className="vx-win vx-rdp">
        <div className="vx-tb">
          <i className="vx-tb-ic vx-tile-r"><Ico name="screen" /></i>
          <b>Pripojenie vzdialenej pracovnej plochy</b>
          <span className="vx-ctl">
            <i><Ico name="x" /></i>
          </span>
        </div>
        <div className="vx-rdp-ban">
          <i><Ico name="screen" /></i>
          <div>
            <span>Vzdialená pracovná plocha</span>
            <strong>Pripojenie</strong>
          </div>
        </div>
        <div className="vx-swap">
          <div className="vx-rdp-form">
            <div className="vx-rdp-row">
              <span>Počítač:</span>
              <span className="vx-rdp-in">
                <span><ServerHost /></span>
                <Ico name="down" />
              </span>
            </div>
            <div className="vx-rdp-user">
              Meno používateľa: <b><ByPlan values={LOGINS} /></b>
            </div>
            <div className="vx-rdp-f">
              <span className="vx-rdp-opt"><Ico name="down" />Zobraziť možnosti</span>
              <span className="vx-btn vx-btn-foc vx-rb0">
                Pripojiť
                <i className="vx-rip" />
              </span>
              <span className="vx-btn">Pomocník</span>
            </div>
          </div>
          <div className="vx-rdp-go">
            <span>Pripája sa k:</span>
            <strong><ServerHost /></strong>
            <i className="vx-rdp-bar" />
            <small>Zabezpečuje sa vzdialené pripojenie…</small>
            <span className="vx-btn vx-rdp-cancel">Zrušiť</span>
          </div>
        </div>
      </div>
      <Cursor className="vx-cur-2" />
    </div>
  );
}

/** The customer's own desktop with the VPN client and the remote desktop dialog. */
export function VpsHomeDesktop() {
  return (
    <div className="vx-home">
      <span className="vx-chip">
        <Ico name="laptop" />
        <span>Váš počítač</span>
      </span>
      <VpnWindow />
      <RdpDialog />
      <div className="vx-toast">
        <i className="vx-tile-v"><Ico name="shield" /></i>
        <div>
          <strong>VPN je pripojená</strong>
          <small>firma · šifrované spojenie</small>
        </div>
      </div>
      <div className="vx-task">
        <i className="vx-start"><Ico name="menu" /></i>
        <span className="vx-tsearch"><Ico name="find" /><span>Hľadať</span></span>
        <i className="vx-tapp vx-tapp-off"><Ico name="globe" /></i>
        <i className="vx-tapp vx-tapp-off"><Ico name="folder" /></i>
        <i className="vx-tapp vx-tapp-off"><Ico name="mail" /></i>
        <i className="vx-tapp vx-tapp-vpn">
          <i className="vx-tile vx-tile-v"><Ico name="shield" /></i>
        </i>
        <i className="vx-tapp vx-tapp-rdp">
          <i className="vx-tile vx-tile-r"><Ico name="screen" /></i>
        </i>
        <span className="vx-tray">
          <span className="vx-tvpn">
            <Ico name="shield" />
            <i className="vx-vdot" />
          </span>
          <Ico name="bars" />
          <span className="vx-clock">
            <span>9:40</span>
            <span>21. 12. 2026</span>
          </span>
        </span>
      </div>
    </div>
  );
}

/** The three step radios. Render them in front of the bezel, as its siblings. */
export function VpsStepInputs({ radioName }: { radioName: string }) {
  return (
    <>
      {STEP_IDS.map((id, index) => (
        <input
          key={id}
          className="vx-s-in"
          type="radio"
          name={radioName}
          id={id}
          value={index + 1}
          defaultChecked={index === 2}
        />
      ))}
    </>
  );
}

/** Step buttons and the sentence of the current step. Render after the bezel. */
export function VpsStepList({ steps }: { steps: readonly [VpsStep, VpsStep, VpsStep] }) {
  return (
    <div className="vx-steps">
      <ol className="vx-steps-l">
        {steps.map((step, index) => (
          <li key={step.label}>
            <label htmlFor={STEP_IDS[index]}>
              <b>{index + 1}</b>
              <span>{step.label}</span>
            </label>
          </li>
        ))}
      </ol>
      <p className="vx-cap">
        {steps.map((step, index) => (
          <span key={step.label} className={`vx-cap-${index + 1}`}>
            {step.text}
          </span>
        ))}
      </p>
    </div>
  );
}
