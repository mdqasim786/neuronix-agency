"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`w-full max-w-7xl mx-auto sticky top-4 z-50 pt-2 will-change-transform px-4 sm:px-6 lg:px-8 transition-[top] duration-300 ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <nav
        className={`rounded-xl px-6 py-4 flex items-center justify-between shadow-lg border border-[#FFFFFF]/10 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "bg-[#000000]/90" : "bg-[#000000]"
        }`}
      >
        <Link href="/" className="flex items-center">
          <img
            src="/logo.webp"
            alt="Neuronix Tech Labs"
            className="h-12 w-auto object-contain scale-[1.75]"
          />
        </Link>

        <div className="hidden md:flex items-center space-x-8 font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-colors duration-200 text-sm ${
                  isActive
                    ? "text-[#FFFFFF]"
                    : "text-[#9CA3AF] hover:text-[#FFFFFF]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-6 py-3 rounded-full items-center space-x-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md"
          >
            <span className="text-sm tracking-wide">Start a Project</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>

          <button
            className="md:hidden text-[#FFFFFF] p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-[#000000]/95 rounded-3xl mt-2 p-6 flex flex-col items-center gap-6 shadow-xl border border-[#FFFFFF]/10 md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-medium text-lg transition-colors ${
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#9CA3AF] hover:text-[#FFFFFF]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-8 py-3 rounded-full flex items-center space-x-2 transition-all shadow-md"
            >
              <span>Start a Project</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
