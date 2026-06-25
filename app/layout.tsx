import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import SWRegister from "@/components/SWRegister";

export const metadata: Metadata = {
  title: "低电量模式",
  description: "快速识别当前状态，在红色/黑色状态下给出极简急救动作。",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "低电量",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0f17",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="mx-auto min-h-screen w-full max-w-md">
          <main className="safe-bottom px-4 pt-6">{children}</main>
          <BottomNav />
        </div>
        <SWRegister />
      </body>
    </html>
  );
}
