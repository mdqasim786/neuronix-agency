import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Web and app development, SEO optimization, AI systems development, and AI business automation solutions for Pakistani and international businesses.",
  openGraph: {
    title: "Solutions | Neuronix Tech Labs",
    description:
      "Web and app development, SEO optimization, AI systems development, and AI business automation solutions for Pakistani and international businesses.",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
