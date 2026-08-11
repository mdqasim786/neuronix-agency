import type { Metadata } from "next";
import Hero from "@/components/Hero";
import InteractiveShowcase from "@/components/InteractiveShowcase";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import SectionCTA from "@/components/ui/SectionCTA";

export const metadata: Metadata = {
  title: "Neuronix Tech Labs | Web, AI and Automation Solutions",
  description:
    "A Pakistan-based technology company building websites, applications, AI systems, and business automations for companies worldwide.",
  openGraph: {
    title: "Neuronix Tech Labs | Web, AI and Automation Solutions",
    description:
      "A Pakistan-based technology company building websites, applications, AI systems, and business automations for companies worldwide.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Neuronix Tech Labs — Web, AI & Automation Solutions" }],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <InteractiveShowcase />
      <About />
      <Services />
      <Testimonials />
      <SectionCTA
        headline="Ready to Build Something That Actually Delivers Results?"
        description="Tell us what you are building, where you need support, and what outcome you want to achieve."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Solutions", href: "/services" }}
        image="/images/home-cta.webp"
      />
      <FAQ max={5} />
    </>
  );
}
