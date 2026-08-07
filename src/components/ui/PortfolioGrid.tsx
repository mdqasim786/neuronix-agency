"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/lib/data";

const PER_PAGE = 9;

export default function PortfolioGrid() {
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<{ domain: string; images: string[]; index: number } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lastPageRef = useRef(1);
  const totalPages = Math.ceil(portfolio.length / PER_PAGE);
  const items = portfolio.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useEffect(() => {
    if (lastPageRef.current !== page) {
      lastPageRef.current = page;
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [page]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((lb) => lb && { ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length });
      if (e.key === "ArrowRight") setLightbox((lb) => lb && { ...lb, index: (lb.index + 1) % lb.images.length });
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const openImage = (domainName: string, src: string) => {
    const domain = portfolio.find((d) => d.name === domainName);
    if (!domain) return;
    const images = domain.desktop.includes(src) ? domain.desktop : domain.mobile;
    setLightbox({ domain: domainName, images, index: images.indexOf(src) });
  };

  const prev = () => setLightbox((lb) => lb && { ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length });
  const next = () => setLightbox((lb) => lb && { ...lb, index: (lb.index + 1) % lb.images.length });

  return (
    <div ref={gridRef} className="scroll-mt-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
        {items.map((domain, i) => (
          <motion.div
            key={domain.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1 ${
              domain.featured
                ? "lg:col-span-3 bg-[#000000] border border-[#F7F2D4]/30 hover:border-[#F7F2D4] shadow-2xl shadow-black/20"
                : "bg-white border border-[#000000]/10 hover:border-[#F7F2D4]"
            }`}
          >
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3
                  className={`font-syne font-bold text-lg ${domain.featured ? "text-[#F7F2D4]" : "text-[#000000]"}`}
                >
                  {domain.name}
                </h3>
                {domain.featured && (
                  <span className="px-2.5 py-1 rounded-full bg-[#F7F2D4] text-[#000000] text-[10px] font-bold uppercase tracking-wider">
                    Featured
                  </span>
                )}
              </div>
              {domain.tagline && (
                <p
                  className={`text-xs leading-relaxed mb-4 ${
                    domain.featured ? "text-[#9CA3AF]" : "text-[#6B7280]"
                  }`}
                >
                  {domain.tagline}
                </p>
              )}

              <div className="hidden md:grid grid-cols-3 gap-2">
                {domain.desktop.map((src) => (
                  <button key={src} onClick={() => openImage(domain.name, src)} className="block cursor-pointer p-0 border-0 bg-transparent">
                    <img
                      src={src}
                      alt={`${domain.name} desktop preview ${src.split("/").pop()}`}
                      loading="lazy"
                      className={`w-full aspect-[16/9] object-cover rounded-md bg-[#F2F2F2] transition-transform duration-300 hover:scale-105 ${
                        domain.featured ? "border border-[#F7F2D4]/20" : "border border-[#000000]/5"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="md:hidden grid grid-cols-3 gap-2">
                {domain.mobile.map((src) => (
                  <button key={src} onClick={() => openImage(domain.name, src)} className="block cursor-pointer p-0 border-0 bg-transparent">
                    <img
                      src={src}
                      alt={`${domain.name} mobile preview ${src.split("/").pop()}`}
                      loading="lazy"
                      className={`w-full aspect-[9/19] object-cover rounded-md bg-[#F2F2F2] transition-transform duration-300 hover:scale-105 ${
                        domain.featured ? "border border-[#F7F2D4]/20" : "border border-[#000000]/5"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-[min(900px,90vw)] h-[min(70vh,600px)] overflow-hidden rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white text-base font-medium hover:bg-black/80 transition-colors z-10"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              &times;
            </button>
            <img
              src={lightbox.images[lightbox.index]}
              alt={`${lightbox.domain} preview`}
              className="w-full h-full object-contain cursor-zoom-out"
            />

            {lightbox.images.length > 1 && (
              <>
                <button
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white text-lg font-medium hover:bg-black/80 transition-colors z-10"
                  onClick={prev}
                  aria-label="Previous image"
                >
                  &larr;
                </button>
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white text-lg font-medium hover:bg-black/80 transition-colors z-10"
                  onClick={next}
                  aria-label="Next image"
                >
                  &rarr;
                </button>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-black/60 text-white text-xs font-medium">
                  {lightbox.index + 1} / {lightbox.images.length}
                </span>
              </>
            )}

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: "url(/logo.webp)",
                backgroundRepeat: "repeat",
                backgroundSize: "110px auto",
                opacity: 0.12,
              }}
            />
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-10 h-10 rounded-full border border-[#000000]/10 text-sm font-medium text-[#000000] hover:border-[#000000] disabled:opacity-30 disabled:hover:border-[#000000]/10 transition-colors"
            aria-label="Previous page"
          >
            &larr;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                n === page
                  ? "bg-[#000000] text-white"
                  : "border border-[#000000]/10 text-[#000000] hover:border-[#000000]"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-10 h-10 rounded-full border border-[#000000]/10 text-sm font-medium text-[#000000] hover:border-[#000000] disabled:opacity-30 disabled:hover:border-[#000000]/10 transition-colors"
            aria-label="Next page"
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
