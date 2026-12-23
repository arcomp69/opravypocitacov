import { ServerBezel } from "@/components/site/server-shell";

/** One server configuration row of the price table. */
export interface VpsPlan {
  name: string;
  /** Monthly price without VAT, already formatted ("40 €"). */
  price: string;
  /** Number as shown in the "users" column ("1", "2", "do 5"). */
  users: string;
  /** Phrase that follows the number, with its unit ("používateľ", "používateľov súčasne"). */
  usersUnit: string;
  cores: number;
  /** "8 GB" */
  ram: string;
  /** "150 GB SSD" */
  disk: string;
  /** Optional remark under the row. */
  note?: string;
}

export interface VpsTableColumns {
  server: string;
  users: string;
  cores: string;
  ram: string;
  disk: string;
  price: string;
}

/** Unit words that the column labels cover visually; kept in the DOM for screen readers. */
export interface VpsTableUnits {
  cores: string;
  ram: string;
  perMonth: string;
}

export interface VpsCustomRow {
  title: string;
  text: string;
  linkLabel: string;
  href: string;
}

export interface VpsPriceTableProps {
  title: string;
  /** One line under the title: what the server is used for. */
  note: string;
  /** Radio name shared by the plan rows. */
  radioName: string;
  columns: VpsTableColumns;
  units: VpsTableUnits;
  plans: readonly VpsPlan[];
  custom: VpsCustomRow;
  includedLabel: string;
  included: readonly string[];
}

const TITLE_ID = "vx-t-title";

function TitleIcon() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
      <rect width="34" height="34" rx="9" fill="#DDF0E3" />
      <g fill="#fff" stroke="#101C17" strokeWidth="1.4" strokeLinejoin="round">
        <rect x="8" y="8.5" width="18" height="7.5" rx="2" />
        <rect x="8" y="18" width="18" height="7.5" rx="2" />
      </g>
      <path d="M12 12.25h.01M12 21.75h.01" stroke="#0F9748" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17.5 12.25h5M17.5 21.75h5" stroke="#101C17" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

interface PlanRowProps {
  plan: VpsPlan;
  value: string;
  radioName: string;
  units: VpsTableUnits;
  checked: boolean;
}

function PlanRow({ plan, value, radioName, units, checked }: PlanRowProps) {
  return (
    <label className={`vx-t-row vx-t-cols${plan.note ? " vx-t-row-n" : ""}`}>
      <input
        className="vx-t-in"
        type="radio"
        name={radioName}
        value={value}
        defaultChecked={checked}
      />
      <span className="vx-t-bg" aria-hidden="true" />
      <span className="vx-t-radio" aria-hidden="true" />
      <span className="vx-t-name">{plan.name}</span>
      <span className="vx-t-specs">
        <span className="vx-t-c">
          <span className="vx-t-n">{plan.users}</span>
          <span className="vx-t-u">{` ${plan.usersUnit}`}</span>
        </span>
        <span className="vx-t-c">
          <span className="vx-t-n">{plan.cores}</span>
          <span className="vx-t-u">{` ${units.cores}`}</span>
        </span>
        <span className="vx-t-c">
          <span className="vx-t-n">{plan.ram}</span>
          <span className="vx-t-u">{` ${units.ram}`}</span>
        </span>
        <span className="vx-t-c">
          <span className="vx-t-n">{plan.disk}</span>
        </span>
      </span>
      <span className="vx-t-price">
        <span className="vx-t-amt">{plan.price}</span>
        <span className="vx-t-per">{` ${units.perMonth}`}</span>
      </span>
      {plan.note ? (
        <span className="vx-t-note">
          <span className="vx-t-note-u" aria-hidden="true">
            {`${plan.users} ${plan.usersUnit} · `}
          </span>
          {plan.note}
        </span>
      ) : null}
    </label>
  );
}

/** Light price table window: three selectable plans, a custom-quote row and the included list. */
export function VpsPriceTable({
  title,
  note,
  radioName,
  columns,
  units,
  plans,
  custom,
  includedLabel,
  included,
}: VpsPriceTableProps) {
  return (
    <div className="vx-main">
      <ServerBezel>
        <div className="vx-t">
          <div className="vx-t-bar">
            <TitleIcon />
            <div className="vx-t-heading">
              <h4 className="vx-t-title" id={TITLE_ID}>
                {title}
              </h4>
              <p className="vx-t-sub">{note}</p>
            </div>
          </div>

          <div className="vx-t-plans" role="radiogroup" aria-labelledby={TITLE_ID}>
            <div className="vx-t-head vx-t-cols" aria-hidden="true">
              <span />
              <span>{columns.server}</span>
              <span>{columns.users}</span>
              <span>{columns.cores}</span>
              <span>{columns.ram}</span>
              <span>{columns.disk}</span>
              <span className="vx-t-head-p">{columns.price}</span>
            </div>
            {plans.map((plan, index) => (
              <PlanRow
                key={plan.name}
                plan={plan}
                value={String(index + 1)}
                radioName={radioName}
                units={units}
                checked={index === 0}
              />
            ))}
          </div>

          <div className="vx-t-more vx-t-cols">
            <h5 className="vx-t-name">{custom.title}</h5>
            <p className="vx-t-desc">{custom.text}</p>
            <a className="vx-t-write" href={custom.href}>
              {custom.linkLabel}
            </a>
          </div>

          <div className="vx-t-incl">
            <h5 className="vx-t-incl-h">{includedLabel}</h5>
            <ul>
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </ServerBezel>
    </div>
  );
}
