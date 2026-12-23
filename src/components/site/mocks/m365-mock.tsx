/**
 * Microsoft 365 admin center, Active users list with one user selected.
 * Drawn in code after the Fluent 2 look of the real console (Slovak UI); no vendor artwork.
 * Sizes follow the mock's own width (container queries), not the viewport.
 */

type IconName =
  | "waffle"
  | "search"
  | "bell"
  | "gear"
  | "help"
  | "menu"
  | "home"
  | "user"
  | "group"
  | "card"
  | "wrench"
  | "chevronDown"
  | "chevronUp"
  | "chevronRight"
  | "key"
  | "licence"
  | "filter"
  | "close"
  | "arrowUp"
  | "more";

const ICON_PATHS: Record<IconName, string> = {
  waffle:
    "M3 3h.01M8 3h.01M13 3h.01M3 8h.01M8 8h.01M13 8h.01M3 13h.01M8 13h.01M13 13h.01",
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10Zm3.6-1.4L14 14",
  bell: "M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3L4 11Zm2.5 3h3",
  gear:
    "M6.9 3.23 7.16 1.65h1.68l.26 1.58 1.5.61 1.3-.92 1.18 1.18-.92 1.3.61 1.5 1.58.26v1.68l-1.58.26-.61 1.5.92 1.3-1.18 1.18-1.3-.92-1.5.61-.26 1.58H7.16l-.26-1.58-1.5-.61-1.3.92-1.18-1.18.92-1.3-.61-1.5-1.58-.26V7.16l1.58-.26.61-1.5-.92-1.3L4.1 2.92l1.3.92 1.5-.61ZM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  help: "M5.8 6a2.2 2.2 0 1 1 3.4 1.9C8.4 8.5 8 9 8 10M8 12.6v.2",
  menu: "M2 4.5h12M2 8h12M2 11.5h12",
  home: "M2.5 7.5 8 2.5l5.5 5V13.5h-3.7V9.8H6.2v3.7H2.5V7.5Z",
  user: "M8 7.5a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM3 14c0-2.6 2-4.2 5-4.2s5 1.6 5 4.2",
  group:
    "M8 7.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4ZM4.2 13.5c0-2.2 1.5-3.6 3.8-3.6s3.8 1.4 3.8 3.6M3 6.8a1.5 1.5 0 1 0 0-3M13 6.8a1.5 1.5 0 1 1 0-3M1 11.5c0-1.3.6-2.2 1.7-2.6M15 11.5c0-1.3-.6-2.2-1.7-2.6",
  card: "M2 4h12v8.5H2V4Zm0 2.8h12M4 10h3",
  wrench:
    "M13.8 4.6a3.2 3.2 0 0 1-4.3 3L4.3 12.8a1.1 1.1 0 0 1-1.6-1.6L7.9 6a3.2 3.2 0 0 1 3.9-4.2L9.9 3.7l.4 1.5 1.5.4 2-1Z",
  chevronDown: "m3.5 6 4.5 4.5L12.5 6",
  chevronUp: "m3.5 10 4.5-4.5 4.5 4.5",
  chevronRight: "m6 3.5 4.5 4.5L6 12.5",
  key: "M10.2 9.4a3.7 3.7 0 1 0-3.5-2.5L2 11.6V14h2.4v-1.6H6v-1.6h1.4l.9-.9c.6.3 1.2.5 1.9.5ZM11.3 4.8h.01",
  licence: "M2 3.5h12v9H2v-9Zm2.5 3h4M4.5 9h2.5M10.2 9.2l1.1 1.1 2-2.3",
  filter: "M2.5 3.5h11L9.4 8.4v4.1l-2.8 1V8.4L2.5 3.5Z",
  close: "m4 4 8 8M12 4l-8 8",
  arrowUp: "M8 13V3.5M4.5 7 8 3.5 11.5 7",
  more: "M3.5 8h.01M8 8h.01M12.5 8h.01",
};

const DOT_ICONS: ReadonlySet<IconName> = new Set<IconName>(["waffle", "more"]);

function Icon({ name, className = "size-4" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={DOT_ICONS.has(name) ? 1.7 : 1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className}`}
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

interface NavItem {
  label: string;
  icon?: IconName;
  /** Indented child of the expanded "Používatelia" group. */
  child?: boolean;
  active?: boolean;
  expander?: "chevronDown" | "chevronUp";
}

const NAV: readonly NavItem[] = [
  { label: "Domov", icon: "home" },
  { label: "Používatelia", icon: "user", expander: "chevronUp" },
  { label: "Aktívni používatelia", child: true, active: true },
  { label: "Kontakty", child: true },
  { label: "Hosťujúci používatelia", child: true },
  { label: "Odstránení používatelia", child: true },
  { label: "Tímy a skupiny", icon: "group", expander: "chevronDown" },
  { label: "Fakturácia", icon: "card", expander: "chevronDown" },
  { label: "Nastavenie", icon: "wrench" },
];

interface ActiveUser {
  name: string;
  email: string;
  licence: string;
  selected?: boolean;
}

// prettier-ignore
const USERS: readonly ActiveUser[] = [
  { name: "Adam Balog", email: "balog@firma.example", licence: "Microsoft 365 Business Premium" },
  { name: "Faktúry", email: "faktury@firma.example", licence: "Bez licencie" },
  { name: "Ivan Ďurica", email: "durica@firma.example", licence: "Microsoft 365 Business Standard" },
  { name: "Jana Lukáčová", email: "lukacova@firma.example", licence: "Microsoft 365 Business Standard", selected: true },
  { name: "Lucia Vargová", email: "vargova@firma.example", licence: "Microsoft 365 Business Basic" },
  { name: "Marek Šimko", email: "simko@firma.example", licence: "Microsoft 365 Business Basic" },
  { name: "Martin Hudák", email: "hudak@firma.example", licence: "Microsoft 365 Business Standard" },
  { name: "Monika Tóthová", email: "tothova@firma.example", licence: "Microsoft 365 Business Standard" },
  { name: "Obchod", email: "obchod@firma.example", licence: "Exchange Online (Plan 1)" },
  { name: "Peter Novák", email: "novak@firma.example", licence: "Microsoft 365 Business Standard" },
  { name: "Recepcia", email: "recepcia@firma.example", licence: "Bez licencie" },
  { name: "Simona Petrová", email: "petrova@firma.example", licence: "Microsoft 365 Business Basic" },
  { name: "Sklad", email: "sklad@firma.example", licence: "Exchange Online (Plan 1)" },
  { name: "Správca IT", email: "spravca@firma.example", licence: "Microsoft 365 Business Premium" },
  { name: "Tomáš Krajčí", email: "krajci@firma.example", licence: "Microsoft 365 Business Standard" },
  { name: "Veronika Benková", email: "benkova@firma.example", licence: "Microsoft 365 Business Basic" },
  { name: "Zuzana Hrivnáková", email: "hrivnakova@firma.example", licence: "Microsoft 365 Business Basic" },
  { name: "Zvolávanie porád", email: "porady@firma.example", licence: "Bez licencie" },
];

interface Command {
  label: string;
  icon: IconName;
}

const COMMANDS: readonly Command[] = [
  { label: "Obnoviť heslo", icon: "key" },
  { label: "Spravovať licencie na produkty", icon: "licence" },
];

const FONT =
  "font-['Segoe_UI_Variable_Text','Segoe_UI',var(--font-wix-text),system-ui,sans-serif]";
const GRID =
  "grid grid-cols-[24px_112px_minmax(0,1fr)] @[440px]:grid-cols-[32px_134px_minmax(0,1fr)] @[520px]:grid-cols-[32px_134px_minmax(0,1fr)_200px] @[720px]:grid-cols-[32px_150px_minmax(0,1fr)_216px] items-center";

function Checkbox({ checked = false }: { checked?: boolean }) {
  return (
    <span
      className={`flex size-3.5 items-center justify-center rounded-full border ${
        checked ? "border-[#0F6CBD] bg-[#0F6CBD] text-white" : "border-[#616161] bg-white"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 16 16" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3.5 8.3 2.8 2.8 6.2-6.4" />
        </svg>
      )}
    </span>
  );
}

function TopBar() {
  return (
    <div className="flex h-10 flex-none items-center bg-[#323130] text-white @[440px]:h-11">
      <span className="flex h-full w-[34px] flex-none items-center justify-center @[440px]:w-11">
        <Icon name="waffle" />
      </span>
      <span className="flex-none text-[12px] font-semibold tracking-[-0.01em] whitespace-nowrap @[440px]:text-[14px] @[440px]:tracking-normal">
        Centrum spravovania služby Microsoft 365
      </span>
      <span className="mx-3 hidden h-6 min-w-0 flex-1 items-center gap-2 rounded-[4px] bg-white px-2 text-[12px] text-[#616161] @[720px]:flex">
        <Icon name="search" className="size-3.5" />
        Hľadať
      </span>
      <span className="ml-auto flex flex-none items-center gap-3.5 pr-2 pl-2 @[440px]:pr-2.5 @[720px]:ml-0 @[720px]:pl-0">
        <Icon name="bell" className="hidden size-4 @[440px]:block" />
        <Icon name="gear" className="hidden size-4 @[440px]:block" />
        <Icon name="help" className="hidden size-4 @[500px]:block" />
        <span className="flex size-6 items-center justify-center rounded-full bg-[#0F6CBD] text-[12px] font-semibold @[440px]:size-7">
          SI
        </span>
      </span>
    </div>
  );
}

function SideNav() {
  return (
    <div className="hidden w-[172px] flex-none flex-col border-r border-[#E0E0E0] bg-[#F0F0F0] pt-1 text-[12.5px] text-[#242424] @[720px]:flex">
      <span className="flex h-8 items-center pl-[14px] text-[#424242]">
        <Icon name="menu" />
      </span>
      {NAV.map((item) => (
        <span
          key={item.label}
          className={`relative flex h-[30px] items-center gap-2.5 whitespace-nowrap ${
            item.child ? "pr-1 pl-[34px] text-[12px]" : "pr-2 pl-[14px]"
          } ${item.active ? "font-semibold" : ""}`}
        >
          {item.active && (
            <span className="absolute top-[7px] bottom-[7px] left-[25px] w-[3px] rounded-full bg-[#0F6CBD]" />
          )}
          {item.icon && <Icon name={item.icon} className="size-4 text-[#424242]" />}
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
          {item.expander && <Icon name={item.expander} className="size-3 text-[#616161]" />}
        </span>
      ))}
      <span className="mx-3.5 mt-1.5 border-t border-[#D1D1D1]" />
      <span className="flex h-[34px] items-center gap-2.5 pl-[14px] whitespace-nowrap">
        <Icon name="more" className="size-4 text-[#424242]" />
        Zobraziť všetko
      </span>
    </div>
  );
}

function CommandBar() {
  return (
    <div className="mt-2 flex h-9 flex-none items-center overflow-hidden border-y border-[#E0E0E0] text-[12px] @[440px]:pr-3 whitespace-nowrap text-[#242424] @[440px]:text-[12.5px]">
      {COMMANDS.map((command) => (
        <span key={command.label} className="flex items-center gap-1.5 pr-2.5 @[440px]:pr-3">
          <Icon name={command.icon} className="size-4 text-[#0F6CBD]" />
          {command.label}
        </span>
      ))}
      <Icon name="more" className="hidden size-4 text-[#424242] @[440px]:block" />
      <span className="ml-auto hidden items-center gap-1.5 pl-1.5 text-[#424242] @[440px]:flex">
        Vybraté: 1
        <Icon name="close" className="size-3" />
      </span>
    </div>
  );
}

/** Microsoft 365: Active users with licences, one row selected for licence management. */
export function Microsoft365Mock() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet=""
      className={`skip-offscreen @container flex min-h-[400px] min-w-0 max-w-[740px] flex-[4_1_280px] flex-col overflow-hidden rounded-2xl border border-[#D6D6D6] bg-white text-left leading-[1.35] text-[#242424] antialiased select-none ${FONT}`}
    >
      <TopBar />
      <div className="flex min-h-0 flex-[1_1_0]">
        <SideNav />
        <div className="flex min-w-0 flex-1 flex-col pt-3 pl-3 @[440px]:pl-5">
          <div className="flex items-center gap-1 pr-3 text-[12px] text-[#616161]">
            Domov
            <Icon name="chevronRight" className="size-2.5" />
            <span className="truncate text-[#242424]">Aktívni používatelia</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 pr-3">
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="text-[18px] leading-[1.15] font-semibold tracking-[-0.01em] whitespace-nowrap">Aktívni používatelia</span>
              <span className="text-[12px] leading-none whitespace-nowrap text-[#616161]">{USERS.length} používateľov</span>
            </span>
            <span className="hidden h-7 w-[150px] flex-none items-center gap-2 rounded-[4px] border border-[#D1D1D1] border-b-[#616161] px-2 text-[12px] text-[#707070] @[440px]:flex">
              <Icon name="search" className="size-3.5 text-[#0F6CBD]" />
              <span className="truncate">Hľadať v zozname</span>
            </span>
            <Icon name="filter" className="size-4 text-[#424242] @[440px]:hidden" />
          </div>
          <CommandBar />
          <div className={`${GRID} h-8 flex-none border-b border-[#E0E0E0] text-[12px] font-semibold text-[#424242]`}>
            <span className="flex justify-start pl-0.5">
              <Checkbox />
            </span>
            <span className="flex min-w-0 items-center gap-1 whitespace-nowrap @[440px]:pr-2">
              <span className="truncate tracking-[-0.01em] @[440px]:tracking-normal">Zobrazované meno</span>
              <Icon name="arrowUp" className="hidden size-3 text-[#616161] @[440px]:block" />
            </span>
            <span className="hidden truncate pr-1 @[520px]:block">Meno používateľa</span>
            <span className="truncate">Licencie</span>
          </div>
          <div className="min-h-0 flex-[1_1_0] overflow-hidden">
            {USERS.map((user) => (
              <div
                key={user.email}
                className={`${GRID} h-[34px] border-b border-[#EBEBEB] text-[12px] @[440px]:h-8 @[440px]:text-[12.5px] ${
                  user.selected ? "bg-[#F0F0F0]" : ""
                }`}
              >
                <span className="flex justify-start pl-0.5">
                  <Checkbox checked={user.selected} />
                </span>
                <span className="flex min-w-0 items-center gap-1.5 pr-2">
                  <span className="truncate">{user.name}</span>
                  {user.selected && <Icon name="key" className="hidden size-3.5 text-[#0F6CBD] @[440px]:block" />}
                </span>
                <span className="hidden truncate pr-1 text-[#424242] @[520px]:block">{user.email}</span>
                <span className={`truncate pr-1 text-[12px] tracking-[-0.03em] @[440px]:text-[length:inherit] @[440px]:tracking-[inherit] ${user.licence === "Bez licencie" ? "text-[#707070]" : "text-[#424242]"}`}>
                  {user.licence}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
