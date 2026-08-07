"use client";

import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SectionCTA from "@/components/ui/SectionCTA";
import PortfolioGrid from "@/components/ui/PortfolioGrid";

export default function WorkPageClient() {
  return (
    <>
      <PageHero
        headline="Work designed to solve real problems."
        description="Explore selected websites, applications, AI products, and digital systems built across different technologies and business needs."
        image="/images/work-hero.webp"
      />

      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="Portfolio"
            title="Selected Work"
            description="A look at the digital products, platforms, and intelligent systems we have helped bring to life."
          />

          <PortfolioGrid />
        </Container>
      </section>

      <SectionCTA
        headline="Have something similar in mind?"
        description="Let us discuss your product, website, AI system, or automation requirements."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
      />
    </>
  );
}
