"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PortfolioGrid from "@/components/ui/PortfolioGrid";

export default function Work() {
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
            Portfolio
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000] mb-4">
            Selected Work
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            A selection of digital products, platforms, and intelligent systems we have helped bring to life.
          </p>
        </motion.div>

        <PortfolioGrid />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <Link
            href="/work"
            className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#000000] transition-colors inline-flex items-center gap-1.5"
          >
            View All Work &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
