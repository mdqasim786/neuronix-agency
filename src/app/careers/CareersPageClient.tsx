"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";

const jobs = [
  {
    title: "Web Developer",
    tag: "Development",
    description:
      "Build fast, scalable websites and web applications for clients worldwide. You will work on real business projects — from marketing sites to full platforms — using modern frameworks and clean, maintainable code.",
    skills: ["React / Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    title: "SEO Optimization Expert",
    tag: "Growth",
    description:
      "Drive measurable organic growth for our clients. You will audit, optimize, and improve technical SEO, on-page content, and site performance, and report on ranking and traffic outcomes that actually move business results.",
    skills: ["Technical SEO", "Keyword Research", "Analytics", "Content Strategy"],
  },
  {
    title: "Graphic Designer",
    tag: "Design",
    description:
      "Design striking brand assets, marketing visuals, and interface mockups that keep our clients ahead of trends. You will shape the visual identity of products we build and the campaigns we ship.",
    skills: ["Branding", "Figma", "Social Media Design", "Web Banners"],
  },
  {
    title: "AI Engineer",
    tag: "AI & Automation",
    description:
      "Design and ship custom AI systems and business automations — from intelligent assistants to workflow pipelines. You will turn real business problems into reliable, production-grade AI solutions.",
    skills: ["Python", "LLM / Prompt Engineering", "APIs", "Workflow Automation"],
  },
];

export default function CareersPageClient() {
  return (
    <>
      <PageHero
        headline="Do your best work here."
        description="Join a small, founder-led team building websites, applications, AI systems, and automations for businesses around the world."
        image="/images/services-hero.webp"
      />

      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="Open Positions"
            title="Careers at Neuronix"
            description="We hire people who care about outcomes, communicate clearly, and take real ownership of their work."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#000000] border border-[#FFFFFF]/10 rounded-2xl p-8 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase">
                    {job.tag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] border border-[#FFFFFF]/20 rounded-full px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF]" />
                    Closed
                  </span>
                </div>

                <h3 className="font-syne text-xl font-bold text-[#FFFFFF] mb-3">{job.title}</h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-1">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-medium text-[#F7F2D4]/90 px-2.5 py-1 rounded-full border border-[#F7F2D4]/20 bg-[#F7F2D4]/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full bg-[#FFFFFF]/10 text-[#9CA3AF] font-bold px-6 py-3.5 rounded-full text-sm cursor-not-allowed"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-[#6B7280] mt-10">
            No matching role? Send your resume anytime to{" "}
            <Link href="mailto:hello@neuronix.tech" className="text-[#000000] font-semibold hover:underline">
              hello@neuronix.tech
            </Link>{" "}
            — we keep top candidates on file.
          </p>
        </Container>
      </section>
    </>
  );
}