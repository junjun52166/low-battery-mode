export type RescueId =
  | "shortvideo"
  | "scrolling"
  | "heavyfood"
  | "sleepless"
  | "idea";

export interface RescueCard {
  id: RescueId;
  button: string; // dashboard button label
  title: string; // card title
  color: string;
  copy: string; // 文案
  steps?: string[]; // 动作
  isIdea?: boolean; // 灵感停车特殊卡片
}

export const RESCUE_CARDS: RescueCard[] = [
  {
    id: "shortvideo",
    button: "我想刷短视频",
    title: "想刷短视频",
    color: "#f87171",
    copy: "不要和算法谈判。先离手 10 分钟。",
    steps: ["锁屏", "站起来", "手机放远", "打开恢复音频"],
  },
  {
    id: "scrolling",
    button: "我已经开始刷了",
    title: "已经开始刷",
    color: "#a78bfa",
    copy: "不复盘，不自责，先物理中断。",
    steps: ["锁屏", "站起来", "手机出房间", "回来点「已中断」"],
  },
  {
    id: "heavyfood",
    button: "我想吃重口/夜宵",
    title: "想吃重口",
    color: "#facc15",
    copy: "现在不是外卖决策时刻。",
    steps: ["先喝温水", "选轻食", "30 分钟后再决定"],
  },
  {
    id: "sleepless",
    button: "我睡不着",
    title: "睡不着",
    color: "#22d3ee",
    copy: "床只绑定睡觉，不绑定焦虑。",
    steps: ["20 分钟睡不着就离床", "暗灯", "无聊内容", "困了再回床"],
  },
  {
    id: "idea",
    button: "我晚上有灵感",
    title: "夜间灵感",
    color: "#4ade80",
    copy: "灵感只停车，不施工。",
    isIdea: true,
  },
];

export function getCard(id: string): RescueCard | undefined {
  return RESCUE_CARDS.find((c) => c.id === id);
}
