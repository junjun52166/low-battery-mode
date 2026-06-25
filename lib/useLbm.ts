"use client";

import { useEffect, useState } from "react";

// Re-runs `read` whenever localStorage is mutated via our storage helpers
// (they dispatch a "lbm:change" event) or by another tab ("storage" event).
export function useLbm<T>(read: () => T, initial: T): T {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const sync = () => setValue(read());
    sync();
    window.addEventListener("lbm:change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("lbm:change", sync);
      window.removeEventListener("storage", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return value;
}

export function useMounted(): boolean {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

// Ticks every `ms` to keep time-dependent UI (night phase) fresh.
export function useNow(ms = 60_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}
