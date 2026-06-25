"use client";

import { STATE_META, STATE_ORDER, type StateType } from "@/lib/types";

export function Scale({
  label,
  value,
  onChange,
  lowHint,
  highHint,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  lowHint?: string;
  highHint?: string;
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              className={`h-11 flex-1 rounded-xl border text-sm transition active:scale-95 ${
                active
                  ? "border-haze-200/40 bg-haze-200 text-ink-900 font-semibold"
                  : "border-white/5 bg-ink-600/60 text-haze-400"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      {(lowHint || highHint) && (
        <div className="mt-1 flex justify-between text-[10px] text-haze-500">
          <span>{lowHint}</span>
          <span>{highHint}</span>
        </div>
      )}
    </div>
  );
}

export function StatePicker({
  value,
  onChange,
}: {
  value: StateType | null;
  onChange: (s: StateType) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-2">
      {STATE_ORDER.map((s) => {
        const meta = STATE_META[s];
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            onClick={() => onChange(s)}
            className="flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition active:scale-[0.99]"
            style={{
              borderColor: active ? `${meta.color}80` : "rgba(255,255,255,0.05)",
              background: active ? `${meta.color}18` : "rgba(30,36,51,0.6)",
            }}
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: meta.color }}
            />
            <span className="flex-1">
              <span className="text-sm text-haze-200">{meta.label}</span>
              <span className="ml-2 text-xs text-haze-500">{meta.desc}</span>
            </span>
            {active && (
              <span style={{ color: meta.color }} className="text-sm">
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function ChipMulti({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            onClick={() => onToggle(o)}
            className={`chip ${
              active
                ? "bg-haze-200 text-ink-900 border-haze-200"
                : "bg-ink-600/60 text-haze-400"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
