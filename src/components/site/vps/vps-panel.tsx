import "./vps-panel.css";
import {
  ServerBezel,
  ServerCta,
  ServerIntro,
  ServerShell,
} from "@/components/site/server-shell";
import { VpsConnectPlay } from "@/components/site/vps/vps-connect-play";
import { VpsStepInputs, VpsStepList } from "@/components/site/vps/vps-connect-scene";
import type { VpsStep } from "@/components/site/vps/vps-connect-scene";
import { VpsPlanScope } from "@/components/site/vps/vps-plan-scope";
import { VpsPriceTable } from "@/components/site/vps/vps-price-table";
import type {
  VpsCustomRow,
  VpsPlan,
  VpsTableColumns,
  VpsTableUnits,
} from "@/components/site/vps/vps-price-table";
import { VpsScreenMock, VpsSprite } from "@/components/site/vps/vps-screen-mock";

export interface VpsPanelProps {
  /** Small green line above the heading. */
  eyebrow: string;
  title: string;
  description: string;
  /** Heading of the price table window. */
  tableTitle: string;
  /** One line under the table heading: what the server is used for. */
  tableNote: string;
  columns: VpsTableColumns;
  units: VpsTableUnits;
  plans: readonly VpsPlan[];
  custom: VpsCustomRow;
  /** Small heading above the included list ("V cene každého servera"). */
  includedLabel: string;
  included: readonly string[];
  /** The three steps of getting to the server, shown under the screen. */
  steps: readonly [VpsStep, VpsStep, VpsStep];
  /** Label of the main button. */
  ctaLabel: string;
  /** Label of the secondary link under the button. */
  helpLabel: string;
}

const RADIO_NAME = "vx-plan";
const STEP_RADIO_NAME = "vx-step";

/** Dark detail panel of the VPS variant: price table, the screen with its three connection steps, and the two links. */
export function VpsPanel({
  eyebrow,
  title,
  description,
  tableTitle,
  tableNote,
  columns,
  units,
  plans,
  custom,
  includedLabel,
  included,
  steps,
  ctaLabel,
  helpLabel,
}: VpsPanelProps) {
  return (
    <ServerShell className="vx-panel">
      <VpsPlanScope id="vx-vps" radioName={RADIO_NAME}>
        <VpsSprite />
        <ServerIntro eyebrow={eyebrow} title={title} description={description} />

        <div className="vx-lay">
          <VpsPriceTable
            title={tableTitle}
            note={tableNote}
            radioName={RADIO_NAME}
            columns={columns}
            units={units}
            plans={plans}
            custom={custom}
            includedLabel={includedLabel}
            included={included}
          />
          <div className="vx-side">
            <VpsConnectPlay radioName={STEP_RADIO_NAME} />
            <VpsStepInputs radioName={STEP_RADIO_NAME} />
            <ServerBezel>
              <VpsScreenMock />
            </ServerBezel>
            <VpsStepList steps={steps} />
            <ServerCta ctaLabel={ctaLabel} helpLabel={helpLabel} />
          </div>
        </div>
      </VpsPlanScope>
    </ServerShell>
  );
}
