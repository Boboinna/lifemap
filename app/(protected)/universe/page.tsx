import { Note, Page, PageHead, SectionTitle, Sheet } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Universe", "/universe");

export default function Universe() {
  return (
    <Page>
      <PageHead kicker="My Universe" title="The people in your orbit" />
      <Note>The star chart of friends, friend cards, invite codes and board members go here.</Note>
      <div className="grid gap-6 md:grid-cols-2">
        <Sheet>
          <svg viewBox="0 0 600 456" role="img" aria-label="Universe placeholder" className="mx-auto block w-full max-w-[560px]">
            {[70, 118, 166, 212].map((r) => <circle key={r} cx="300" cy="228" r={r} fill="none" stroke="var(--soft)" strokeDasharray="3 5" opacity=".7" />)}
            <circle cx="300" cy="228" r="30" fill="#f2b84b" stroke="#b3342b" strokeWidth="3" />
            <text x="300" y="233" textAnchor="middle" fontWeight="700" fill="#2a2622">You</text>
          </svg>
        </Sheet>
        <div>
          <Sheet><SectionTitle>Friend</SectionTitle><p>Friend details and shared boards.</p></Sheet>
          <Sheet><SectionTitle>Invite codes</SectionTitle><p>Generate and redeem codes here.</p></Sheet>
        </div>
      </div>
    </Page>
  );
}
