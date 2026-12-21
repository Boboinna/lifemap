import AuthCard from "@/components/auth/auth-card";
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({ title: "Sign up", path: "/signup", description: "Create a free LifeMap account and start your first board." });

export default function Page() {
  return <AuthCard mode="signup" />;
}
