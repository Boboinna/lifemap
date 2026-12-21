import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  caption: string;
  gradient?: string;
  width?: string;
  className?: string;
  style?: CSSProperties;
  pin?: boolean;
  skeleton?: boolean;
  children?: ReactNode;
};

export default function Polaroid({ caption, gradient, width = "w-[190px]", className, style, pin, skeleton, children }: Props) {
  return (
    <div className={cn("relative bg-[#fffdf8] p-2.5 pb-9 text-[#2a2622] shadow-[0_6px_14px_rgba(0,0,0,0.28)]", width, className)} style={style}>
      <i className="absolute -top-2.5 left-1/2 -ml-9 h-[22px] w-[70px] -rotate-3 bg-tape/85 shadow-sm" />
      {pin && <i className="absolute -top-1.5 left-1/2 z-10 -ml-2 size-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a7d,#b3342b_60%)] shadow-[0_3px_3px_rgba(0,0,0,0.35)]" />}
      <div
        className={cn("grid aspect-[5/4] w-full place-items-center text-[44px]", skeleton && "border-2 border-dashed border-soft bg-land text-soft")}
        style={gradient ? { background: gradient } : undefined}
      >
        {children}
      </div>
      <p className="absolute inset-x-1.5 bottom-1.5 truncate text-center font-hand text-xl leading-tight">{caption}</p>
    </div>
  );
}
