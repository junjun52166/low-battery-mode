import type { CheckIn, StateType } from "./types";
import { todayStr } from "./storage";

export interface Insights {
  days: { date: string; state: StateType | null }[]; // last 7 days, oldest -> newest
  redBlackCount: number;
  mainStartRate: number | null; // 0..1
  avgSleep: number | null;
  topTrigger: { name: string; count: number } | null;
  topRescue: { name: string; count: number } | null;
  conclusions: string[];
  total: number;
}

function lastNDates(n: number): string[] {
  const out: string[] = [];
  const base = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    out.push(todayStr(d));
  }
  return out;
}

function worstState(states: StateType[]): StateType | null {
  const order: StateType[] = [
    "green_stable",
    "green_excited",
    "yellow",
    "red",
    "black",
  ];
  let pick: StateType | null = null;
  let rank = -1;
  for (const s of states) {
    const r = order.indexOf(s);
    if (r > rank) {
      rank = r;
      pick = s;
    }
  }
  return pick;
}

function topOf(items: string[]): { name: string; count: number } | null {
  if (!items.length) return null;
  const map = new Map<string, number>();
  for (const it of items) map.set(it, (map.get(it) ?? 0) + 1);
  let best: { name: string; count: number } | null = null;
  for (const [name, count] of map) {
    if (!best || count > best.count) best = { name, count };
  }
  return best;
}

export function computeInsights(all: CheckIn[]): Insights {
  const dates = lastNDates(7);
  const recent = all.filter((c) => dates.includes(c.date));

  const days = dates.map((date) => {
    const forDay = recent.filter((c) => c.date === date).map((c) => c.state);
    return { date, state: worstState(forDay) };
  });

  const redBlackCount = recent.filter(
    (c) => c.state === "red" || c.state === "black"
  ).length;

  const withTask = recent.filter((c) => c.mainTask.trim().length > 0);
  const started = withTask.filter((c) => c.mainTaskStatus !== "not_started");
  const mainStartRate = withTask.length ? started.length / withTask.length : null;

  const sleeps = recent
    .filter((c) => c.recordTime !== "trigger" && c.sleepHours > 0)
    .map((c) => c.sleepHours);
  const avgSleep = sleeps.length
    ? sleeps.reduce((a, b) => a + b, 0) / sleeps.length
    : null;

  const topTrigger = topOf(recent.flatMap((c) => c.triggers));
  const topRescue = topOf(recent.flatMap((c) => c.rescues));

  const conclusions = buildConclusions({
    recent,
    redBlackCount,
    avgSleep,
    topTrigger,
    topRescue,
  });

  return {
    days,
    redBlackCount,
    mainStartRate,
    avgSleep,
    topTrigger,
    topRescue,
    conclusions,
    total: recent.length,
  };
}

function buildConclusions(args: {
  recent: CheckIn[];
  redBlackCount: number;
  avgSleep: number | null;
  topTrigger: { name: string; count: number } | null;
  topRescue: { name: string; count: number } | null;
}): string[] {
  const { recent, redBlackCount, avgSleep, topTrigger, topRescue } = args;
  const out: string[] = [];

  // 滑向红/黑时的触发器组合
  const badDays = recent.filter(
    (c) => c.state === "yellow" || c.state === "red" || c.state === "black"
  );
  const badTriggers = badDays.flatMap((c) => c.triggers);
  if (badTriggers.length) {
    const map = new Map<string, number>();
    for (const t of badTriggers) map.set(t, (map.get(t) ?? 0) + 1);
    const sorted = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2);
    if (sorted.length) {
      const names = sorted.map((s) => s[0]).join(" + ");
      out.push(`你最容易滑到红色的触发器是：${names}。`);
    }
  }

  if (topRescue && topRescue.count >= 2) {
    out.push(`${topRescue.name}对你比较有效，红色状态优先使用。`);
  }

  const excited = recent.filter((c) => c.state === "green_excited");
  if (excited.length >= 2) {
    out.push("绿色兴奋状态容易导致晚睡，建议 21:00 后只记录灵感。");
  }

  if (avgSleep !== null && avgSleep < 6.5) {
    out.push(`近 7 天平均睡眠 ${avgSleep.toFixed(1)} 小时偏低，先把睡眠补上。`);
  }

  if (redBlackCount === 0 && recent.length > 0) {
    out.push("最近没有红/黑状态，保持现在的节奏。");
  }

  if (!out.length) {
    out.push("数据还太少，多做几次 Check-in 就能看到规律。");
  }

  return out;
}
