import type { ReactNode } from "react";
import "./demo.css";

// The demo keeps its own stylesheet so the working template looks exactly as designed.
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
