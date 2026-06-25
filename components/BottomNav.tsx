"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS: { href: string; label: string; icon: string }[] = [
  { href: "/", label: "首页", icon: "home" },
  { href: "/checkin", label: "记录", icon: "check" },
  { href: "/rescue", label: "急救", icon: "life" },
  { href: "/ideas", label: "灵感", icon: "spark" },
  { href: "/insights", label: "趋势", icon: "chart" },
];

function Icon({ name, active }: { name: string; active: boolean }) {
  const c = active ? "#c9d1e0" : "#6b7488";
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );
    case "life":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="M12 8a4 4 0 0 0 0 8 4 4 0 0 0 0-8Z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20V4" />
          <path d="M4 20h16" />
          <path d="M8 16v-3M12 16V8M16 16v-6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40">
      <div className="mx-auto max-w-md px-4 pb-[env(safe-area-inset-bottom)]">
        <div className="mb-3 flex items-center justify-around rounded-2xl border border-white/5 bg-ink-800/90 px-2 py-2 shadow-soft backdrop-blur">
          {ITEMS.map((it) => {
            const active =
              it.href === "/" ? path === "/" : path.startsWith(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className="flex flex-1 flex-col items-center gap-1 py-1"
              >
                <Icon name={it.icon} active={active} />
                <span
                  className={`text-[10px] ${
                    active ? "text-haze-200" : "text-haze-500"
                  }`}
                >
                  {it.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
