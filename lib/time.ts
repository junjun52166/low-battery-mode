export type NightPhase = "day" | "wind_down" | "sleep_guard";

export function nightPhase(d = new Date()): NightPhase {
  const mins = d.getHours() * 60 + d.getMinutes();
  if (mins >= 21 * 60 + 30) return "sleep_guard"; // 21:30+
  if (mins >= 21 * 60) return "wind_down"; // 21:00+
  return "day";
}

export const NIGHT_COPY: Record<NightPhase, { title: string; sub: string } | null> = {
  day: null,
  wind_down: {
    title: "不新开任务，只收尾",
    sub: "21:00 之后把手里的事收掉，别开新坑。",
  },
  sleep_guard: {
    title: "进入睡前保护",
    sub: "21:30 之后只记录灵感，准备离屏睡觉。",
  },
};

export function greeting(d = new Date()): string {
  const h = d.getHours();
  if (h < 5) return "深夜了";
  if (h < 11) return "早上好";
  if (h < 14) return "中午好";
  if (h < 18) return "下午好";
  return "晚上好";
}
