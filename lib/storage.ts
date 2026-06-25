import type { CheckIn, DayPlan, Idea, StateType } from "./types";

const KEYS = {
  checkins: "lbm.checkins",
  ideas: "lbm.ideas",
  plans: "lbm.plans",
  currentState: "lbm.currentState",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event("lbm:change"));
  } catch {
    // ignore quota / serialization errors in this demo
  }
}

export function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function todayStr(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// ---- Check-ins ----
export function getCheckIns(): CheckIn[] {
  return read<CheckIn[]>(KEYS.checkins, []).sort(
    (a, b) => b.createdAt - a.createdAt
  );
}

export function addCheckIn(c: CheckIn): void {
  const all = read<CheckIn[]>(KEYS.checkins, []);
  all.push(c);
  write(KEYS.checkins, all);
  setCurrentState(c.state);
}

export function deleteCheckIn(id: string): void {
  write(
    KEYS.checkins,
    read<CheckIn[]>(KEYS.checkins, []).filter((c) => c.id !== id)
  );
}

export function latestCheckIn(): CheckIn | null {
  const all = getCheckIns();
  return all.length ? all[0] : null;
}

// ---- Ideas ----
export function getIdeas(): Idea[] {
  return read<Idea[]>(KEYS.ideas, []).sort((a, b) => b.createdAt - a.createdAt);
}

export function addIdea(i: Idea): void {
  const all = read<Idea[]>(KEYS.ideas, []);
  all.push(i);
  write(KEYS.ideas, all);
}

export function deleteIdea(id: string): void {
  write(
    KEYS.ideas,
    read<Idea[]>(KEYS.ideas, []).filter((i) => i.id !== id)
  );
}

// ---- Day plan ----
export function getPlan(date: string): DayPlan {
  const plans = read<DayPlan[]>(KEYS.plans, []);
  return plans.find((p) => p.date === date) ?? { date, mainTask: "", minAction: "" };
}

export function savePlan(plan: DayPlan): void {
  const plans = read<DayPlan[]>(KEYS.plans, []);
  const idx = plans.findIndex((p) => p.date === plan.date);
  if (idx >= 0) plans[idx] = plan;
  else plans.push(plan);
  write(KEYS.plans, plans);
}

// ---- Current state ----
export function getCurrentState(): StateType | null {
  return read<StateType | null>(KEYS.currentState, null);
}

export function setCurrentState(s: StateType): void {
  write(KEYS.currentState, s);
}
