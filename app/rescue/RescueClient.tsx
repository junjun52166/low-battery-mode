"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { getCard, RESCUE_CARDS, type RescueCard } from "@/lib/rescue";
import { PageHeader } from "@/components/ui";
import { addIdea, todayStr, uid } from "@/lib/storage";

export default function RescueClient() {
  const params = useSearchParams();
  const router = useRouter();
  const cardId = params.get("card");
  const card = cardId ? getCard(cardId) : undefined;

  if (card) {
    return <CardDetail card={card} onBack={() => router.push("/rescue")} />;
  }

  return (
    <div className="space-y-5">
      <PageHeader title="急救卡片" subtitle="选一个最贴近现在的情况。" />
      <div className="grid grid-cols-1 gap-3">
        {RESCUE_CARDS.map((c) => (
          <button
            key={c.id}
            onClick={() => router.push(`/rescue?card=${c.id}`)}
            className="card flex items-center gap-3 p-4 text-left transition active:scale-[0.99]"
          >
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: c.color }}
            />
            <div className="flex-1">
              <p className="text-sm text-haze-200">{c.button}</p>
              <p className="mt-0.5 text-xs text-haze-500">{c.copy}</p>
            </div>
            <span className="text-haze-500">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CardDetail({
  card,
  onBack,
}: {
  card: RescueCard;
  onBack: () => void;
}) {
  return (
    <div className="space-y-5">
      <button onClick={onBack} className="text-sm text-haze-500">
        ← 返回
      </button>

      <section
        className="card overflow-hidden p-0"
        style={{ borderTop: `3px solid ${card.color}` }}
      >
        <div className="p-6">
          <h1 className="text-xl font-semibold text-haze-200">{card.title}</h1>
          <p
            className="mt-3 text-lg leading-relaxed"
            style={{ color: card.color }}
          >
            {card.copy}
          </p>
        </div>
      </section>

      {card.isIdea ? (
        <IdeaForm onDone={onBack} />
      ) : (
        <StepList card={card} />
      )}
    </div>
  );
}

function StepList({ card }: { card: RescueCard }) {
  const [done, setDone] = useState<Set<number>>(new Set());
  const [interrupted, setInterrupted] = useState(false);

  function toggle(i: number) {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  const steps = card.steps ?? [];
  const allDone = steps.length > 0 && done.size === steps.length;

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-haze-400">动作</h2>
      <div className="space-y-2">
        {steps.map((s, i) => {
          const checked = done.has(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className="flex w-full items-center gap-3 rounded-xl border border-white/5 bg-ink-700/70 px-4 py-3.5 text-left transition active:scale-[0.99]"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                  checked
                    ? "border-transparent bg-haze-200 text-ink-900"
                    : "border-white/15 text-haze-500"
                }`}
              >
                {checked ? "✓" : i + 1}
              </span>
              <span
                className={`text-sm ${
                  checked ? "text-haze-500 line-through" : "text-haze-200"
                }`}
              >
                {s}
              </span>
            </button>
          );
        })}
      </div>

      {card.id === "scrolling" && (
        <button
          onClick={() => setInterrupted(true)}
          className="mt-2 w-full rounded-xl py-3.5 text-sm font-semibold transition active:scale-[0.99]"
          style={{
            background: interrupted ? "#1e2433" : card.color,
            color: interrupted ? "#6b7488" : "#0c0f17",
          }}
          disabled={interrupted}
        >
          {interrupted ? "已中断 ✓ 现在去做点别的" : "已中断"}
        </button>
      )}

      {allDone && card.id !== "scrolling" && (
        <p className="pt-1 text-center text-sm text-state-greenStable">
          做完了。先离开这一屏。
        </p>
      )}
    </section>
  );
}

function IdeaForm({ onDone }: { onDone: () => void }) {
  const [title, setTitle] = useState("");
  const [problem, setProblem] = useState("");
  const [firstStep, setFirstStep] = useState("");
  const [saved, setSaved] = useState(false);

  function park() {
    if (!title.trim()) return;
    addIdea({
      id: uid(),
      title: title.trim(),
      problem: problem.trim(),
      firstStep: firstStep.trim(),
      createdAt: Date.now(),
    });
    setSaved(true);
  }

  if (saved) {
    return (
      <section className="card space-y-4 p-6 text-center">
        <p className="text-lg text-state-greenStable">已停车 ✓</p>
        <p className="text-sm text-haze-500">
          现在不展开，先睡。明天按「第一步」开始就行。
        </p>
        <button onClick={onDone} className="btn-primary w-full">
          好，去睡觉
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-haze-400">把灵感停下，不施工</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="灵感标题"
        className="w-full rounded-xl border border-white/5 bg-ink-600/60 px-3 py-2.5 text-sm text-haze-200 outline-none placeholder:text-haze-500"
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
      <p className="text-xs text-haze-500">
        提示：现在不展开，先睡。{todayStr()}
      </p>
      <button onClick={park} className="btn-primary w-full">
        停车并睡觉
      </button>
    </section>
  );
}
