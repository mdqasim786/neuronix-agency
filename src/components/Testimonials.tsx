"use client";

import { testimonials } from "@/lib/data";
import { Star } from "lucide-react";

const allCards = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="relative pt-12 md:pt-12 pb-16 md:pb-20 overflow-hidden bg-[#F5F2E8]">
      <div className="max-w-6xl mx-auto px-6 mb-14">
        <div className="text-center">
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            Testimonials
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000]">
            What Our Clients Say
          </h2>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 marquee-track">
          {allCards.map((t, i) => {
            const logoMap: Record<string, number> = {
              "Ahmed Raza": 1,
              "Fatima Khan": 4,
              "Omar Hassan": 2,
              "Sara Mahmood": 5,
              "Bilal Tariq": 3,
            };
            const idx = logoMap[t.name] || 1;
            return (
              <div
                key={i}
                className="flex-shrink-0 w-[350px] md:w-[400px] bg-white border border-[#000000]/10 rounded-xl px-6 md:px-8 pt-5 pb-3"
              >
                <img
                  src={`/clients/client${idx}.webp`}
                  alt={t.company}
                  className="w-28 h-24 object-contain mb-4"
                />
                <div className="flex gap-0.5 mb-3 text-amber-500">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h3 className="text-base font-bold text-[#000000] mb-1 leading-snug">{t.heading}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-3">
                  &ldquo;{t.body}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-[#000000] text-sm">{t.name}</h4>
                  <p className="text-xs text-[#6B7280]">{t.company}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .marquee-track {
          animation: marquee 60s linear infinite;
          width: max-content;
          will-change: transform;
          transform: translateZ(0);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
