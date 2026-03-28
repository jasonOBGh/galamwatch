"use client";
import { useEffect, useRef, useState } from "react";
import { YEAR_STATS } from "../data";

type Mode = "incidents" | "land";

export default function TrendChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);
  const [mode, setMode] = useState<Mode>("incidents");

  useEffect(() => {
    let Chart: any;
    import("chart.js/auto").then((mod) => {
      Chart = mod.default;
      if (!canvasRef.current) return;

      if (chartRef.current) chartRef.current.destroy();

      const labels = YEAR_STATS.map((d) => String(d.year));
      const data = mode === "incidents"
        ? YEAR_STATS.map((d) => d.incidents)
        : YEAR_STATS.map((d) => d.landLost);

      chartRef.current = new Chart(canvasRef.current, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: mode === "incidents" ? "Reported incidents" : "Land lost (km²)",
              data,
              backgroundColor: data.map((_, i) =>
                `rgba(184, 125, 53, ${0.4 + (i / data.length) * 0.6})`
              ),
              borderRadius: 4,
              borderSkipped: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#1a1510",
              borderColor: "rgba(180,130,60,0.3)",
              borderWidth: 1,
              titleColor: "#f0e8d8",
              bodyColor: "#8a7a62",
            },
          },
          scales: {
            x: {
              grid: { color: "rgba(180,130,60,0.05)" },
              ticks: { color: "#8a7a62", font: { family: "'DM Mono'" } },
            },
            y: {
              grid: { color: "rgba(180,130,60,0.08)" },
              ticks: { color: "#8a7a62", font: { family: "'DM Mono'" } },
            },
          },
        },
      });
    });

    return () => { if (chartRef.current) chartRef.current.destroy(); };
  }, [mode]);

  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Trend (2019–2024)
        </h2>
        <div className="flex gap-2">
          {(["incidents", "land"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="text-xs px-3 py-1 rounded-full transition-colors font-mono"
              style={{
                background: mode === m ? "var(--c-earth)" : "var(--surface2)",
                color: mode === m ? "#fff" : "var(--text-muted)",
                border: "0.5px solid var(--border)",
              }}
            >
              {m === "incidents" ? "Incidents" : "Land lost"}
            </button>
          ))}
        </div>
      </div>
      <div style={{ position: "relative", height: "200px" }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
