import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base = "inline-block cursor-pointer rounded-[7px] px-[18px] py-2.5 font-bold disabled:cursor-not-allowed disabled:opacity-60";
const variants = { solid: "bg-ink text-paper", outline: "border-2 border-ink bg-transparent text-ink" };
export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "solid", extra?: string) => cn(base, variants[variant], extra);

export function ButtonLink({ href, variant = "solid", className, children }: { href: string; variant?: ButtonVariant; className?: string; children: ReactNode }) {
  return <Link href={href} className={buttonClass(variant, className)}>{children}</Link>;
}
