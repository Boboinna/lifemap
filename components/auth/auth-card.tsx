"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/ui/logo";
import Polaroid from "@/components/ui/polaroid";
import { buttonClass } from "@/components/ui/button";
import { signInWithGoogle } from "@/lib/auth";

export default function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const login = mode === "login";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleGoogle() {
    setBusy(true);
    setError("");
    try {
      await signInWithGoogle();
    } catch {
      setError("Google sign-in didn’t start. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="lm grid min-h-screen place-items-center p-5">
      <div className="grid w-full max-w-[780px] overflow-hidden bg-paper shadow-[0_12px_30px_rgba(0,0,0,0.4)] md:grid-cols-2">
        <div className="relative min-h-[150px] overflow-hidden bg-[#b98f5b] bg-[radial-gradient(rgba(0,0,0,0.18)_1.5px,transparent_1.5px)] bg-[length:7px_7px] p-6 text-[#fff8e6] md:min-h-[440px]">
          <i className="absolute -top-[50px] left-[46%] z-10 size-[34px] animate-pin-drop rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a7d,#b3342b_60%)] shadow-[0_6px_6px_rgba(0,0,0,0.4)]" />
          <Polaroid caption="Lisbon" gradient="linear-gradient(#f7c978,#e8836b)" width="w-[120px]" className="absolute top-[200px] left-[12%] hidden -rotate-[7deg] md:block" />
          <Polaroid caption="Kyoto" gradient="linear-gradient(#b9d6ee,#3d5a80)" width="w-[120px]" className="absolute top-[250px] right-[10%] hidden rotate-6 md:block" />
          <h3 className="relative z-[3] mt-16 font-display text-[30px] leading-none [text-shadow:0_2px_4px_rgba(0,0,0,0.4)] md:mt-32">Your story starts with a pin.</h3>
        </div>
        <div className="relative flex flex-col justify-center p-7">
          <span className="absolute top-3.5 right-3.5 rotate-[8deg] border-[3px] border-double border-brand px-2 py-1 text-xs font-bold text-brand">{login ? "WELCOME BACK" : "NEW HERE?"}</span>
          <div className="mb-2.5 flex items-center gap-2"><Logo size={28} /><b className="font-hand text-[26px]">LifeMap</b></div>
          <h3 className="mb-4 font-display text-2xl">{login ? "Welcome back" : "Start your LifeMap"}</h3>
          <button type="button" onClick={handleGoogle} disabled={busy} className={buttonClass("solid", "w-full")}>
            {busy ? "Opening Google…" : "Continue with Google"}
          </button>
          {error && <p role="alert" className="mt-2 text-sm text-brand">{error}</p>}
          <p className="mt-4 mb-1.5 text-sm">
            {login ? <>New here? <Link href="/signup" className="underline">Create an account</Link></> : <>Already have an account? <Link href="/login" className="underline">Log in</Link></>}
          </p>
          <p className="text-sm"><Link href="/demo" className="underline">Try the working demo</Link></p>
        </div>
      </div>
    </div>
  );
}