import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Start your project with Neuronix Tech Labs. Tell us what you are building and we will recommend the most practical technical approach.",
  openGraph: {
    title: "Start a Project | Neuronix Tech Labs",
    description:
      "Start your project with Neuronix Tech Labs. Tell us what you are building and we will recommend the most practical technical approach.",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
