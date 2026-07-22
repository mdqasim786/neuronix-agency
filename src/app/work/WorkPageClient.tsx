"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SectionCTA from "@/components/ui/SectionCTA";
import { projects } from "@/lib/data";

export default function WorkPageClient() {
  return (
    <>
      <PageHero
        headline="Work designed to solve real problems."
        description="Explore selected websites, applications, AI products, and digital systems built across different technologies and business needs."
      />

      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="Portfolio"
            title="Selected Work"
            description="A look at the digital products, platforms, and intelligent systems we have helped bring to life."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group ${i % 2 === 0 ? "bg-[#000000]" : "bg-[#FFFFFF]"} border ${i % 2 === 0 ? "border-[#FFFFFF]/10" : "border-[#000000]/10"} rounded-xl overflow-hidden hover:border-[#F7F2D4]/20 transition-all duration-500 hover:-translate-y-1 flex flex-col`}
              >
                <div className={`relative h-48 ${i % 2 === 0 ? "bg-gradient-to-br from-[#1A1A1A] to-[#000000]" : "bg-gradient-to-br from-[#F2F2F2] to-white"} flex items-center justify-center overflow-hidden`}>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#F7F2D4] to-[#E8DDB5] flex items-center justify-center text-[#000000] font-bold text-2xl mb-2">
                      {project.name[0]}
                    </div>
                    <span className={`text-[10px] uppercase tracking-wider font-medium ${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                      {project.category}
                    </span>
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-t from-${i % 2 === 0 ? "[#000000]" : "[#FFFFFF]"} to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`font-syne font-bold text-lg ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"}`}>{project.name}</h3>
                    <span className={`text-[10px] font-medium uppercase tracking-wider ${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                      {project.category}
                    </span>
                  </div>

                  <p className={`${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"} text-sm leading-relaxed mb-4 flex-1`}>
                    {project.description}
                  </p>

                  <div className="mb-3">
                    <span className={`text-[10px] uppercase tracking-wider ${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"} font-semibold`}>Role</span>
                    <p className={`text-xs ${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"} mt-0.5`}>{project.role}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[10px] font-medium ${i % 2 === 0 ? "text-[#9CA3AF] border-[#FFFFFF]/20" : "text-[#6B7280] border-[#000000]/10"} px-2 py-0.5 rounded-full border`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={`pt-3 border-t ${i % 2 === 0 ? "border-[#FFFFFF]/10" : "border-[#000000]/10"}`}>
                    <span className={`text-xs font-medium ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"}`}>{project.scope}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
