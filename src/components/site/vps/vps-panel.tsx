import "./vps-panel.css";
import { ButtonLink } from "@/components/site/ui";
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
  columns: VpsTableColumns;
  units: VpsTableUnits;
  plans: readonly VpsPlan[];
  custom: VpsCustomRow;
  /** Small heading above the included list ("V cene každého servera"). */
  includedLabel: string;
  included: readonly string[];
  /** Label of the main button. */
  ctaLabel: string;
  /** Label of the secondary link under the button. */
  helpLabel: string;
}

const RADIO_NAME = "vx-plan";

/** Dark detail panel of the VPS variant: price table, decorative remote desktop and the two links. */
export function VpsPanel({
  eyebrow,
  title,
  description,
  tableTitle,
  columns,
  units,
  plans,
  custom,
  includedLabel,
  included,
  ctaLabel,
  helpLabel,
}: VpsPanelProps) {
  return (
    <div className="vx-panel mt-4 flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 rounded-3xl bg-[linear-gradient(150deg,#1B3528_0,#10201A_55%,#0C1813_100%)] p-[clamp(22px,4vw,56px)] text-white shadow-[0_2px_4px_rgba(16,28,23,0.06),0_22px_54px_rgba(16,28,23,0.18)]">
      <VpsPlanScope id="vx-vps" radioName={RADIO_NAME}>
        <VpsSprite />
        <div className="vx-intro">
          <div className="vx-intro-h">
            <p className="text-[15px] font-semibold text-[#7FDCA6]">{eyebrow}</p>
            <h3 className="mt-2 text-[clamp(28px,2.8vw,44px)] leading-[1.1] tracking-[-0.022em]">
              {title}
            </h3>
          </div>
          <p className="vx-lead text-[clamp(17px,1.4vw,20px)] leading-normal text-[#D3DDD7]">
            {description}
          </p>
        </div>

        <div className="vx-lay">
          <VpsPriceTable
            title={tableTitle}
            radioName={RADIO_NAME}
            columns={columns}
            units={units}
            plans={plans}
            custom={custom}
            includedLabel={includedLabel}
            included={included}
          />
          <div className="vx-side">
            <div className="vx-bezel">
              <VpsScreenMock />
            </div>
            <div className="vx-cta">
              <ButtonLink
                href="#kontakt"
                variant="light"
                size="lg"
                className="focus-visible:outline-brand-bright"
              >
                {ctaLabel}
              </ButtonLink>
              <a
                href="#kontakt"
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-white underline decoration-1 underline-offset-[5px] hover:text-white hover:decoration-2 focus-visible:outline-brand-bright"
              >
                {helpLabel}
              </a>
            </div>
          </div>
        </div>
      </VpsPlanScope>
    </div>
  );
}
