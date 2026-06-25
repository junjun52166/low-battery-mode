import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "低电量模式",
    short_name: "低电量",
    description: "快速识别当前状态，在红色/黑色状态下给出极简急救动作。",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0c0f17",
    theme_color: "#0c0f17",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-maskable.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
