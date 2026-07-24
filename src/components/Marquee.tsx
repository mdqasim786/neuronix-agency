"use client";

const items = [
  { name: "React", icon: <svg key="react" className="h-6 w-auto" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.5" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(0 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/></svg> },
  { name: "Next.js", icon: <svg key="nextjs" className="h-6 w-auto" viewBox="0 0 24 24" fill="#FFFFFF"><rect width="24" height="24" rx="4" fill="#000"/><text x="12" y="16" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#000">N</text></svg> },
  { name: "OpenAI", icon: <svg key="openai" className="h-6 w-auto" viewBox="0 0 24 24" fill="#10A37F"><path d="M12 2L2 7v10l10 5 10-5V7l-10-5zM12 6.5l5.5 2.75v5.5L12 17.5l-5.5-2.75v-5.5L12 6.5z"/><circle cx="12" cy="12" r="3" fill="#000"/></svg> },
  { name: "Google", icon: <svg key="google" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg> },
  { name: "Firebase", icon: <svg key="firebase" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M4 20L8 4l4 8 4-8 4 16H4z" fill="#FFCA28"/><path d="M4 20l4-8 4 8H4z" fill="#FF9100"/><path d="M12 12l4-8 4 16-8-8z" fill="#FFCA28" opacity="0.6"/></svg> },
  { name: "Vercel", icon: <svg key="vercel" className="h-6 w-auto" viewBox="0 0 24 24" fill="#FFFFFF"><polygon points="12,2 22,22 2,22"/></svg> },
  { name: "Laravel", icon: <svg key="laravel" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M4 4l4 2v4l-4 2V4z" fill="#FF2D20"/><path d="M8 6l4-2v4l-4 2V6z" fill="#FF2D20" opacity="0.8"/><path d="M12 4l4 2v4l-4 2V4z" fill="#FF2D20" opacity="0.6"/><path d="M16 6l4-2v4l-4 2V6z" fill="#FF2D20" opacity="0.4"/></svg> },
  { name: "Supabase", icon: <svg key="supabase" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M13.5 2L3 14h9l-1.5 8L21 10h-9l1.5-8z" fill="#3ECF8E"/></svg> },
  { name: "Make.com", icon: <svg key="make" className="h-6 w-auto" viewBox="0 0 24 24"><rect x="2" y="4" width="4" height="16" rx="1" fill="#6C47FF"/><rect x="10" y="4" width="4" height="16" rx="1" fill="#6C47FF"/><rect x="18" y="4" width="4" height="16" rx="1" fill="#6C47FF"/></svg> },
  { name: "Node.js", icon: <svg key="nodejs" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" fill="#339933"/><path d="M12 2L2 7v10l10 5V2z" fill="#339933" opacity="0.8"/></svg> },
  { name: "Python", icon: <svg key="python" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2c-5.5 0-5 2.5-5 2.5v2.5h5v1H7c-2.5 0-4.5 2-4.5 4.5S4.5 17 7 17h2v-2c0-2.5 2-4.5 4.5-4.5h5c2.5 0 4.5-2 4.5-4.5V7c0-2.5-2-5-5-5zm-2.5 3c.8 0 1.5.7 1.5 1.5S10.3 8 9.5 8 8 7.3 8 6.5 8.7 5 9.5 5z" fill="#3776AB"/><path d="M12 22c5.5 0 5-2.5 5-2.5V17h-5v-1h5c2.5 0 4.5-2 4.5-4.5S19.5 7 17 7h-2v2c0 2.5-2 4.5-4.5 4.5h-5c-2.5 0-4.5 2-4.5 4.5V17c0 2.5 2 5 5 5zm2.5-3c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z" fill="#FFD343"/></svg> },
  { name: "TypeScript", icon: <svg key="typescript" className="h-6 w-auto" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/><text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FFFFFF">TS</text></svg> },
  { name: "Docker", icon: <svg key="docker" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M2 12h3v3H2v-3zm5-5h3v3H7V7zm0 5h3v3H7v-3zm5-5h3v3h-3V7zm0 5h3v3h-3v-3zm5-3h3v3h-3V9zm-5 8h3v3h-3v-3z" fill="#2496ED"/><path d="M19 12c0-2-1-3-2-4 0 0-3-1-5 1-1.5 1.5-2 4-2 5H2c0 3 2 5 5 5 3 0 6-2 8-4 1 0 3 0 4-2 .5-.5 0-1 0-1z" fill="#2496ED" opacity="0.6"/></svg> },
  { name: "Zapier", icon: <svg key="zapier" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2L2 12l10 10 10-10L12 2z" fill="#FF4A00"/><path d="M12 6l-4 4h8l-4-4z" fill="#FFFFFF"/><path d="M12 18l4-4H8l4 4z" fill="#FFFFFF"/></svg> },
  { name: "Stripe", icon: <svg key="stripe" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11.5c-.2 1.5-1.5 3-4 3-3 0-4.5-1.5-4.5-3.5h2.2c0 1 .8 1.8 2.3 1.8 1.3 0 2-.5 2-1.3 0-.7-.4-1.2-2-1.6l-.8-.2c-2.2-.7-3.2-1.7-3.2-3.3 0-2 1.5-3.4 4-3.4 2.5 0 3.8 1.4 4 3h-2c-.1-1-.6-1.5-2-1.5-1.3 0-1.8.6-1.8 1.3 0 .7.4 1 1.8 1.4l.8.2c2.4.8 3.4 1.8 3.4 3.5z" fill="#635BFF"/></svg> },
  { name: "Tailwind CSS", icon: <svg key="tailwind" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 4c-4 0-6 2-6 4 0 2 2 3 4 3-2 0-4 1-4 3 0 2 2 4 6 4 4 0 6-2 6-4 0-2-2-3-4-3 2 0 4-1 4-3 0-2-2-4-6-4z" fill="#06B6D4"/></svg> },
  { name: "PostgreSQL", icon: <svg key="postgresql" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2C8 2 5 5 5 9c0 2 1 4 3 5l1 6h6l1-6c2-1 3-3 3-5 0-4-3-7-7-7z" fill="#336791"/><circle cx="12" cy="8" r="2" fill="#FFFFFF"/></svg> },
  { name: "AWS", icon: <svg key="aws" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M6.5 16.5c-2 0-4-1-5.5-2l1-1.5c1.2 1 3 1.8 4.5 1.8 1.5 0 2.5-.5 2.5-1.5 0-.8-.5-1.2-2.5-1.8-2.5-.8-4.5-2-4.5-4.5C2 4.5 4.5 2 7.5 2c2 0 3.5.7 5 1.5l-1 1.5c-1-.7-2.5-1.5-4-1.5-1.5 0-2.5.7-2.5 1.5 0 .8.5 1.2 2.5 1.8 2.5.8 4.5 2 4.5 4.5 0 2.5-2 4.5-5 4.5z" fill="#FF9900"/><path d="M14 18l2-12h2l-2 12h-2z" fill="#FF9900"/></svg> },
  { name: "GitHub", icon: <svg key="github" className="h-6 w-auto" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg> },
  { name: "Figma", icon: <svg key="figma" className="h-6 w-auto" viewBox="0 0 24 24"><circle cx="12" cy="6" r="4" fill="#F24E1E"/><circle cx="12" cy="14" r="4" fill="#A259FF"/><circle cx="20" cy="14" r="4" fill="#F24E1E"/><rect x="8" y="14" width="8" height="8" rx="4" fill="#0ACF83"/></svg> },
  { name: "n8n", icon: <svg key="n8n" className="h-6 w-auto" viewBox="0 0 24 24"><circle cx="12" cy="5" r="3" fill="#EA4B2B"/><circle cx="5" cy="19" r="3" fill="#EA4B2B"/><circle cx="19" cy="19" r="3" fill="#EA4B2B"/><line x1="12" y1="8" x2="7" y2="16" stroke="#EA4B2B" strokeWidth="1.5"/><line x1="12" y1="8" x2="17" y2="16" stroke="#EA4B2B" strokeWidth="1.5"/></svg> },
  { name: "MongoDB", icon: <svg key="mongodb" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2C10 8 9 12 9 16c0 2 1 4 3 6 2-2 3-4 3-6 0-4-1-8-3-14z" fill="#47A248"/><path d="M12 2c2 6 3 10 3 14 0 2-1 4-3 6V2z" fill="#47A248" opacity="0.6"/></svg> },
  { name: "Redis", icon: <svg key="redis" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#DC382D"/><rect x="7" y="8" width="10" height="2" fill="#FFFFFF"/><rect x="8" y="11" width="8" height="1.5" fill="#FFFFFF"/><rect x="9" y="13.5" width="6" height="1" fill="#FFFFFF"/></svg> },
  { name: "Cloudflare", icon: <svg key="cloudflare" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M8.5 12l-3 5h13l3-5H8.5z" fill="#F38020"/><path d="M6.5 14l-2 3h10l2-3H6.5z" fill="#F38020" opacity="0.7"/></svg> },
  { name: "Sentry", icon: <svg key="sentry" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2L2 19h4l6-10 6 10h4L12 2z" fill="#362D59"/><path d="M12 6l-4 7h8l-4-7z" fill="#FFFFFF"/></svg> },
  { name: "Resend", icon: <svg key="resend" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M2 6l10 7 10-7v12H2V6z" fill="#000"/><path d="M2 6l10 7 10-7H2z" fill="#E5484D"/></svg> },
  { name: "Prisma", icon: <svg key="prisma" className="h-6 w-auto" viewBox="0 0 24 24"><path d="M12 2L3 20h18L12 2z" fill="#2D3748"/><path d="M12 4l7 14H5l7-14z" fill="#FFFFFF" opacity="0.9"/><path d="M12 8l-3 8h6l-3-8z" fill="#2D3748"/></svg> },
  { name: "tRPC", icon: <svg key="trpc" className="h-6 w-auto" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#398CC7"/><text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">tRPC</text></svg> },
  { name: "Shadcn", icon: <svg key="shadcn" className="h-6 w-auto" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#000"/><path d="M7 17L17 7" stroke="#F7F2D4" strokeWidth="2" strokeLinecap="round"/></svg> },
];

export default function Marquee() {
  return (
    <section className="w-full bg-[#000000] border-y border-[#FFFFFF]/10 py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-6 mb-5">
        <div className="text-center">
          <span className="text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase">
            Technologies We Build With
          </span>
        </div>
      </div>
      <div className="overflow-hidden">
        <div className="flex gap-0 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap items-center">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-8 text-sm text-[#9CA3AF] font-mono">
              {item.icon}
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}