"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/data";

interface FAQProps {
  max?: number;
}

export default function FAQ({ max }: FAQProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const items = max ? faqs.slice(0, max) : faqs;

  return (
    <section className="relative min-h-screen py-24 md:py-28 overflow-hidden bg-white">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            FAQ
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000]">
            Common Questions
          </h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((faq, i) => (
            <div
              key={i}
              className="border border-[#000000]/10 rounded-xl overflow-hidden bg-[#FFFFFF]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
              >
                <span className={`text-sm md:text-base font-medium pr-4 ${openIndex === i ? "text-[#000000]" : "text-[#000000]"}`}>
                  {faq.q}
                </span>
                <svg
                  className={`w-4 h-4 flex-shrink-0 text-[#6B7280] transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-sm text-[#6B7280] leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
