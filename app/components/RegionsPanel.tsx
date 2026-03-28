"use client";
import { REGIONS, LEVEL_COLOR, LEVEL_LABEL } from "../data";

export default function RegionsPanel() {
  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-5"
    >
      <h2 className="font-display text-sm uppercase tracking-widest mb-4" style={{ color: "var(--text-muted)" }}>
        Most affected regions
      </h2>
      <div className="space-y-2">
        {REGIONS.map((reg) => (
          <div
            key={reg.name}
            className="flex items-start gap-3 rounded-lg p-3"
            style={{ background: "var(--surface2)", border: "0.5px solid var(--border)" }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
              style={{ background: LEVEL_COLOR[reg.level] }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium" style={{ color: "var(--text)" }}>
                  {reg.name}
                </span>
                <span className="text-xs font-mono shrink-0" style={{ color: LEVEL_COLOR[reg.level] }}>
                  {LEVEL_LABEL[reg.level]}
                </span>
              </div>
              <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {reg.notes}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
