"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChipMulti, Scale, StatePicker } from "@/components/inputs";
import { PageHeader } from "@/components/ui";
import {
  MAIN_TASK_STATUS_LABEL,
  RECORD_TIME_LABEL,
  RESCUES,
  TRIGGERS,
  type MainTaskStatus,
  type RecordTime,
  type StateType,
} from "@/lib/types";
import { addCheckIn, savePlan, todayStr, uid } from "@/lib/storage";

const RECORD_TIMES: RecordTime[] = ["morning", "evening", "trigger"];
const TASK_STATUSES: MainTaskStatus[] = [
  "not_started",
  "touched_15",
  "min_done",
  "good_done",
];

export default function CheckInPage() {
  const router = useRouter();

  const [date, setDate] = useState(todayStr());
  const [recordTime, setRecordTime] = useState<RecordTime>("morning");
  const [sleepHours, setSleepHours] = useState(7);
  const [sleepQuality, setSleepQuality] = useState(3);
  const [brainFog, setBrainFog] = useState(2);
  const [bodyFatigue, setBodyFatigue] = useState(2);
  const [irritability, setIrritability] = useState(2);
  const [shortVideoUrge, setShortVideoUrge] = useState(2);
  const [heavyFoodUrge, setHeavyFoodUrge] = useState(2);
  const [stomachDiscomfort, setStomachDiscomfort] = useState(1);
  const [mainTask, setMainTask] = useState("");
  const [mainTaskStatus, setMainTaskStatus] =
    useState<MainTaskStatus>("not_started");
  const [state, setState] = useState<StateType | null>(null);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [rescues, setRescues] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const minimal = recordTime === "trigger";

  function toggle(list: string[], v: string): string[] {
    return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
  }

  function submit() {
    if (!state) {
      setError("先选一下当前状态。");
      return;
    }
    addCheckIn({
      id: uid(),
      date,
      recordTime,
      sleepHours,
      sleepQuality,
      brainFog,
      bodyFatigue,
      irritability,
      shortVideoUrge,
      heavyFoodUrge,
      stomachDiscomfort,
      mainTask: mainTask.trim(),
      mainTaskStatus,
      state,
      triggers,
      rescues,
      notes: notes.trim(),
      createdAt: Date.now(),
    });
    if (mainTask.trim()) {
      savePlan({ date, mainTask: mainTask.trim(), minAction: "" });
    }
    router.push("/");
  }

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="快速 Check-in"
        subtitle="状态越差，越往下越可以略过，只填状态就行。"
      />

      {/* 基本信息 */}
      <section className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="field-label">日期</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="field-label">记录时间</label>
          <div className="flex gap-2">
            {RECORD_TIMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setRecordTime(t)}
                className={`flex-1 rounded-xl border py-2.5 text-sm transition active:scale-95 ${
                  recordTime === t
                    ? "border-haze-200/40 bg-haze-200 font-semibold text-ink-900"
                    : "border-white/5 bg-ink-600/60 text-haze-400"
                }`}
              >
                {RECORD_TIME_LABEL[t]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 当前状态 —— 最重要，永远显示在前面 */}
      <section>
        <h2 className="mb-2 text-sm font-medium text-haze-400">
          当前状态 <span className="text-state-red">*</span>
        </h2>
        <StatePicker value={state} onChange={setState} />
      </section>

      {/* 触发器 / 救援动作 —— 即使是 trigger 记录也保留 */}
      <section className="space-y-4">
        <div>
          <h2 className="mb-2 text-sm font-medium text-haze-400">触发器（多选）</h2>
          <ChipMulti
            options={TRIGGERS}
            selected={triggers}
            onToggle={(v) => setTriggers((s) => toggle(s, v))}
          />
        </div>
        <div>
          <h2 className="mb-2 text-sm font-medium text-haze-400">
            救援动作（多选）
          </h2>
          <ChipMulti
            options={RESCUES}
            selected={rescues}
            onToggle={(v) => setRescues((s) => toggle(s, v))}
          />
        </div>
      </section>

      {/* 详细字段 —— trigger 记录时折叠隐藏，减少输入 */}
      {!minimal && (
        <>
          <section className="space-y-4">
            <h2 className="text-sm font-medium text-haze-400">睡眠</h2>
            <div>
              <label className="field-label">
                睡眠时长：{sleepHours.toFixed(1)} 小时
              </label>
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
                className="w-full accent-haze-200"
              />
            </div>
            <Scale
              label="睡眠质量"
              value={sleepQuality}
              onChange={setSleepQuality}
              lowHint="很差"
              highHint="很好"
            />
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-medium text-haze-400">身体与情绪</h2>
            <Scale label="脑雾" value={brainFog} onChange={setBrainFog} lowHint="清醒" highHint="很重" />
            <Scale label="身体疲惫" value={bodyFatigue} onChange={setBodyFatigue} lowHint="有劲" highHint="很累" />
            <Scale label="烦躁" value={irritability} onChange={setIrritability} lowHint="平静" highHint="很躁" />
            <Scale label="胃部不适" value={stomachDiscomfort} onChange={setStomachDiscomfort} lowHint="舒服" highHint="难受" />
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-medium text-haze-400">冲动</h2>
            <Scale label="短视频冲动" value={shortVideoUrge} onChange={setShortVideoUrge} lowHint="无" highHint="很强" />
            <Scale label="重口冲动" value={heavyFoodUrge} onChange={setHeavyFoodUrge} lowHint="无" highHint="很强" />
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-medium text-haze-400">主线任务</h2>
            <input
              value={mainTask}
              onChange={(e) => setMainTask(e.target.value)}
              placeholder="今天的主线任务"
              className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
            />
            <div className="grid grid-cols-2 gap-2">
              {TASK_STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setMainTaskStatus(s)}
                  className={`rounded-xl border py-2.5 text-sm transition active:scale-95 ${
                    mainTaskStatus === s
                      ? "border-haze-200/40 bg-haze-200 font-semibold text-ink-900"
                      : "border-white/5 bg-ink-600/60 text-haze-400"
                  }`}
                >
                  {MAIN_TASK_STATUS_LABEL[s]}
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      <section>
        <label className="field-label">备注</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="可留空"
          className="w-full resize-none rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
        />
      </section>

      {error && <p className="text-sm text-state-red">{error}</p>}

      <button onClick={submit} className="btn-primary w-full">
        保存记录
      </button>
    </div>
  );
}
