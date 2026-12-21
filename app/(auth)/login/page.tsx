import AuthCard from "@/components/auth/auth-card";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({ title: "Log in", path: "/login", description: "Log in to your LifeMap scrapbook." });

export default function Page() {
  return <AuthCard mode="login" />;
}
