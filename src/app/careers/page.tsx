import type { Metadata } from "next";
import CareersPageClient from "./CareersPageClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Neuronix Tech Labs and build websites, applications, AI systems, and automations for businesses worldwide.",
  openGraph: {
    title: "Careers | Neuronix Tech Labs",
    description:
      "Join Neuronix Tech Labs and build websites, applications, AI systems, and automations for businesses worldwide.",
  },
};

export default function CareersPage() {
  return <CareersPageClient />;
}