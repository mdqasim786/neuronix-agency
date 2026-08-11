import type { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Neuronix Tech Labs. Understand the terms governing our software solutions and website usage.",
  openGraph: {
    title: "Terms & Conditions | Neuronix Tech Labs",
    description: "Terms and Conditions for Neuronix Tech Labs. Understand the terms governing our software solutions and website usage.",
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
