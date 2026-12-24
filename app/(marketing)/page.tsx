import AuthInit from "@/components/auth/auth-init";
import Landing from "@/components/marketing/landing";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({ path: "/", absoluteTitle: true });

export default function Page() {
  return (
    <>
      <AuthInit />
      <Landing />
    </>
  );
}