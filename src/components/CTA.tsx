"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="cta" className="py-32 bg-[#000000]">
      <div className="max-w-[1240px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase mb-4">
            Let&apos;s Work Together
          </p>
          <h2 className="font-syne text-[clamp(26px,4vw,38px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] mb-4">
            Ready to Build Something That Actually Delivers Results?
          </h2>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8">
            Tell us what you are building, where you need support, and what outcome you want to achieve.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@Neuronixtechlabs.io"
              className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg inline-flex items-center gap-2"
            >
              Start a Project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="border border-[#FFFFFF]/20 hover:border-[#F7F2D4]/40 text-[#FFFFFF] font-medium px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:bg-[#F7F2D4]/10"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
