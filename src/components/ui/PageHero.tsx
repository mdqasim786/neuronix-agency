"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  headline: string;
  subheadline?: string;
  description: string;
  primaryCta?: { label: string; href: string };
}

export default function PageHero({ headline, subheadline, description, primaryCta }: PageHeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#000000] -mt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-[#000000] via-[#1A1A1A] to-[#000000]" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#F7F2D4]/10 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#F7F2D4]/10 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {subheadline && (
            <span className="text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
              {subheadline}
            </span>
          )}
          <h1 className="font-syne text-[clamp(32px,5vw,56px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF] mb-6">
            {headline}
          </h1>
          <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
          {primaryCta && (
            <div className="mt-8">
              <a
                href={primaryCta.href}
                className="inline-flex bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg"
              >
                {primaryCta.label}
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
