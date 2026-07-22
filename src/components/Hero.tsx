"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-white mt-0">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F2E8]/30 to-white" />
      <div className="absolute top-1/4 left-0 w-64 h-64 rounded-full bg-[#F7F2D4]/20 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-[#F7F2D4]/10 pointer-events-none" />

      <div className="flex-1 flex items-center justify-center px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-semibold text-xs tracking-[0.25em] uppercase text-[#000000] mb-6 px-4 py-1.5 border border-[#000000]/10 rounded-full">
              Pakistan-based Technology Agency
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-syne text-[clamp(2.1rem,5.8vw,4.1rem)] font-bold tracking-[-0.03em] leading-[1.1] mb-6"
          >
            <span className="text-[#000000]">We build</span>
            <br />
            <span className="text-[#000000]">what your business</span>
            <br />
            <span className="text-[#000000] relative inline-block">
              actually needs.
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-[#F7F2D4] rounded-full" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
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
            className="mt-16 flex items-center justify-center gap-8 text-xs text-[#6B7280]"
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              No templates
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Direct communication
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pakistan-based
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
