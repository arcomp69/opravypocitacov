/**
 * Decorative product-UI mockups for the "Riešenia" cards.
 * All of them are illustrations only, so each root is aria-hidden.
 */

const ROW = "flex items-center gap-[11px] px-4 py-[11px]";
const ROW_LINE = "border-b border-[#F0F3F1]";

interface LicenceUser {
  initials: string;
  email: string;
  licences: string;
  avatarClass: string;
}

const LICENCE_USERS: readonly LicenceUser[] = [
  { initials: "UČ", email: "ucto@firma.sk", licences: "Exchange, Office", avatarClass: "bg-steel" },
  { initials: "OB", email: "obchod@firma.sk", licences: "Exchange, Teams", avatarClass: "bg-brand" },
  { initials: "SK", email: "sklad@firma.sk", licences: "Exchange", avatarClass: "bg-[#7A5A14]" },
];

/** Microsoft 365: finished mail migration and a licence list. */
export function Microsoft365Mock() {
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 flex-[1_1_280px] flex-col justify-center rounded-2xl bg-[linear-gradient(160deg,#DCE9F2_0,#EDF3F7_100%)] px-[22px] py-[26px]"
    >
      <div className="-mr-1.5 -mb-3 w-[min(88%,250px)] self-end rounded-2xl bg-white px-3.5 pt-3 pb-6 text-[13px] shadow-[0_1px_2px_rgba(16,28,23,.06),0_10px_24px_rgba(31,85,120,.14)]">
        <span className="flex justify-between gap-2.5">
          <span className="font-semibold">Migrácia pošty</span>
          <span className="font-semibold text-steel">dokončená</span>
        </span>
        <span className="mt-2 block h-1.5 rounded-full bg-steel" />
      </div>
      <div className="relative w-full overflow-hidden rounded-2xl bg-white text-[13px] shadow-[0_1px_2px_rgba(16,28,23,.06),0_14px_30px_rgba(31,85,120,.16)]">
        <div className="flex items-center justify-between border-b border-[#E8ECEA] px-4 py-[13px]">
          <span className="text-[15px] font-semibold">Používatelia a{"\u00a0"}licencie</span>
          <span className="rounded-full bg-[#E3EEF5] px-2.5 py-[3px] text-[13px] font-semibold text-steel">
            ukážka
          </span>
        </div>
        {LICENCE_USERS.map((user) => (
          <div key={user.email} className={`${ROW} ${ROW_LINE}`}>
            <span
              className={`flex size-7 flex-none items-center justify-center rounded-full text-[13px] font-semibold text-white ${user.avatarClass}`}
            >
              {user.initials}
            </span>
            <span className="min-w-0 flex-1 truncate">{user.email}</span>
            <span className="flex-none text-text-soft max-[600px]:hidden">{user.licences}</span>
          </div>
        ))}
        <div className="flex items-center gap-2.5 px-4 py-3 text-text-soft">
          <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-[#E3EEF5]">
            <span className="block h-full w-3/4 rounded-full bg-steel" />
          </span>
          <span className="flex-none">Priradené 3 zo{"\u00a0"}4 licencií</span>
        </div>
      </div>
    </div>
  );
}

interface ProtectedDevice {
  name: string;
  status: string;
  dotClass: string;
}

const DEVICES: readonly ProtectedDevice[] = [
  { name: "PC-UCTAREN", status: "Chránené", dotClass: "bg-logo" },
  { name: "NB-OBCHOD-02", status: "Chránené", dotClass: "bg-logo" },
  { name: "SRV-SUBORY", status: "Aktualizuje sa", dotClass: "bg-[#E3A21A]" },
];

/** ESET: protection status of three devices. */
export function EsetMock() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-[linear-gradient(160deg,#D9EFE1_0,#ECF6EF_100%)] p-[22px]"
    >
      <div className="overflow-hidden rounded-2xl bg-white text-[13px] shadow-[0_1px_2px_rgba(16,28,23,.06),0_14px_30px_rgba(11,122,59,.16)]">
        {DEVICES.map((device, index) => (
          <div
            key={device.name}
            className={`${ROW} ${index < DEVICES.length - 1 ? ROW_LINE : ""}`}
          >
            <span className={`size-[9px] flex-none rounded-full ${device.dotClass}`} />
            <span className="flex-1 font-semibold">{device.name}</span>
            <span className="text-text-soft">{device.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BackupJob {
  name: string;
  status: string;
  /** Progress width class; undefined means a finished job (full green bar). */
  progressClass?: string;
}

const BACKUP_JOBS: readonly BackupJob[] = [
  { name: "Server, denná záloha", status: "hotovo" },
  { name: "Pracovné stanice", status: "hotovo" },
  { name: "Kópia do cloudu", status: "prebieha", progressClass: "w-[64%]" },
];

/** Acronis: three backup jobs with progress bars. */
export function AcronisMock() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-[linear-gradient(160deg,#F1E7D3_0,#F8F3E9_100%)] p-[22px]"
    >
      <div className="flex flex-col gap-3 rounded-2xl bg-white px-4 py-3.5 text-[13px] shadow-[0_1px_2px_rgba(16,28,23,.06),0_14px_30px_rgba(122,90,20,.16)]">
        {BACKUP_JOBS.map((job) => (
          <div key={job.name}>
            <div className="flex justify-between gap-2.5">
              <span className="font-semibold">{job.name}</span>
              <span className="text-text-soft">{job.status}</span>
            </div>
            {job.progressClass ? (
              <span className="mt-[7px] block h-1.5 overflow-hidden rounded-full bg-[#F1E7D3]">
                <span className={`block h-full rounded-full bg-[#B8860B] ${job.progressClass}`} />
              </span>
            ) : (
              <span className="mt-[7px] block h-1.5 rounded-full bg-logo" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface FirewallRule {
  name: string;
  state: string;
  blocked?: boolean;
}

const FIREWALL_RULES: readonly FirewallRule[] = [
  { name: "VPN klienti do siete LAN", state: "Povolené" },
  { name: "Webový filter, kancelária", state: "Aktívne" },
  { name: "IPS, prichádzajúca prevádzka", state: "Aktívne" },
  { name: "Ostatné z\u00a0internetu", state: "Zakázané", blocked: true },
];

/** Kerio Control: Internet > firewall > LAN diagram and a rule list. */
export function KerioMock() {
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 flex-[1_1_280px] flex-col justify-center gap-[18px] rounded-2xl bg-[linear-gradient(160deg,#1B3528_0,#10201A_100%)] px-[22px] pt-6 pb-[26px]"
    >
      <svg
        viewBox="0 0 300 58"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto block h-auto w-full max-w-[340px] font-sans"
      >
        <path d="M56 20h72M172 20h68" stroke="#7FDCA6" strokeWidth={1.5} strokeDasharray="1 6" />
        <path
          d="M24 30a8 8 0 0 1 .5-16 10 10 0 0 1 19.5 1.5A7.3 7.3 0 0 1 43 30z"
          stroke="#D3DDD7"
          strokeWidth={1.6}
        />
        <rect x="134" y="6" width="32" height="28" rx="7" fill="#0F9748" />
        <path
          d="M134 15.5h32M134 24.5h32M146 6v9.5M156 15.5v9M144 24.5V34"
          stroke="#FFFFFF"
          strokeWidth={1.4}
        />
        <rect x="246" y="8" width="24" height="17" rx="3" stroke="#D3DDD7" strokeWidth={1.6} />
        <path d="M252 31h12M258 25v6" stroke="#D3DDD7" strokeWidth={1.6} />
        <rect x="276" y="16" width="16" height="15" rx="3" stroke="#D3DDD7" strokeWidth={1.6} />
        <g fill="#B9C7BF" fontSize="11.5" textAnchor="middle">
          <text x="34" y="52">
            Internet
          </text>
          <text x="150" y="52">
            Kerio Control
          </text>
          <text x="268" y="52">
            Sieť LAN
          </text>
        </g>
      </svg>
      <div className="w-full overflow-hidden rounded-2xl bg-white text-[13px] shadow-[0_14px_30px_rgba(0,0,0,.3)]">
        <div className="flex items-center justify-between border-b border-[#E8ECEA] px-4 py-[13px]">
          <span className="text-[15px] font-semibold">Pravidlá firewallu</span>
          <span className="rounded-full bg-[#EEF0EF] px-2.5 py-[3px] text-[13px] font-semibold text-text">
            ukážka
          </span>
        </div>
        {FIREWALL_RULES.map((rule, index) => (
          <div
            key={rule.name}
            className={`${ROW} ${index < FIREWALL_RULES.length - 1 ? ROW_LINE : ""}`}
          >
            <span className="min-w-0 flex-1">{rule.name}</span>
            <span
              className={`flex-none rounded-full px-2.5 py-0.5 font-semibold ${
                rule.blocked ? "bg-[#F6E3DF] text-[#8E2A1B]" : "bg-mint text-[#0A5E2E]"
              }`}
            >
              {rule.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
