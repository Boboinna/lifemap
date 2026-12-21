import DemoApp from "@/components/demo/demo-app";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({ title: "Demo", path: "/demo", description: "Try LifeMap: a fully working, browser-only demo with boards, a memory map, journey replay and postcards." });

// One catch-all keeps the demo's state while /demo/* URLs change.
export default function Page() {
  return <DemoApp />;
}
