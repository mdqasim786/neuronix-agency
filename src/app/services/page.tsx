import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web and app development, SEO optimization, AI systems development, and AI business automation services for Pakistani and international businesses.",
  openGraph: {
    title: "Services | Neuronix Tech Labs",
    description:
      "Web and app development, SEO optimization, AI systems development, and AI business automation services for Pakistani and international businesses.",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
