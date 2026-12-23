/** Small pieces shared by the decorative screens of the VPS panel. */

/** One value per plan; the stylesheet shows the one that matches `data-plan`. */
export type PlanTriple = readonly [string, string, string];

export interface PlanUsage {
  host: string;
  name: string;
  cores: string;
  ram: string;
  disk: string;
  cpuLoad: string;
  ramUsed: string;
  diskUsed: string;
  logins: string;
}

/** Made-up server of each plan. */
export const PLAN_USAGE: readonly [PlanUsage, PlanUsage, PlanUsage] = [
  {
    host: "uctovnictvo-01",
    name: "Jednoosobová firma",
    cores: "6 jadier",
    ram: "8 GB RAM",
    disk: "150 GB SSD",
    cpuLoad: "7 %",
    ramUsed: "3,4 GB",
    diskUsed: "38 GB",
    logins: "ucto1",
  },
  {
    host: "sklad-01",
    name: "Malá kancelária",
    cores: "8 jadier",
    ram: "16 GB RAM",
    disk: "300 GB SSD",
    cpuLoad: "11 %",
    ramUsed: "6,2 GB",
    diskUsed: "84 GB",
    logins: "sklad1, sklad2",
  },
  {
    host: "firma-01",
    name: "Menšia firma",
    cores: "16 jadier",
    ram: "32 GB RAM",
    disk: "600 GB SSD",
    cpuLoad: "14 %",
    ramUsed: "13,8 GB",
    diskUsed: "212 GB",
    logins: "obchod1 až obchod5",
  },
];

export function pick(key: keyof PlanUsage): PlanTriple {
  return [PLAN_USAGE[0][key], PLAN_USAGE[1][key], PLAN_USAGE[2][key]];
}

/** Icon from the sprite rendered by VpsSprite. */
export function Ico({ name }: { name: string }) {
  return (
    <svg>
      <use href={`#vx-i-${name}`} />
    </svg>
  );
}

/** The same text for each of the three plans; the stylesheet shows one. */
export function ByPlan({ values }: { values: PlanTriple }) {
  return (
    <>
      <span className="vx-p1">{values[0]}</span>
      <span className="vx-p2">{values[1]}</span>
      <span className="vx-p3">{values[2]}</span>
    </>
  );
}
