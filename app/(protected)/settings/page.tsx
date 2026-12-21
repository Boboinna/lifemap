import { Note, Page, PageHead, SectionTitle, Sheet } from "@/components/ui/placeholder";
import { privateMetadata } from "@/lib/metadata";

export const metadata = privateMetadata("Settings", "/settings");

export default function Settings() {
  return (
    <Page>
      <PageHead kicker="Account" title="Settings" />
      <Note>Profile, notifications, appearance, privacy and data export go here.</Note>
      {["Profile", "Notifications", "Appearance", "Privacy and data"].map((s) => (
        <Sheet key={s}><SectionTitle>{s}</SectionTitle><p className="text-soft">Not connected yet.</p></Sheet>
      ))}
    </Page>
  );
}
