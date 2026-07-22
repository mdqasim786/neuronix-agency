"use client";

const techItems = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "TypeScript",
  "OpenAI",
  "Docker",
  "Make.com",
  "Zapier",
  "Stripe",
  "Firebase",
];

export default function Marquee() {
  return (
    <div className="w-full bg-[#000000] border-y border-[#FFFFFF]/10 py-5 overflow-hidden">
      <div className="flex gap-0 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
        {[...techItems, ...techItems].map((item, i) => (
          <span
            key={i}
            className="font-mono text-[13px] text-[#9CA3AF] inline-flex items-center gap-4 mx-4"
          >
            {item}
            <span className="text-[#F7F2D4]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
