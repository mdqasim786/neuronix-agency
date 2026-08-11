import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "A founder-led Pakistan-based technology company building modern digital products for clients worldwide.",
  openGraph: {
    title: "About | Neuronix Tech Labs",
    description:
      "A founder-led Pakistan-based technology company building modern digital products for clients worldwide.",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
