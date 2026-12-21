import { MapBox, Note, Page, PageHead, Tabs } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Memories", "/memories");

export default function Memories() {
  return (
    <Page>
      <PageHead kicker="Every story" title="Memories" />
      <Note>Map, Wall and Timeline views, board filters, Create a memory and the memory story page go here.</Note>
      <Tabs items={["Map", "Wall", "Timeline"]} />
      <MapBox label="All memories map" />
    </Page>
  );
}
