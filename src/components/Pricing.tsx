"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { pricingPlans } from "@/lib/data";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Pricing() {
  const [showForeign, setShowForeign] = useState(false);

  return (
    <section className="relative min-h-screen py-24 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#FFFFFF]" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#F7F2D4]/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            Pricing
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
            Starting from
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Every project is scoped individually. Below are typical starting points based on the type of work.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center bg-white rounded-full p-1 border border-[#000000]/10">
            <button
              onClick={() => setShowForeign(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                !showForeign ? "bg-[#F7F2D4] text-[#000000]" : "text-[#6B7280] hover:text-[#000000]"
              }`}
            >
              PKR Pricing
            </button>
            <button
              onClick={() => setShowForeign(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                showForeign ? "bg-[#F7F2D4] text-[#000000]" : "text-[#6B7280] hover:text-[#000000]"
              }`}
            >
              USD Pricing
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={showForeign ? "usd" : "pkr"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto"
          >
            {pricingPlans.map((plan) => {
              const price = showForeign ? plan.price.usd : plan.price.pkr;
              return (
                <motion.div
                  key={plan.name}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`rounded-xl p-6 flex flex-col border ${
                    plan.popular
                      ? "bg-[#F2F2F2] border-[#F7F2D4]/30 shadow-lg"
                      : "bg-white border-[#000000]/10"
                  }`}
                >
                  {plan.popular && (
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#000000] mb-3">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-5">
                    <h3 className="font-syne font-bold text-lg text-[#000000] mb-1">{plan.name}</h3>
                    <div className="text-2xl font-bold text-[#000000]">
                      {price}
                      {plan.period && (
                        <span className="text-xs font-normal text-[#6B7280] ml-1">{plan.period}</span>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-2.5 flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#6B7280]">
                        <span className="text-[#000000] mt-0.5">&#x2713;</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`w-full py-3 rounded-full text-sm font-bold text-center transition-all ${
                      plan.popular
                        ? "bg-[#F7F2D4] text-primary hover:bg-[#F7F2D4]"
                        : "border border-[#000000]/10 text-[#000000] hover:bg-[#F7F2D4]/5"
                    }`}
                  >
                    {plan.name === "Custom Product" ? "Request a Custom Quote" : "Get Started"}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <Link
            href="/contact"
            className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#000000] transition-colors inline-flex items-center gap-1.5"
          >
            Discuss Your Project &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
