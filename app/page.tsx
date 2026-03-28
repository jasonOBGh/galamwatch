import dynamic from "next/dynamic";
import StatCard from "./components/StatCard";
import RiverHealthPanel from "./components/RiverHealthPanel";
import RegionsPanel from "./components/RegionsPanel";
import NewsFeed from "./components/NewsFeed";
import { KEY_STATS } from "./data";

// Map and Chart need client-side only (no SSR)
const GhanaMap = dynamic(() => import("./components/GhanaMap"), { ssr: false });
const TrendChart = dynamic(() => import("./components/TrendChart"), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <circle cx="11" cy="11" r="9" stroke="#b87d35" strokeWidth="1.5" />
                    <path d="M6 14c1.5-2.5 3.5-4 5-4s3.5 1.5 5 4" stroke="#b87d35" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="11" cy="8" r="2.5" fill="#b87d35" />
                  </svg>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight" style={{ color: "var(--text)" }}>
                  GalamWatch
                </h1>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded-full"
                  style={{ background: "#c0392b22", color: "#c0392b", border: "0.5px solid #c0392b44" }}
                >
                  LIVE
                </span>
              </div>
              <p className="text-sm md:text-base" style={{ color: "var(--text-muted)" }}>
                Open-data dashboard tracking the impact of <em>galamsey</em> — illegal small-scale mining — on Ghana's rivers, forests, and communities.
              </p>
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                Data: EPA Ghana · Rainforest Alliance · Public reports
              </span>
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
          </div>
        </header>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {KEY_STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Map (full width) */}
        <div className="mb-6">
          <GhanaMap />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <RiverHealthPanel />
          <RegionsPanel />
        </div>

        {/* Trend + News */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <TrendChart />
          <NewsFeed />
        </div>

        {/* Footer */}
        <footer className="border-t pt-6" style={{ borderColor: "var(--border)" }}>
          <div className="flex flex-col md:flex-row gap-3 justify-between items-start">
            <div>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Built to raise awareness about galamsey's devastating impact on Ghana. Data is approximate and sourced from public reports.
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                Want to contribute? Open a PR on{" "}
                <a
                  href="https://github.com"
                  className="underline"
                  style={{ color: "var(--c-earth)" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
            <p className="text-xs font-mono shrink-0" style={{ color: "var(--text-muted)" }}>
              GalamWatch · Open source · Ghana
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
