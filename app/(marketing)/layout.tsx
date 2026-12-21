import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="lm">
      <header className="sticky top-0 z-20 flex items-center gap-4 border-b-2 border-dashed border-soft bg-paper px-[5vw] py-2.5">
        <Link href="/" className="mr-auto flex items-center gap-2 font-display text-2xl"><Logo />LifeMap</Link>
        <a href="#how" className="hidden text-sm md:block">How it works</a>
        <ButtonLink href="/demo" variant="outline" className="hidden sm:inline-block">Try the demo</ButtonLink>
        <ButtonLink href="/login" variant="outline">Log in</ButtonLink>
        <ButtonLink href="/signup">Sign up</ButtonLink>
      </header>
      {children}
      <footer className="px-6 py-10 text-center font-hand text-[22px] text-soft">LifeMap · your memories, strung into a story</footer>
    </div>
  );
}
