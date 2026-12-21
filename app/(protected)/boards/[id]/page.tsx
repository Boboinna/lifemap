import type { Metadata } from "next";
import { CardGrid, MapBox, Note, Page, PageHead, SectionTitle, SkelCard } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return privateMetadata(`Board ${id}`, `/boards/${id}`);
}

export default async function Board({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Page>
      <PageHead kicker="Board" title={`Board ${id}`} />
      <Note>Board details, members and roles, story prompts, the memory wall and this board&apos;s journey replay go here.</Note>
      <CardGrid>
        <SkelCard label="Memory" rotate={-2} />
        <SkelCard label="Memory" rotate={2} />
        <SkelCard label="Memory" rotate={-2} />
      </CardGrid>
      <SectionTitle>Journey for this board</SectionTitle>
      <MapBox label="Board map and replay" />
    </Page>
  );
}
