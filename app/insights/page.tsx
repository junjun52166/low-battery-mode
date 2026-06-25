"use client";

import { PageHeader, Stat, Empty } from "@/components/ui";
import { useLbm, useMounted } from "@/lib/useLbm";
import { getCheckIns } from "@/lib/storage";
import { computeInsights } from "@/lib/insights";
import { STATE_META, type StateType } from "@/lib/types";

const WEEKDAY = ["日", "一", "二", "三", "四", "五", "六"];

export default function InsightsPage() {
  const mounted = useMounted();
  const checkins = useLbm(getCheckIns, []);
  const data = computeInsights(checkins);

  if (!mounted) return <div className="h-40" />;

  if (data.total === 0) {
    return (
      <div className="space-y-5">
        <PageHeader title="趋势" subtitle="最近 7 天的状态规律。" />
        <Empty text="最近 7 天还没有记录，先做几次 Check-in。" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="趋势" subtitle="最近 7 天的状态规律。" />

      {/* 7-day color calendar */}
      <section className="card p-5">
        <p className="mb-3 text-xs text-haze-500">最近 7 天</p>
        <div className="flex justify-between gap-1.5">
          {data.days.map((d) => {
            const color = d.state ? STATE_META[d.state].color : null;
            const dt = new Date(d.date + "T00:00:00");
            return (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className="h-12 w-full rounded-lg border border-white/5"
                  style={{
                    background: color ? `${color}` : "rgba(42,48,66,0.5)",
                    opacity: color ? 0.85 : 1,
                  }}
                  title={d.state ? STATE_META[d.state].label : "无记录"}
                />
                <span className="text-[10px] text-haze-500">
                  {WEEKDAY[dt.getDay()]}
                </span>
              </div>
            );
          })}
        </div>
        <Legend />
      </section>

      {/* Stats grid */}
      <section className="grid grid-cols-2 gap-3">
        <Stat label="红/黑次数" value={String(data.redBlackCount)} hint="近 7 天" />
        <Stat
          label="主线启动率"
          value={
            data.mainStartRate === null
              ? "—"
              : `${Math.round(data.mainStartRate * 100)}%`
          }
          hint="有主线的记录中"
        />
        <Stat
          label="平均睡眠"
          value={data.avgSleep === null ? "—" : `${data.avgSleep.toFixed(1)}h`}
          hint="早/晚记录"
        />
        <Stat label="记录次数" value={String(data.total)} hint="近 7 天" />
      </section>

      {/* Triggers / rescues */}
      <section className="grid grid-cols-1 gap-3">
        <div className="card p-4">
          <p className="text-xs text-haze-500">最常见触发器</p>
          <p className="mt-1 text-lg text-haze-200">
            {data.topTrigger
              ? `${data.topTrigger.name}（${data.topTrigger.count} 次）`
              : "—"}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-haze-500">最有效救援动作</p>
          <p className="mt-1 text-lg text-haze-200">
            {data.topRescue
              ? `${data.topRescue.name}（${data.topRescue.count} 次）`
              : "—"}
          </p>
        </div>
      </section>

      {/* Conclusions */}
      <section className="space-y-2">
        <h2 className="text-sm font-medium text-haze-400">结论</h2>
        {data.conclusions.map((c, i) => (
          <div
            key={i}
            className="card border-l-4 border-l-state-yellow/70 p-4 text-sm text-haze-200"
          >
            {c}
          </div>
        ))}
      </section>
    </div>
  );
}

function Legend() {
  const items: StateType[] = [
    "green_stable",
    "green_excited",
    "yellow",
    "red",
    "black",
  ];
  return (
    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
      {items.map((s) => (
        <div key={s} className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: STATE_META[s].color }}
          />
          <span className="text-[10px] text-haze-500">
            {STATE_META[s].short}
          </span>
        </div>
      ))}
    </div>
  );
}
