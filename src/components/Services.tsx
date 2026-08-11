"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { services } from "@/lib/data";
import { Globe2, Search, Bot, Workflow, Palette, ShieldCheck } from "lucide-react";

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
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section className="relative min-h-screen py-24 md:py-28 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FFFFFF]/50 to-white" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            What We Build
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
            Our Solutions
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            From websites to AI systems — we build digital products that help businesses operate, grow, and compete.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="group relative bg-[#000000] border border-[#FFFFFF]/10 rounded-xl p-6 hover:border-[#F7F2D4]/20 hover:shadow-[0_0_30px_rgba(247,242,212,0.15)] transition-all duration-200 flex flex-col overflow-hidden"
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-[#F7F2D4]`}
              />

              <div className="relative z-10 flex-1 flex flex-col pt-2">
                {(() => {
                  const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
                  return Icon ? (
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F7F2D4] to-[#E8DDB5] flex items-center justify-center text-[#000000] mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                  ) : null;
                })()}

                <h3 className="font-syne font-bold text-lg md:text-xl text-[#FFFFFF] mb-3">
                  {service.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-5 flex-1">
                  {service.short}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full border text-[#FFFFFF] border-[#F7F2D4]/30 bg-[#F7F2D4]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/services"
                  className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] hover:text-[#FFFFFF] transition-colors inline-flex items-center gap-1.5"
                >
                  Explore Solution
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <Link
            href="/services"
            className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#000000] transition-colors inline-flex items-center gap-1.5"
          >
            Explore All Solutions &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
