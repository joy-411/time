"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/today", label: "今日记录", icon: "📝" },
  { href: "/reflection", label: "今日解读", icon: "💭" },
  { href: "/chat", label: "AI 对话", icon: "💬" },
  { href: "/reports", label: "周报月报", icon: "📊" },
  { href: "/timeline", label: "人生时间轴", icon: "📅" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-64 bg-surface border-r border-border flex-col p-4">
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 rounded-lg bg-surface-hover border border-border">
        <p className="text-xs text-text-muted mb-2">今日记录</p>
        <div className="h-2 bg-background rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: "30%" }}
          />
        </div>
        <p className="text-xs text-text-muted mt-2 text-right">3/10 条</p>
      </div>
    </aside>
  );
}
