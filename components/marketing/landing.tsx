"use client";

import { useEffect } from "react";
import { LANDING_MARKUP } from "@/lib/demo/markup";
import { startLanding } from "@/lib/demo/landing";

export default function Landing() {
  useEffect(() => {
    const stop = startLanding();
    return () => {
      stop();
      const root = document.getElementById("lifemap-root");
      if (root) root.innerHTML = LANDING_MARKUP;
    };
  }, []);
  return <div id="lifemap-root" dangerouslySetInnerHTML={{ __html: LANDING_MARKUP }} />;
}
