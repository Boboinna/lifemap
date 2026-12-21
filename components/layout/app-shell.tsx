"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Logo from "@/components/ui/logo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const active = (href: string) => (href === "/dashboard" ? path === href : path.startsWith(href));
  return (
    <div className="lm min-h-screen md:grid md:grid-cols-[230px_1fr]">
      <aside className="fixed inset-x-0 bottom-0 z-30 flex border-t-2 border-dashed border-soft bg-paper px-1 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] md:sticky md:top-0 md:h-screen md:flex-col md:border-t-0 md:border-r-2 md:p-5">
        <Link href="/" className="mb-5 hidden items-center gap-2 font-display text-2xl md:flex"><Logo />LifeMap</Link>
        <nav aria-label="Main" className="flex w-full justify-around md:flex-col md:justify-start md:gap-1">
          {siteConfig.dashboardNav.map((n) => (
            <Link key={n.href} href={n.href} className={cn("flex flex-col items-center rounded-[3px] px-1.5 py-1.5 text-[11px] md:flex-row md:gap-2.5 md:px-3 md:py-2.5 md:text-[15px]", active(n.href) ? "bg-ink text-paper" : "text-ink")}>
              <span>{n.icon}</span><span>{n.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto hidden items-center gap-2.5 text-sm md:flex">
          <i className="grid size-[34px] place-items-center rounded-full bg-teal font-bold text-white not-italic">?</i>
          <div className="leading-tight"><b>Your name</b><small className="block text-soft">Profile placeholder</small></div>
        </div>
      </aside>
      <main className="min-w-0 pb-24 md:pb-0">
        <header className="sticky top-0 z-20 flex items-center justify-end gap-3 bg-board/90 px-[4vw] py-2.5 backdrop-blur">
          <button type="button" aria-label="Activity (placeholder)" title="Activity (placeholder)" className="grid size-10 place-items-center rounded-full border-2 border-ink bg-paper text-ink">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h4l3-8 5 16 3-8h5" /></svg>
          </button>
          <Link href="/settings" aria-label="Account and settings" className="grid size-[34px] place-items-center rounded-full bg-teal font-bold text-white">?</Link>
        </header>
        {children}
      </main>
    </div>
  );
}
