"use client";

import { useState } from "react";
import { PageHeader, Empty } from "@/components/ui";
import { useLbm, useMounted } from "@/lib/useLbm";
import { addIdea, deleteIdea, getIdeas, uid } from "@/lib/storage";

export default function IdeasPage() {
  const mounted = useMounted();
  const ideas = useLbm(getIdeas, []);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [problem, setProblem] = useState("");
  const [firstStep, setFirstStep] = useState("");

  function park() {
    if (!title.trim()) return;
    addIdea({
      id: uid(),
      title: title.trim(),
      problem: problem.trim(),
      firstStep: firstStep.trim(),
      createdAt: Date.now(),
    });
    setTitle("");
    setProblem("");
    setFirstStep("");
    setOpen(false);
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="灵感停车场"
        subtitle="灵感只停车，不施工。记下来，明天再说。"
      />

      {!open ? (
        <button onClick={() => setOpen(true)} className="btn-primary w-full">
          + 停一个灵感
        </button>
      ) : (
        <section className="card space-y-3 p-5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="灵感标题"
            className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
            autoFocus
          />
          <input
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="解决什么问题"
            className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
          />
          <input
            value={firstStep}
            onChange={(e) => setFirstStep(e.target.value)}
            placeholder="明天第一步"
            className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
          />
          <div className="flex gap-2">
            <button onClick={park} className="btn-primary flex-1">
              停车
            </button>
            <button onClick={() => setOpen(false)} className="btn-ghost flex-1">
              取消
            </button>
          </div>
        </section>
      )}

      {!mounted ? null : ideas.length === 0 ? (
        <Empty text="还没有停过灵感。" />
      ) : (
        <div className="space-y-3">
          {ideas.map((i) => (
            <div key={i.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-medium text-haze-200">
                  {i.title}
                </h3>
                <button
                  onClick={() => deleteIdea(i.id)}
                  className="shrink-0 text-xs text-haze-500"
                >
                  删除
                </button>
              </div>
              {i.problem && (
                <p className="mt-2 text-sm text-haze-400">
                  <span className="text-haze-500">问题：</span>
                  {i.problem}
                </p>
              )}
              {i.firstStep && (
                <p className="mt-1 text-sm text-haze-400">
                  <span className="text-haze-500">第一步：</span>
                  {i.firstStep}
                </p>
              )}
              <p className="mt-2 text-xs text-haze-500">
                {new Date(i.createdAt).toLocaleString("zh-CN", {
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
