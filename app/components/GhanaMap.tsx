"use client";
import { useEffect, useRef, useState } from "react";

type Level = "critical" | "severe" | "moderate";
type SiteType = "community" | "river" | "forest";

interface Site {
  name: string;
  lat: number;
  lng: number;
  level: Level;
  type: SiteType;
  region: string;
  impact: string;
  detail: string;
}

const LEVEL_COLOR: Record<Level, string> = {
  critical: "#c0392b",
  severe:   "#d4841a",
  moderate: "#2980b9",
};

// Real specific communities, rivers, and forest reserves affected by galamsey
const SITES: Site[] = [
  // Western Region — worst hit
  {
    name: "Prestea",
    lat: 5.4333, lng: -2.1333,
    level: "critical", type: "community", region: "Western Region",
    impact: "Community water source destroyed",
    detail: "Prestea's streams have been heavily contaminated by mercury from amalgamation. Residents report skin rashes and children with neurological symptoms. Fish have disappeared from local waterways.",
  },
  {
    name: "Bogoso",
    lat: 5.5333, lng: -2.05,
    level: "critical", type: "community", region: "Western Region",
    impact: "Over 500 illegal pits surrounding town",
    detail: "Bogoso is surrounded by thousands of illegal pits. Farmland has been rendered unusable and the town's water treatment plant draws from a visibly brown river.",
  },
  {
    name: "Tarkwa",
    lat: 5.3, lng: -1.9833,
    level: "critical", type: "community", region: "Western Region",
    impact: "Land subsidence from illegal tunneling",
    detail: "Home to major licensed mines but surrounded by illegal operations. Ground subsidence from unlicensed tunneling has damaged homes. River Bonsa runs orange.",
  },
  {
    name: "Awaso",
    lat: 6.2, lng: -2.35,
    level: "severe", type: "community", region: "Western North Region",
    impact: "Degraded farmland, displaced families",
    detail: "Formerly a farming community. Chinese-owned illegal dredging operations have displaced over 300 families and converted fertile land into wastelands.",
  },
  {
    name: "Ankobra River",
    lat: 5.1, lng: -2.25,
    level: "critical", type: "river", region: "Western Region",
    impact: "Mercury contamination — WHO limits exceeded",
    detail: "The Ankobra basin is a hotspot for dredging. Heavy metal concentrations including mercury, arsenic and lead far exceed WHO safe limits. The river was once used for drinking water.",
  },
  {
    name: "Pra River — Daboase",
    lat: 5.44, lng: -1.72,
    level: "critical", type: "river", region: "Central/Western",
    impact: "Undrinkable — serves 4M+ downstream",
    detail: "The Pra is Ghana's most polluted major river. At Daboase, turbidity and mercury levels are at historic highs. Over 4 million people downstream rely on this water system.",
  },
  {
    name: "Wassa Akropong",
    lat: 5.6833, lng: -2.0,
    level: "critical", type: "community", region: "Western Region",
    impact: "Entire community water supply contaminated",
    detail: "This Wassa community has had its only water source — the Offin River tributary — rendered toxic. Women walk hours daily for clean water. Child malnutrition has risen sharply.",
  },

  // Ashanti Region
  {
    name: "Obuasi",
    lat: 6.2, lng: -1.6667,
    level: "critical", type: "community", region: "Ashanti Region",
    impact: "Galamsey in active mining concessions",
    detail: "Obuasi, home to AngloGold Ashanti, has thousands of illegal miners (galamseyers) operating within licensed concessions. Tunnel collapses have killed dozens. Surface water is heavily polluted.",
  },
  {
    name: "Dunkwa-on-Offin",
    lat: 5.9667, lng: -1.7833,
    level: "critical", type: "community", region: "Central Region",
    impact: "River Offin turned orange-brown",
    detail: "The Offin River through Dunkwa has turned visibly orange from suspended sediment. The town's water treatment plant has repeatedly broken down due to extreme turbidity. Cholera outbreaks reported.",
  },
  {
    name: "Manso Nkwanta",
    lat: 6.0833, lng: -1.8167,
    level: "severe", type: "community", region: "Ashanti Region",
    impact: "Forest reserve encroachment",
    detail: "Illegal miners have encroached deep into the Manso Forest Reserve. Over 2,000 hectares of forest cover destroyed. The community has lost its cocoa and subsistence farming base.",
  },
  {
    name: "Birim River — Oda",
    lat: 5.9167, lng: -0.9833,
    level: "severe", type: "river", region: "Eastern Region",
    impact: "Primary drinking source for Eastern Region",
    detail: "The Birim feeds drinking water plants for Koforidua and surrounding towns. Since 2020, turbidity has made treatment increasingly difficult. Fish populations have collapsed.",
  },

  // Eastern Region
  {
    name: "Kyebi",
    lat: 6.0833, lng: -0.4833,
    level: "severe", type: "community", region: "Eastern Region",
    impact: "Pra headwaters threatened",
    detail: "Kyebi sits near the headwaters of the Pra system. Mining upstream has degraded water quality reaching the town. The traditional ruler (Okyenhene) has been a vocal opponent of galamsey.",
  },
  {
    name: "Atiwa Forest Reserve",
    lat: 6.3333, lng: -0.5833,
    level: "critical", type: "forest", region: "Eastern Region",
    impact: "Biodiversity hotspot — severely encroached",
    detail: "Atiwa is a globally significant biodiversity hotspot and the source of rivers serving 5 million people. It narrowly avoided bauxite mining but faces ongoing illegal gold mining along its edges.",
  },
  {
    name: "Akyem Abuakwa",
    lat: 6.1167, lng: -0.6,
    level: "severe", type: "community", region: "Eastern Region",
    impact: "Farmland and river systems degraded",
    detail: "Multiple communities in Akyem Abuakwa have lost farmland to illegal mining pits. Local streams that once supported fishing and irrigation are now silted and polluted.",
  },

  // Bono / Western North
  {
    name: "Tano River — Bechem",
    lat: 7.15, lng: -2.3167,
    level: "severe", type: "river", region: "Bono East Region",
    impact: "Upstream mining expanding rapidly",
    detail: "Illegal mining in the upper Tano catchment near Bechem is accelerating. Sediment loads have increased 300% since 2019. Communities downstream are reporting health concerns.",
  },
  {
    name: "Sui Forest Reserve",
    lat: 6.3833, lng: -2.5667,
    level: "severe", type: "forest", region: "Western North Region",
    impact: "Illegal mining inside protected forest",
    detail: "The Sui River Forest Reserve has been extensively invaded by illegal miners. Satellite imagery shows large clearing operations within the protected boundaries.",
  },

  // Central Region
  {
    name: "Assin Fosu",
    lat: 5.7167, lng: -1.2833,
    level: "moderate", type: "community", region: "Central Region",
    impact: "Pra River pollution reaching farmlands",
    detail: "Downstream of major mining activity, Assin Fosu farmers report that irrigation from the Pra has begun to affect crop yields. Fish kills are increasingly common.",
  },
];

const TYPE_ICONS: Record<SiteType, string> = {
  community: "⬤",
  river: "◆",
  forest: "▲",
};

export default function GhanaMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapIdRef = useRef(`gw-map-${Math.random().toString(36).slice(2, 8)}`);
  const leafletRef = useRef<any>(null);
  const [activeType, setActiveType] = useState<SiteType | "all">("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;

    // Destroy any existing map first
    if (leafletRef.current) {
      leafletRef.current.remove();
      leafletRef.current = null;
    }

    const el = document.getElementById(mapIdRef.current);
    if (!el) return;

    import("leaflet").then((L) => {
      // Prevent re-init if already has _leaflet_id
      if ((el as any)._leaflet_id) {
        (el as any)._leaflet_id = null;
      }

      const map = L.map(el, {
        center: [6.8, -1.6],
        zoom: 7,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      leafletRef.current = map;

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        {
          attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 16,
        }
      ).addTo(map);

      const filtered = activeType === "all" ? SITES : SITES.filter(s => s.type === activeType);

      filtered.forEach((site) => {
        const color = LEVEL_COLOR[site.level];
        const radius = site.type === "community" ? 9 : site.type === "river" ? 8 : 10;
        const shape = site.type === "forest" ? "square" : "circle";

        let marker: any;
        if (shape === "square") {
          const icon = L.divIcon({
            className: "",
            html: `<div style="
              width:${radius * 2}px;height:${radius * 2}px;
              background:${color}bb;
              border:2px solid ${color};
              transform:rotate(45deg);
            "></div>`,
            iconAnchor: [radius, radius],
          });
          marker = L.marker([site.lat, site.lng], { icon }).addTo(map);
        } else {
          marker = L.circleMarker([site.lat, site.lng], {
            radius,
            fillColor: color,
            color,
            weight: 1.5,
            opacity: 1,
            fillOpacity: site.type === "river" ? 0.5 : 0.8,
            ...(site.type === "river" ? { dashArray: "4 2" } : {}),
          }).addTo(map);
        }

        marker.bindPopup(
          `<div style="font-family:'DM Sans',sans-serif;min-width:200px;max-width:260px;">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <span style="
                font-size:10px;padding:2px 7px;border-radius:20px;
                background:${color}22;color:${color};font-weight:600;
              ">${site.level.toUpperCase()}</span>
              <span style="font-size:10px;color:#888;text-transform:capitalize;">${site.type}</span>
            </div>
            <strong style="font-size:14px;display:block;margin-bottom:2px;">${site.name}</strong>
            <div style="font-size:11px;color:#888;margin-bottom:8px;">${site.region}</div>
            <div style="font-size:12px;color:${color};font-weight:500;margin-bottom:6px;">⚠ ${site.impact}</div>
            <div style="font-size:11px;color:#666;line-height:1.6;">${site.detail}</div>
          </div>`,
          { maxWidth: 280 }
        );
      });
    });

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
      }
    };
  }, [mounted, activeType]);

  const filters: { key: SiteType | "all"; label: string }[] = [
    { key: "all", label: `All (${SITES.length})` },
    { key: "community", label: `Communities (${SITES.filter(s => s.type === "community").length})` },
    { key: "river", label: `Rivers (${SITES.filter(s => s.type === "river").length})` },
    { key: "forest", label: `Forests (${SITES.filter(s => s.type === "forest").length})` },
  ];

  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-5"
    >
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <h2 className="font-display text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Affected communities &amp; sites — Ghana
        </h2>
        <div className="flex gap-2 flex-wrap">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveType(f.key)}
              className="text-xs px-3 py-1 rounded-full transition-colors font-mono"
              style={{
                background: activeType === f.key ? "var(--c-earth)" : "var(--surface2)",
                color: activeType === f.key ? "#fff" : "var(--text-muted)",
                border: "0.5px solid var(--border)",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id={mapIdRef.current}
        style={{ height: "420px", borderRadius: "10px", overflow: "hidden" }}
      />

      <div className="flex flex-wrap gap-4 mt-3">
        {[
          { color: "#c0392b", label: "Critical" },
          { color: "#d4841a", label: "Severe" },
          { color: "#2980b9", label: "Moderate" },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: l.color }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{l.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-3 ml-auto text-xs" style={{ color: "var(--text-muted)" }}>
          <span>⬤ Community</span>
          <span>◆ River</span>
          <span>▲ Forest</span>
          <span>· Click any marker for details</span>
        </div>
      </div>
    </div>
  );
}
