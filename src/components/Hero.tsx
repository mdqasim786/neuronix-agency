"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-white -mt-24">
      <img src="/images/home-hero.webp" alt="Neuronix Tech Labs hero" className="absolute inset-0 w-full h-full object-cover" />

      <div className="flex-1 flex items-center justify-center px-6 relative z-10 pt-24">
        <div className="max-w-4xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-semibold text-xs tracking-[0.25em] uppercase text-[#FFFFFF] mb-6 px-4 py-1.5 border border-[#FFFFFF]/30 rounded-full">
              Pakistan-based Technology Company
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-syne text-[clamp(2.1rem,5.8vw,4.1rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-6"
          >
            <span className="text-[#FFFFFF]">We build</span>
            <br />
            <span className="text-[#FFFFFF]">what your business</span>
            <br />
            <span className="text-[#FFFFFF] relative inline-block">
              actually needs.
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-[#F7F2D4] rounded-full" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#FFFFFF]/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Websites, applications, AI systems, and automations — designed around real business goals, not trends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/contact"
              className="bg-[#000000] hover:bg-[#1A1A1A] text-[#FFFFFF] font-bold px-8 py-4 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg"
            >
              Start a Project
            </Link>
            <Link
              href="/work"
              className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-8 py-4 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg"
            >
              View Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "No templates" },
              { icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75", label: "Direct communication" },
              { icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418", label: "Pakistan-based" },
            ].map(({ icon, label }) => (
              <span key={label} className="flex items-center gap-2.5 rounded-full border border-[#FFFFFF]/25 bg-[#000000]/30 backdrop-blur-md px-4 py-2 text-xs text-[#FFFFFF]/90 shadow-lg">
                <span className="w-7 h-7 rounded-full bg-[#F7F2D4] flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                  </svg>
                </span>
                {label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
