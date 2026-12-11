import type { Metadata } from "next";
import LegalPage from "@/components/page/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = { ...terms.meta, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
