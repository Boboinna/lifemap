"use client";

import { useEffect } from "react";
import { MARKUP } from "@/lib/demo/markup";
import { startLifeMap } from "@/lib/demo/engine";

export default function DemoApp() {
  useEffect(() => {
    const stop = startLifeMap(window.location.pathname, "/demo");
    return () => {
      stop();
      const root = document.getElementById("lifemap-root");
      if (root) root.innerHTML = MARKUP;
    };
  }, []);
  return <div id="lifemap-root" dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
