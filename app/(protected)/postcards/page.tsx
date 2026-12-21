import { EmptyState, Note, Page, PageHead, Tabs } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Postcards", "/postcards");

export default function Postcards() {
  return (
    <Page>
      <PageHead kicker="Words and pictures" title="Postcards" />
      <Note>Received, Sent and Write tabs, the postcard composer with Rotate, handwriting fonts and stamps, and drafts go here.</Note>
      <Tabs items={["Received", "Sent", "Write one"]} />
      <EmptyState icon="✉️" title="No postcards yet" text="Postcards you send and receive will appear here." />
    </Page>
  );
}
