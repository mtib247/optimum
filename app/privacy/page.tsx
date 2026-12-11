import type { Metadata } from "next";
import LegalPage from "@/components/page/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = { ...privacy.meta, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
