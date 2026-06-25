"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RESCUE_CARDS } from "@/lib/rescue";
import { STATE_META } from "@/lib/types";
import {
  getCurrentState,
  getPlan,
  latestCheckIn,
  savePlan,
  todayStr,
} from "@/lib/storage";
import { useLbm, useMounted, useNow } from "@/lib/useLbm";
import { greeting, NIGHT_COPY, nightPhase } from "@/lib/time";
import { StatePill } from "@/components/ui";

export default function Dashboard() {
  const mounted = useMounted();
  const now = useNow();
  const today = todayStr(now);

  const state = useLbm(getCurrentState, null);
  const latest = useLbm(latestCheckIn, null);
  const plan = useLbm(() => getPlan(today), { date: today, mainTask: "", minAction: "" });

  const phase = nightPhase(now);
  const night = NIGHT_COPY[phase];

  if (!mounted) {
    return <div className="h-40" />;
  }

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm text-haze-500">{greeting(now)}</p>
        <h1 className="text-2xl font-semibold text-haze-200">低电量模式</h1>
      </header>

      {/* Current state */}
      <section className="card p-5">
        <p className="text-xs text-haze-500">当前状态</p>
        {state ? (
          <>
            <div className="mt-3">
              <StatePill state={state} />
            </div>
            <p className="mt-3 text-sm text-haze-400">
              {STATE_META[state].desc}
            </p>
          </>
        ) : (
          <div className="mt-3">
            <p className="text-sm text-haze-400">还没有记录今天的状态。</p>
            <Link
              href="/checkin"
              className="btn-primary mt-3 inline-block"
            >
              先做一次 Check-in
            </Link>
          </div>
        )}
        {latest && (
          <Link
            href="/insights"
            className="mt-4 inline-block text-xs text-haze-500 underline-offset-2 hover:underline"
          >
            查看趋势 →
          </Link>
        )}
      </section>

      {/* Night banner */}
      {night && (
        <section
          className="card border-l-4 p-4"
          style={{
            borderLeftColor:
              phase === "sleep_guard" ? "#a78bfa" : "#facc15",
          }}
        >
          <p className="text-sm font-semibold text-haze-200">{night.title}</p>
          <p className="mt-1 text-xs text-haze-500">{night.sub}</p>
        </section>
      )}

      {/* Today plan */}
      <TodayPlan
        date={today}
        mainTask={plan.mainTask}
        minAction={plan.minAction}
      />

      {/* Rescue buttons */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-medium text-haze-400">现在需要急救</h2>
          <Link href="/rescue" className="text-xs text-haze-500">
            全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {RESCUE_CARDS.map((c) => (
            <Link
              key={c.id}
              href={`/rescue?card=${c.id}`}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-ink-700/70 px-4 py-3.5 transition active:scale-[0.99]"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: c.color }}
              />
              <span className="text-sm text-haze-200">{c.button}</span>
              <span className="ml-auto text-haze-500">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function TodayPlan({
  date,
  mainTask,
  minAction,
}: {
  date: string;
  mainTask: string;
  minAction: string;
}) {
  const [editing, setEditing] = useState(false);
  const [m, setM] = useState(mainTask);
  const [a, setA] = useState(minAction);

  useEffect(() => {
    setM(mainTask);
    setA(minAction);
  }, [mainTask, minAction]);

  function save() {
    savePlan({ date, mainTask: m.trim(), minAction: a.trim() });
    setEditing(false);
  }

  if (editing) {
    return (
      <section className="card space-y-3 p-5">
        <div>
          <label className="field-label">今日主线任务</label>
          <input
            value={m}
            onChange={(e) => setM(e.target.value)}
            placeholder="今天只要推动这一件事"
            className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
          />
        </div>
        <div>
          <label className="field-label">今日最低动作</label>
          <input
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="状态差时也能完成的最小版本"
            className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={save} className="btn-primary flex-1">
            保存
          </button>
          <button
            onClick={() => setEditing(false)}
            className="btn-ghost flex-1"
          >
            取消
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-4">
          <div>
            <p className="text-xs text-haze-500">今日主线任务</p>
            <p className="mt-1 text-base text-haze-200">
              {mainTask || <span className="text-haze-500">未设置</span>}
            </p>
          </div>
          <div>
            <p className="text-xs text-haze-500">今日最低动作</p>
            <p className="mt-1 text-base text-haze-200">
              {minAction || <span className="text-haze-500">未设置</span>}
            </p>
          </div>
        </div>
        <button
          onClick={() => setEditing(true)}
          className="chip bg-ink-600/60 text-haze-400"
        >
          编辑
        </button>
      </div>
    </section>
  );
}
