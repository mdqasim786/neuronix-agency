"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, Search, Bot, Workflow, Palette, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SectionCTA from "@/components/ui/SectionCTA";
import { services, processSteps, pricingPlans } from "@/lib/data";

const serviceIcons = {
  "web-app": Globe2,
  seo: Search,
  "ai-systems": Bot,
  automation: Workflow,
  "ui-ux": Palette,
  support: ShieldCheck,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesPageClient() {
  const [showForeign, setShowForeign] = useState(false);

  return (
    <>
      <PageHero
        headline="Technology solutions built around real business goals."
        description="From customer-facing websites to internal automation systems, we design and build technology that improves how businesses operate, serve customers, and grow."
        primaryCta={{ label: "Start Your Project", href: "/contact" }}
        image="/images/services-hero.webp"
      />

      {/* Solutions Introduction */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="What We Build"
            title="Our Solutions"
            description="From websites to AI systems — we build digital products that help businesses operate, grow, and compete."
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-20"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}
              >
                <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-3">
                    Solution 0{i + 1}
                  </span>
                  <h2 className="font-syne text-[clamp(24px,3.5vw,36px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-[#6B7280] text-base leading-relaxed mb-6">
                    {service.full}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#000000] mb-3">
                      Capabilities
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2 text-sm text-[#6B7280]">
                          <span className="text-[#000000] mt-0.5">&#x2713;</span>
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#000000] mb-2">
                      Suitable For
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.suitableFor?.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] font-medium text-[#6B7280] px-2.5 py-1 rounded-full border border-[#000000]/10"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                  <div className="bg-[#000000] border border-[#FFFFFF]/10 rounded-2xl p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F7F2D4] to-[#E8DDB5] flex items-center justify-center text-[#000000] mb-6">
                      {(() => {
                        const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
                        return Icon ? <Icon className="h-7 w-7" /> : null;
                      })()}
                    </div>
                    <h3 className="font-syne font-bold text-lg text-[#FFFFFF] mb-4">What you get</h3>
                    <ul className="space-y-3">
                      {service.capabilities.slice(0, 6).map((cap) => (
                        <li key={cap} className="flex items-start gap-3 text-sm text-[#9CA3AF]">
                          <div className="w-5 h-5 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[10px] text-[#F7F2D4]">&#x2713;</span>
                          </div>
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Process */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="How We Work"
            title="Our Process"
            description="A structured approach from discovery to launch and beyond."
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`${i % 2 === 0 ? "bg-[#000000]" : "bg-[#FFFFFF]"} border ${i % 2 === 0 ? "border-[#FFFFFF]/10" : "border-[#000000]/10"} rounded-xl p-5 text-center relative group hover:border-[#F7F2D4]/20 transition-all duration-300`}
              >
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 z-10 text-[#000000]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
                <div className={`w-12 h-12 mx-auto rounded-full ${i % 2 === 0 ? "bg-[#1A1A1A] border-[#FFFFFF]/20" : "bg-white border-[#000000]/10"} border flex items-center justify-center mb-3`}>
                  <span className={`font-mono text-sm font-bold ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"}`}>{step.num}</span>
                </div>
                <h3 className={`font-syne font-bold text-base ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"} mb-1.5`}>{step.title}</h3>
                <p className={`${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"} text-xs leading-relaxed`}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <Container>
          <SectionHeading
            label="Pricing"
            title="Starting from"
            description="Every project is scoped individually. Below are typical starting points based on the type of work."
          />

          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center rounded-full border border-[#000000]/10 bg-white p-1">
              <button
                onClick={() => setShowForeign(false)}
                className={`rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                  !showForeign ? "bg-[#F7F2D4] text-[#000000]" : "text-[#6B7280] hover:text-[#000000]"
                }`}
              >
                PKR
              </button>
              <button
                onClick={() => setShowForeign(true)}
                className={`rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                  showForeign ? "bg-[#F7F2D4] text-[#000000]" : "text-[#6B7280] hover:text-[#000000]"
                }`}
              >
                USD
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={showForeign ? "usd" : "pkr"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto"
            >
              {pricingPlans.map((plan) => {
                const price = showForeign ? plan.price.usd : plan.price.pkr;
                return (
                  <motion.div
                    key={plan.name}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border p-6 flex flex-col ${
                      plan.popular
                        ? "bg-[#F7F2D4] border-[#F7F2D4]"
                        : "bg-white border-[#000000]/10"
                    }`}
                  >
                    {plan.popular && (
                      <div className="mb-4 inline-flex w-fit items-center rounded-full border border-[#000000]/15 bg-[#FFFFFF]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#000000]">
                        Most Chosen
                      </div>
                    )}
                    <div className="mb-5">
                      <h3 className="font-syne text-lg font-bold text-[#000000] mb-1">{plan.name}</h3>
                      <div className="text-2xl font-bold text-[#000000]">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={showForeign ? "usd" : "pkr"}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="inline-block"
                          >
                            {price}
                          </motion.span>
                        </AnimatePresence>
                        {plan.period && (
                          <span className="ml-1 text-xs font-medium text-[#6B7280]">{plan.period}</span>
                        )}
                      </div>
                    </div>
                    <ul className="space-y-2.5 flex-1 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-[#6B7280]">
                          <span className="mt-0.5 text-[#000000]">&#x2713;</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className={`inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                        plan.popular
                          ? "bg-[#000000] text-[#FFFFFF]"
                          : "border border-[#000000]/10 bg-white text-[#000000] hover:bg-[#F7F2D4]"
                      }`}
                    >
                      {plan.name === "Starter Website"
                        ? "Get Free Consultation"
                        : plan.name === "Business Website"
                          ? "Start Your Project"
                          : "Request a Custom Quote"}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 space-y-2">
            <div className="rounded-2xl border border-[#000000]/10 bg-[#F7F2D4]/40 px-4 py-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000]">
                <div>✔ No hidden charges</div>
                <div>✔ Free consultation</div>
                <div>✔ 30 days support</div>
                <div>✔ NDA available</div>
              </div>
            </div>
            <p className="text-center text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
              * Final pricing depends on project scope and requirements.
            </p>
          </div>
        </Container>
      </section>

      <SectionCTA
        headline="Not sure which solution fits your needs?"
        description="Share your goals and current challenges. We will recommend the most practical technical approach."
        primaryCta={{ label: "Talk About Your Project", href: "/contact" }}
        image="/images/services-cta.webp"
      />
    </>
  );
}
