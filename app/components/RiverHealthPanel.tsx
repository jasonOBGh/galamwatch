"use client";
import { useState } from "react";
import { RIVERS, LEVEL_COLOR, LEVEL_LABEL, River } from "../data";

export default function RiverHealthPanel() {
  const [selected, setSelected] = useState<River | null>(null);

  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-5"
    >
      <h2 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
        River health index
      </h2>

      <div className="space-y-3">
        {RIVERS.map((r) => (
          <button
            key={r.name}
            onClick={() => setSelected(selected?.name === r.name ? null : r)}
            className="w-full text-left group"
          >
            <div className="flex items-center gap-3 mb-1">
              <span className="text-sm font-medium w-20 shrink-0" style={{ color: "var(--text)" }}>
                {r.name}
              </span>
              <div
                className="flex-1 h-2 rounded-full overflow-hidden"
                style={{ background: "var(--surface2)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${r.pollutionPct}%`,
                    background: LEVEL_COLOR[r.level],
                  }}
                />
              </div>
              <span
                className="text-xs w-16 text-right shrink-0 font-mono"
                style={{ color: LEVEL_COLOR[r.level] }}
              >
                {LEVEL_LABEL[r.level]}
              </span>
            </div>

            {selected?.name === r.name && (
              <div
                className="mt-2 ml-24 text-xs leading-relaxed rounded-lg p-3"
                style={{ color: "var(--text-muted)", background: "var(--surface2)", border: "0.5px solid var(--border)" }}
              >
                <span className="font-mono" style={{ color: "var(--text)" }}>{r.region}</span>
                {" — "}
                {r.description}
              </div>
            )}
          </button>
        ))}
      </div>

      <p className="text-xs mt-4" style={{ color: "var(--text-muted)" }}>
        Bar = pollution index (higher → worse). Click a river for details.
      </p>
    </div>
  );
}
