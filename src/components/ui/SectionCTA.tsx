"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface SectionCTAProps {
  headline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  className?: string;
}

export default function SectionCTA({
  headline,
  description,
  primaryCta,
  secondaryCta,
  className = "",
}: SectionCTAProps) {
  return (
    <section className={`relative py-24 md:py-28 overflow-hidden bg-[#000000] ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#000000] via-[#1A1A1A] to-[#000000]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F7F2D4]/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="font-syne text-[clamp(28px,4.5vw,44px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] mb-4">
            {headline}
          </h2>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-8">
            {description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={primaryCta.href}
              className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg inline-flex items-center gap-2"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="border border-[#FFFFFF]/20 hover:border-[#F7F2D4]/40 text-[#FFFFFF] font-medium px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:bg-[#F7F2D4]/10"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
