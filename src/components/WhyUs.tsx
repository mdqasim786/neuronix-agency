"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { whyUsItems } from "@/lib/data";

export default function WhyUs() {
  return (
    <section className="relative min-h-screen py-24 md:py-28 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            Why Choose Us
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
            How We Work
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            We are a small, focused team that takes ownership of every project from start to finish.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {whyUsItems.map((item, i) => (
            <div
              key={item.title}
              className="bg-[#FFFFFF] border border-[#000000]/10 rounded-xl p-5 hover:border-[#F7F2D4]/20 transition-all duration-300"
            >
              <span className="text-[#000000] font-mono text-xs font-bold mb-2 block">0{i + 1}</span>
              <h3 className="font-syne text-base font-bold text-[#000000] mb-1.5">{item.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{item.desc}</p>
            </div>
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
            href="/contact"
            className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 inline-flex items-center gap-2"
          >
            <span>Start a Project</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
