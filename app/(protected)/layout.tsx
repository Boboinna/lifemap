import type { ReactNode } from "react";
import AppShell from "@/components/layout/app-shell";

// Signed-in layout. Add the auth guard here when the backend is connected.
export default function Layout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
