"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 3, suffix: "x", label: "Average Client ROI" },
  { value: 4, suffix: "", label: "Countries Served" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const step = Math.max(1, Math.floor(target / 60));
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(start);
            }
          }, duration / 60);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <span className="bg-gradient-to-r from-[#F7F2D4] to-[#E8DDB5] bg-clip-text text-transparent font-display text-[clamp(44px,6vw,64px)] font-bold">
        {count}
        {suffix}
      </span>
    </div>
  );
}

const highlights = [
  {
    icon: "⚡",
    title: "AI-First Approach",
    body: "We don't add AI as an afterthought — it's baked into every solution we build.",
  },
  {
    icon: "◎",
    title: "Full-Stack Capability",
    body: "From UI design to backend infrastructure, database to deployment — end to end.",
  },
  {
    icon: "◈",
    title: "Global + Local Expertise",
    body: "Deep understanding of Pakistani market dynamics and international client standards.",
  },
];

export default function Stats() {
  return (
    <section id="work" className="py-32 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#000000] mb-4">
          // 02 — by the numbers
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,52px)] font-bold tracking-[-0.03em] leading-[1.1] mb-16">
          Results That Speak.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#FFFFFF] border border-[#000000]/10 rounded-2xl p-8 border-t-[3px] border-t-[#F7F2D4]"
            >
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-[#6B7280] text-sm text-center mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {highlights.map((h) => (
            <div
              key={h.title}
              className="bg-[#FFFFFF] border border-[#000000]/10 rounded-2xl p-8"
            >
              <span className="text-2xl mb-4 block">{h.icon}</span>
              <h3 className="font-display text-[22px] font-semibold text-[#000000] mb-3">
                {h.title}
              </h3>
              <p className="text-[#6B7280] text-base leading-[1.75]">{h.body}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
