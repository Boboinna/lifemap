import { CardGrid, MapBox, Note, Page, PageHead, SectionTitle, Sheet, SkelCard } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Dashboard", "/dashboard");

export default function Dashboard() {
  return (
    <Page>
      <PageHead kicker="Your scrapbook" title="Welcome back" />
      <Note>Greeting, newest boards, memory map and an On this day strip will load from the backend. The demo shows them working.</Note>
      <SectionTitle>Your boards</SectionTitle>
      <CardGrid>
        <SkelCard label="New board" plus />
        {[2, -2, 2, -2, 2].map((r, i) => <SkelCard key={i} label="Board name" rotate={r} />)}
      </CardGrid>
      <SectionTitle>Your memory map</SectionTitle>
      <MapBox />
      <Sheet className="mt-6"><SectionTitle>On this day</SectionTitle><p className="font-hand text-[22px]">Memories from this date in past years will appear here.</p></Sheet>
    </Page>
  );
}
