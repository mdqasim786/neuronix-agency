import type { Metadata } from "next";
import WorkPageClient from "./WorkPageClient";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore selected websites, applications, AI products, and digital systems built by Neuronix Tech Labs.",
  openGraph: {
    title: "Selected Work | Neuronix Tech Labs",
    description:
      "Explore selected websites, applications, AI products, and digital systems built by Neuronix Tech Labs.",
  },
};

export default function WorkPage() {
  return <WorkPageClient />;
}
