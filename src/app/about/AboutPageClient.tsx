"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionCTA from "@/components/ui/SectionCTA";
import { siteConfig } from "@/lib/data";

export default function AboutPageClient() {
  return (
    <>
      <PageHero
        headline="Built in Pakistan. Built for the World."
        description="We combine local understanding, global development standards, and modern technology to help businesses build better digital products and systems."
      />

      {/* Agency Story */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-14"
            >
              <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
                Our Story
              </span>
              <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-6">
                Practical software, AI, and automation for real businesses.
              </h2>
              <p className="text-[#6B7280] text-base md:text-lg leading-relaxed">
                Our focus is not only on delivering code, but on understanding business goals, users,
                workflows, and long-term growth. Every project starts with the question: what outcome
                are we working toward?
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Vision */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7F2D4]/10 via-white to-[#F7F2D4]/5 pointer-events-none" />
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative bg-[#000000] rounded-2xl p-8 md:p-12 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#F7F2D4]/5 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#F7F2D4]/5 pointer-events-none" />

            <span className="relative z-10 text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
              Our Vision
            </span>

            <h2 className="relative z-10 font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] mb-6 max-w-3xl">
              To become the most trusted technology partner for purpose-driven businesses worldwide.
            </h2>

            <p className="relative z-10 text-[#9CA3AF] text-base md:text-lg leading-relaxed max-w-2xl mb-8">
              We believe great technology should be accessible, practical, and built with intention. Every project we take on is an opportunity to create something that genuinely moves a business forward.
            </p>

            <div className="relative z-10 grid grid-cols-3 gap-8 pt-6 border-t border-[#FFFFFF]/10 mx-auto" style={{ maxWidth: "28rem" }}>
              {[
                { number: "50+", label: "Projects", href: "/work" },
                { number: "5+", label: "Years" },
                { number: "20+", label: "Hours Automated / Week" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <a href={stat.href} className="block">
                    <span className="font-syne text-2xl md:text-3xl font-bold text-[#F7F2D4]">{stat.number}</span>
                    <p className="text-[#9CA3AF] text-sm mt-1">{stat.label}</p>
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Global Positioning */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
                Global Reach
              </span>
              <h2 className="font-syne text-[clamp(28px,4.5vw,40px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-6">
                {siteConfig.location}
              </h2>
              <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                We are based in Pakistan and serve clients worldwide. Our processes are built for
                remote collaboration, clear communication, and reliable delivery across time zones.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  {[
                    { label: "Remote-first", desc: "Async collaboration with regular updates and clear documentation." },
                    { label: "International payments", desc: "Flexible milestone-based payments in PKR or USD." },
                    { label: "Clear communication", desc: "Written proposals, documented progress, and transparent timelines." },
                  ].map((item, i) => (
                    <div key={item.label} className={`${i % 2 === 0 ? "bg-[#000000]" : "bg-[#FFFFFF]"} border ${i % 2 === 0 ? "border-[#FFFFFF]/10" : "border-[#000000]/10"} rounded-xl p-5`}>
                      <div className="w-6 h-[2px] bg-[#F7F2D4] mb-3" />
                      <h3 className={`font-syne text-sm font-bold ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"} mb-1`}>{item.label}</h3>
                      <p className={`text-xs ${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>{item.desc}</p>
                    </div>
                  ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <SectionCTA
        headline="Looking for a hands-on technology partner?"
        description="Let us discuss your project, goals, and how we can help you move forward."
        primaryCta={{ label: "Start a Conversation", href: "/contact" }}
      />
    </>
  );
}
