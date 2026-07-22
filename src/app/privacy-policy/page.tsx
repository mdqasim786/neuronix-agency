import type { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Neuronix Tech Labs. Learn how we collect, use, and protect your data.",
  openGraph: {
    title: "Privacy Policy | Neuronix Tech Labs",
    description: "Privacy Policy for Neuronix Tech Labs. Learn how we collect, use, and protect your data.",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
