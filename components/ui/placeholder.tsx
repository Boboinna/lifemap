import type { ReactNode } from "react";
import Polaroid from "@/components/ui/polaroid";
import { cn } from "@/lib/utils";

export function Page({ children }: { children: ReactNode }) {
  return <div className="max-w-[1100px] px-[4vw] pt-2.5 pb-9">{children}</div>;
}

export function PageHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="font-hand text-[26px]">{kicker}</span>
        <h2 className="font-display text-[clamp(30px,4vw,48px)] leading-none">{title}</h2>
      </div>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="mb-6 border-2 border-dashed border-soft bg-paper px-4 py-3 text-[15px]"><b>Placeholder.</b> {children}</p>;
}

export function Sheet({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("relative mb-6 bg-paper p-5 rounded shadow-[0_12px_28px_rgba(37,29,20,0.15)]", className)}>{children}</div>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 font-display text-2xl">{children}</h3>;
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="mt-3 mb-8 flex flex-wrap gap-8">{children}</div>;
}

export function SkelCard({ label, plus = false, rotate = 0 }: { label: string; plus?: boolean; rotate?: number }) {
  return <Polaroid skeleton caption={label} style={{ transform: `rotate(${rotate}deg)` }}>{plus ? "＋" : ""}</Polaroid>;
}

export function MapBox({ label = "Map placeholder" }: { label?: string }) {
  return (
    <div className="bg-paper p-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.25)]">
      <div className="grid aspect-[2/1] place-items-center border-2 border-ink bg-sea">
        <span className="font-hand text-[28px]">{label}</span>
      </div>
    </div>
  );
}

export function Tabs({ items }: { items: string[] }) {
  return (
    <div className="mb-4 flex flex-wrap gap-1.5">
      {items.map((t, i) => (
        <button key={t} type="button" disabled className={cn("border-2 border-ink px-3.5 py-1.5 disabled:opacity-100", i === 0 ? "bg-ink text-paper" : "text-ink")}>{t}</button>
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="border-[3px] border-dashed border-soft bg-paper px-4 py-9 text-center">
      <div className="mx-auto mb-3.5 grid h-[120px] w-[180px] -rotate-3 place-items-center border-[3px] border-dashed border-soft bg-card text-[40px]">{icon}</div>
      <h3 className="mb-1 font-display text-2xl">{title}</h3>
      <p>{text}</p>
    </div>
  );
}
