import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import SectionCTA from "@/components/ui/SectionCTA";

export const metadata: Metadata = {
  title: "Neuronix Tech Labs | Web, AI and Automation Solutions",
  description:
    "A Pakistan-based technology agency building websites, applications, AI systems, and business automations for companies worldwide.",
  openGraph: {
    title: "Neuronix Tech Labs | Web, AI and Automation Solutions",
    description:
      "A Pakistan-based technology agency building websites, applications, AI systems, and business automations for companies worldwide.",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Testimonials />
      <SectionCTA
        headline="Have a project in mind?"
        description="Tell us what you are building, where you need support, and what outcome you want to achieve."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />
      <FAQ max={4} />
    </>
  );
}
