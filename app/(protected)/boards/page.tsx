import { CardGrid, Note, Page, PageHead, SkelCard } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Boards", "/boards");

export default function Boards() {
  return (
    <Page>
      <PageHead kicker="Your collections" title="Boards" />
      <Note>The list of boards, the New board wizard (template, name and cover, people, memories) and the empty state go here.</Note>
      <CardGrid>
        <SkelCard label="New board" plus />
        <SkelCard label="Baby" rotate={2} />
        <SkelCard label="Relationship" rotate={-2} />
        <SkelCard label="Mine" rotate={2} />
      </CardGrid>
    </Page>
  );
}
