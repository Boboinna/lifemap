"use client";

import { useEffect } from "react";
import { DASHBOARD_MARKUP } from "@/lib/demo/markup";
import { startDashboard } from "@/lib/demo/engine";

export default function DemoApp() {
  useEffect(() => {
    const stop = startDashboard("/demo");
    return () => {
      stop();
      const root = document.getElementById("lifemap-root");
      if (root) root.innerHTML = DASHBOARD_MARKUP;
    };
  }, []);
  return <div id="lifemap-root" dangerouslySetInnerHTML={{ __html: DASHBOARD_MARKUP }} />;
}
