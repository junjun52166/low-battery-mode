"use client";

import { STATE_META, type StateType } from "@/lib/types";

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-5">
      <h1 className="text-xl font-semibold text-haze-200">{title}</h1>
      {subtitle ? (
        <p className="mt-1 text-sm text-haze-500">{subtitle}</p>
      ) : null}
    </header>
  );
}

export function StatePill({
  state,
  size = "md",
}: {
  state: StateType;
  size?: "sm" | "md";
}) {
  const meta = STATE_META[state];
  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full ${pad}`}
      style={{
        background: `${meta.color}1f`,
        color: meta.color,
        border: `1px solid ${meta.color}40`,
      }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: meta.color }}
      />
      {meta.label}
    </span>
  );
}

export function Empty({ text }: { text: string }) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-2 h-10 w-10 rounded-full bg-ink-500/60" />
      <p className="text-sm text-haze-500">{text}</p>
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="card p-4">
      <p className="text-xs text-haze-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-haze-200">{value}</p>
      {hint ? <p className="mt-0.5 text-xs text-haze-500">{hint}</p> : null}
    </div>
  );
}
