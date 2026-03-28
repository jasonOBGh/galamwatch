"use client";
interface Props { label: string; value: string; sub: string; }

export default function StatCard({ label, value, sub }: Props) {
  return (
    <div
      style={{ background: "var(--surface)", border: "0.5px solid var(--border)" }}
      className="rounded-xl p-4"
    >
      <p style={{ color: "var(--text-muted)" }} className="text-xs uppercase tracking-widest mb-1 font-mono">
        {label}
      </p>
      <p className="text-2xl font-display font-semibold" style={{ color: "var(--text)" }}>
        {value}
      </p>
      <p style={{ color: "var(--text-muted)" }} className="text-xs mt-1">
        {sub}
      </p>
    </div>
  );
}
