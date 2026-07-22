"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section className="relative min-h-screen py-24 md:py-28 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            How We Work
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
            Our Process
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            A structured approach from discovery to launch and beyond.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 md:gap-8 group"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#FFFFFF] border border-[#000000]/10 flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-sm md:text-base font-bold text-[#000000]">{step.num}</span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-px flex-1 bg-gradient-to-b from-[#F7F2D4]/40 to-transparent min-h-[24px]" />
                )}
              </div>
              <div className={`pb-10 md:pb-12 ${i === processSteps.length - 1 ? "pb-0" : ""}`}>
                <h3 className="font-syne font-bold text-lg md:text-xl text-[#000000] mb-1.5">{step.title}</h3>
                <p className="text-[#6B7280] text-sm md:text-base leading-relaxed max-w-lg">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <a
            href="/services"
            className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#000000] transition-colors inline-flex items-center gap-1.5"
          >
            See Our Full Process &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
