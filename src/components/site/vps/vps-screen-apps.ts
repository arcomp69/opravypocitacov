/**
 * Made-up business programs shown on the decorative remote-desktop screen, one
 * per plan: accounting, warehouse, and a company-wide system. They only
 * illustrate that the server runs whatever Windows program the company uses.
 */

export type RowStatus = "ok" | "warn" | "bad";

export interface AppRow {
  code: string;
  label: string;
  /** Third column; dropped on the narrowest screens. */
  extra: string;
  /** Right-aligned figure. */
  figure: string;
  status: RowStatus;
  selected?: boolean;
}

export interface AppNavGroup {
  heading: string;
  items: readonly string[];
}

export interface ScreenApp {
  /** Window title. */
  title: string;
  /** Sprite icon of the program (title bar, desktop, taskbar). */
  icon: string;
  /** Label of the desktop shortcut. */
  shortcut: string;
  menu: readonly string[];
  primaryTool: string;
  search: string;
  nav: readonly AppNavGroup[];
  columns: readonly [string, string, string, string, string];
  statusLabels: Record<RowStatus, string>;
  rows: readonly AppRow[];
  footLeft: string;
  footRight: string;
}

const ACCOUNTING: ScreenApp = {
  title: "Účtovníctvo 2026 – Vydané faktúry",
  icon: "doc",
  shortcut: "Účtovníctvo",
  menu: ["Súbor", "Evidencia", "Doklady", "Banka", "Zostavy", "Nástroje", "Pomocník"],
  primaryTool: "Nová faktúra",
  search: "Hľadať doklad",
  nav: [
    { heading: "Fakturácia", items: ["Vydané faktúry", "Prijaté faktúry", "Zálohové faktúry"] },
    { heading: "Financie", items: ["Banka", "Pokladňa", "Účtovný denník"] },
    { heading: "Evidencia", items: ["Adresár", "Sklad", "Majetok", "Mzdy"] },
  ],
  columns: ["Číslo", "Odberateľ", "Splatnosť", "Suma", "Stav"],
  statusLabels: { ok: "Uhradená", warn: "Neuhradená", bad: "Po splatnosti" },
  rows: [
    { code: "20260412", label: "Firma Alfa", extra: "01. 01. 2027", figure: "1 248,00 €", status: "warn" },
    { code: "20260411", label: "Firma Beta", extra: "31. 12. 2026", figure: "396,50 €", status: "warn", selected: true },
    { code: "20260410", label: "Firma Gama", extra: "29. 12. 2026", figure: "2 870,00 €", status: "ok" },
    { code: "20260409", label: "Firma Delta", extra: "26. 12. 2026", figure: "154,80 €", status: "ok" },
    { code: "20260408", label: "Firma Kappa", extra: "24. 12. 2026", figure: "3 610,00 €", status: "ok" },
    { code: "20260407", label: "Firma Alfa", extra: "19. 12. 2026", figure: "720,00 €", status: "bad" },
    { code: "20260406", label: "Firma Omega", extra: "17. 12. 2026", figure: "1 092,40 €", status: "ok" },
    { code: "20260405", label: "Firma Sigma", extra: "15. 12. 2026", figure: "468,00 €", status: "ok" },
    { code: "20260404", label: "Firma Beta", extra: "12. 12. 2026", figure: "2 215,00 €", status: "ok" },
    { code: "20260403", label: "Firma Lambda", extra: "10. 12. 2026", figure: "936,00 €", status: "ok" },
  ],
  footLeft: "Doklady: 412 · Označené: 1",
  footRight: "Používateľ: ucto1",
};

const WAREHOUSE: ScreenApp = {
  title: "Sklad a predaj – Skladové karty",
  icon: "box",
  shortcut: "Sklad",
  menu: ["Súbor", "Sklad", "Predaj", "Nákup", "Zostavy", "Nástroje", "Pomocník"],
  primaryTool: "Nová karta",
  search: "Hľadať tovar",
  nav: [
    { heading: "Sklad", items: ["Skladové karty", "Príjemky", "Výdajky"] },
    { heading: "Predaj", items: ["Objednávky", "Vydané faktúry", "Cenníky"] },
    { heading: "Evidencia", items: ["Odberatelia", "Dodávatelia", "Inventúra"] },
  ],
  columns: ["Kód", "Názov", "MJ", "Množstvo", "Stav"],
  statusLabels: { ok: "Skladom", warn: "Dochádza", bad: "Vypredané" },
  rows: [
    { code: "T-01042", label: "Skrutka M8", extra: "ks", figure: "2 400", status: "ok" },
    { code: "T-01043", label: "Matica M8", extra: "ks", figure: "3 150", status: "ok", selected: true },
    { code: "T-01044", label: "Podložka", extra: "ks", figure: "180", status: "warn" },
    { code: "T-01051", label: "Kotva M10", extra: "ks", figure: "640", status: "ok" },
    { code: "T-01058", label: "Hmoždinka", extra: "bal", figure: "96", status: "ok" },
    { code: "T-01063", label: "Tmel biely", extra: "ks", figure: "0", status: "bad" },
    { code: "T-01070", label: "Páska 48 mm", extra: "ks", figure: "212", status: "ok" },
    { code: "T-01074", label: "Vrták 8 mm", extra: "ks", figure: "58", status: "ok" },
    { code: "T-01081", label: "Rukavice", extra: "pár", figure: "34", status: "warn" },
    { code: "T-01086", label: "Kábel 3×1,5", extra: "m", figure: "1 850", status: "ok" },
  ],
  footLeft: "Karty: 1 286 · Označené: 1",
  footRight: "Používateľ: sklad2",
};

const COMPANY_SYSTEM: ScreenApp = {
  title: "Ekonomický systém – Zákazky",
  icon: "grid",
  shortcut: "Zákazky",
  menu: ["Súbor", "Obchod", "Sklad", "Financie", "Zostavy", "Nástroje", "Pomocník"],
  primaryTool: "Nová zákazka",
  search: "Hľadať zákazku",
  nav: [
    { heading: "Obchod", items: ["Zákazky", "Ponuky", "Objednávky"] },
    { heading: "Financie", items: ["Faktúry", "Banka", "Pokladňa"] },
    { heading: "Evidencia", items: ["Partneri", "Sklad", "Majetok", "Mzdy"] },
  ],
  columns: ["Číslo", "Zákazník", "Termín", "Hodnota", "Stav"],
  statusLabels: { ok: "Dokončená", warn: "V realizácii", bad: "Po termíne" },
  rows: [
    { code: "Z26-0187", label: "Firma Alfa", extra: "22. 01. 2027", figure: "4 820,00 €", status: "warn" },
    { code: "Z26-0186", label: "Firma Sigma", extra: "15. 01. 2027", figure: "1 960,00 €", status: "warn", selected: true },
    { code: "Z26-0185", label: "Firma Beta", extra: "12. 01. 2027", figure: "7 340,00 €", status: "warn" },
    { code: "Z26-0184", label: "Firma Kappa", extra: "08. 01. 2027", figure: "2 480,00 €", status: "warn" },
    { code: "Z26-0183", label: "Firma Gama", extra: "18. 12. 2026", figure: "3 150,00 €", status: "bad" },
    { code: "Z26-0182", label: "Firma Omega", extra: "17. 12. 2026", figure: "5 610,00 €", status: "ok" },
    { code: "Z26-0181", label: "Firma Delta", extra: "15. 12. 2026", figure: "890,00 €", status: "ok" },
    { code: "Z26-0180", label: "Firma Lambda", extra: "11. 12. 2026", figure: "6 275,00 €", status: "ok" },
    { code: "Z26-0179", label: "Firma Alfa", extra: "09. 12. 2026", figure: "1 420,00 €", status: "ok" },
    { code: "Z26-0178", label: "Firma Beta", extra: "04. 12. 2026", figure: "2 730,00 €", status: "ok" },
  ],
  footLeft: "Zákazky: 268 · Označené: 1",
  footRight: "Používateľ: obchod3",
};

/** Program shown for plan 1, 2 and 3. */
export const SCREEN_APPS: readonly [ScreenApp, ScreenApp, ScreenApp] = [
  ACCOUNTING,
  WAREHOUSE,
  COMPANY_SYSTEM,
];
