export type StateType =
  | "green_stable"
  | "green_excited"
  | "yellow"
  | "red"
  | "black";

export type RecordTime = "morning" | "evening" | "trigger";

export type MainTaskStatus =
  | "not_started"
  | "touched_15"
  | "min_done"
  | "good_done";

export interface CheckIn {
  id: string;
  date: string; // YYYY-MM-DD
  recordTime: RecordTime;
  sleepHours: number;
  sleepQuality: number; // 1-5
  brainFog: number; // 1-5
  bodyFatigue: number; // 1-5
  irritability: number; // 1-5
  shortVideoUrge: number; // 1-5
  heavyFoodUrge: number; // 1-5
  stomachDiscomfort: number; // 1-5
  mainTask: string;
  mainTaskStatus: MainTaskStatus;
  state: StateType;
  triggers: string[];
  rescues: string[];
  notes: string;
  createdAt: number;
}

export interface Idea {
  id: string;
  title: string;
  problem: string; // 解决什么问题
  firstStep: string; // 明天第一步
  createdAt: number;
}

export interface DayPlan {
  date: string; // YYYY-MM-DD
  mainTask: string; // 今日主线任务
  minAction: string; // 今日最低动作
}

export const STATE_META: Record<
  StateType,
  { label: string; short: string; color: string; dot: string; desc: string }
> = {
  green_stable: {
    label: "绿色稳定",
    short: "稳定",
    color: "#4ade80",
    dot: "bg-state-greenStable",
    desc: "状态在线，按主线推进。",
  },
  green_excited: {
    label: "绿色兴奋",
    short: "兴奋",
    color: "#22d3ee",
    dot: "bg-state-greenExcited",
    desc: "能量高，注意别透支和晚睡。",
  },
  yellow: {
    label: "黄色低电量",
    short: "低电量",
    color: "#facc15",
    dot: "bg-state-yellow",
    desc: "降载运行，只做最低动作。",
  },
  red: {
    label: "红色需托管",
    short: "需托管",
    color: "#f87171",
    dot: "bg-state-red",
    desc: "交给规则，不靠意志力。",
  },
  black: {
    label: "黑色急救",
    short: "急救",
    color: "#a78bfa",
    dot: "bg-state-black",
    desc: "只做急救动作，先稳住。",
  },
};

export const STATE_ORDER: StateType[] = [
  "green_stable",
  "green_excited",
  "yellow",
  "red",
  "black",
];

export const TRIGGERS = [
  "睡眠少",
  "晚饭重口",
  "空腹/血糖低",
  "工作压力",
  "人际冲突",
  "刷到推荐流",
  "独处太久",
  "深夜独自清醒",
  "咖啡因过量",
  "经期/身体不适",
];

export const RESCUES = [
  "锁屏离手",
  "站起来走动",
  "手机放远",
  "恢复音频",
  "喝温水",
  "离床暗灯",
  "灵感停车",
  "找人说一句",
  "吃点轻食",
  "深呼吸 1 分钟",
];

export const MAIN_TASK_STATUS_LABEL: Record<MainTaskStatus, string> = {
  not_started: "未开始",
  touched_15: "已碰 15 分钟",
  min_done: "完成最低版",
  good_done: "完成较好",
};

export const RECORD_TIME_LABEL: Record<RecordTime, string> = {
  morning: "早晨",
  evening: "晚间",
  trigger: "触发记录",
};
