"use client";
import { useEffect, useState, type ReactNode } from "react";
import { getCurrentUser } from "@/lib/auth";
import { backend } from "@/lib/backend";

export default function AuthGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    (async () => {
      const user = await getCurrentUser();
      if (!user) return location.replace("/login");
      await backend().from("profiles").upsert(
        { name: user.name, avatar_url: user.image },
        { onConflict: "id", ignoreDuplicates: true },
      );
      setReady(true);
    })();
  }, []);
  return ready ? <>{children}</> : <p className="p-8">Opening your scrapbook…</p>;
}