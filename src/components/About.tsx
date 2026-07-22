"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function About() {
  return (
    <section className="relative py-24 md:py-28 overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
              About Us
            </span>
            <h2 className="font-syne text-[clamp(32px,5vw,52px)] font-bold tracking-[-0.03em] leading-[1.1] mb-6">
              <span className="text-[#000000]">Built in Pakistan.</span>
              <br />
              <span className="text-[#000000]">Built for the World.</span>
            </h2>
            <p className="text-[#6B7280] text-base md:text-lg leading-relaxed mb-8">
              We are a Pakistan-based technology agency helping businesses turn ideas into high-performing digital products. From websites and applications to AI systems and business automation, every solution is designed around real business goals.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { label: "Projects Delivered", value: "50+" },
                { label: "Years of Experience", value: "5+" },
                { label: "Client Satisfaction", value: "98%" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <span className="font-syne text-2xl font-bold text-[#000000] w-20">{stat.value}</span>
                  <span className="text-[#6B7280] text-sm">{stat.label}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#000000] hover:bg-[#1A1A1A] text-[#FFFFFF] font-bold px-6 py-3.5 rounded-full text-sm transition-all duration-300"
            >
              More About Us
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img src="/aboutus.webp" alt="About Neuronix Tech Labs" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-[#000000] flex items-center justify-center text-[#F7F2D4] font-syne font-bold text-sm p-4 text-center leading-tight">
              Pakistan-based
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
