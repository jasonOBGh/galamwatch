export type PollutionLevel = "critical" | "severe" | "moderate" | "low";

export interface River {
  name: string;
  region: string;
  pollutionPct: number;
  level: PollutionLevel;
  lat: number;
  lng: number;
  description: string;
}

export interface Region {
  name: string;
  level: PollutionLevel;
  mineCount: number;
  lat: number;
  lng: number;
  notes: string;
}

export interface YearStat {
  year: number;
  incidents: number;
  landLost: number; // km²
}

export const RIVERS: River[] = [
  {
    name: "Pra",
    region: "Western / Central",
    pollutionPct: 92,
    level: "critical",
    lat: 5.35,
    lng: -1.72,
    description:
      "One of Ghana's longest rivers. Mercury contamination from amalgamation has rendered large stretches undrinkable. Communities downstream face serious health risks.",
  },
  {
    name: "Ankobra",
    region: "Western",
    pollutionPct: 86,
    level: "critical",
    lat: 5.1,
    lng: -2.25,
    description:
      "The Ankobra basin is a hotspot for dredging operations. Heavy metal levels exceed WHO safe limits.",
  },
  {
    name: "Birim",
    region: "Eastern",
    pollutionPct: 78,
    level: "severe",
    lat: 6.15,
    lng: -0.95,
    description:
      "Primary source of drinking water for parts of Eastern Region. Turbidity from alluvial mining has escalated sharply since 2020.",
  },
  {
    name: "Offin",
    region: "Ashanti / Central",
    pollutionPct: 71,
    level: "severe",
    lat: 5.9,
    lng: -1.6,
    description:
      "Feeds into the Pra. Mining activities in the Ashanti Region have heavily degraded water quality.",
  },
  {
    name: "Tano",
    region: "Bono / Western North",
    pollutionPct: 54,
    level: "severe",
    lat: 7.3,
    lng: -2.5,
    description:
      "Once relatively pristine. Reports of illegal mining in the upper Tano catchment are increasing.",
  },
  {
    name: "Volta",
    region: "Volta / Greater Accra",
    pollutionPct: 37,
    level: "moderate",
    lat: 8.2,
    lng: -0.15,
    description:
      "The largest river system. Upstream mining poses a growing threat to the Akosombo dam and downstream communities.",
  },
];

export const REGIONS: Region[] = [
  {
    name: "Western Region",
    level: "critical",
    mineCount: 340,
    lat: 5.55,
    lng: -2.1,
    notes: "Gold-rich forest zone. Highest density of both licensed and illegal operations.",
  },
  {
    name: "Ashanti Region",
    level: "critical",
    mineCount: 290,
    lat: 6.68,
    lng: -1.62,
    notes: "Historic gold heartland. Urban-proximate sites are increasingly common.",
  },
  {
    name: "Eastern Region",
    level: "severe",
    mineCount: 180,
    lat: 6.5,
    lng: -0.5,
    notes: "Forest reserves under siege. Several river headwaters originate here.",
  },
  {
    name: "Central Region",
    level: "severe",
    mineCount: 130,
    lat: 5.5,
    lng: -1.2,
    notes: "Coastal aquifers at risk. Pra delta communities report fish disappearing.",
  },
  {
    name: "Bono Region",
    level: "moderate",
    mineCount: 70,
    lat: 7.75,
    lng: -2.9,
    notes: "Emerging galamsey presence spreading from Western North.",
  },
];

export const YEAR_STATS: YearStat[] = [
  { year: 2019, incidents: 840, landLost: 310 },
  { year: 2020, incidents: 1100, landLost: 420 },
  { year: 2021, incidents: 1380, landLost: 540 },
  { year: 2022, incidents: 1650, landLost: 680 },
  { year: 2023, incidents: 1920, landLost: 820 },
  { year: 2024, incidents: 2280, landLost: 990 },
];

export const KEY_STATS = [
  { label: "Land affected", value: "~1M acres", sub: "of farmland & forest" },
  { label: "Rivers polluted", value: "14+", sub: "major waterways" },
  { label: "Communities impacted", value: "300+", sub: "across 5 regions" },
  { label: "Forest cover lost", value: "35%", sub: "of reserves since 2010" },
  { label: "Mercury cases", value: "6,000+", sub: "reported health incidents" },
  { label: "Illegal sites", value: "2,280+", sub: "reported in 2024" },
];

export const LEVEL_COLOR: Record<PollutionLevel, string> = {
  critical: "#c0392b",
  severe:   "#d4841a",
  moderate: "#2980b9",
  low:      "#27ae60",
};

export const LEVEL_LABEL: Record<PollutionLevel, string> = {
  critical: "Critical",
  severe:   "Severe",
  moderate: "Moderate",
  low:      "Low",
};
