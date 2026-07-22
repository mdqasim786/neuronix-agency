"use client";

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDrawer } from "@/lib/DrawerContext";

export default function ContactDrawer() {
  const { isOpen, closeDrawer } = useDrawer();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white/80"
            onClick={closeDrawer}
          />
          <div className="pointer-events-none fixed inset-y-0 right-0 z-[60] flex max-w-full pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="pointer-events-auto w-screen max-w-md"
            >
              <div className="flex h-full flex-col overflow-y-scroll bg-white border-l border-[#000000]/10 shadow-2xl py-5 px-6">
                <div className="flex items-start justify-between">
                  <h2 className="font-syne text-xl font-bold text-[#000000]">
                    Start Your Project
                  </h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button
                      onClick={closeDrawer}
                      type="button"
                      className="rounded-full text-[#000000]/60 hover:text-[#000000] bg-[#F7F2D4]/5 p-2 hover:bg-[#000000]/10 transition-all"
                    >
                      <span className="sr-only">Close panel</span>
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="relative mt-6 flex-1">
                  {!submitted ? (
                    <div className="space-y-5">
                      <p className="text-[#000000]/75 text-sm">
                        Tell us about your project and we&apos;ll get back to you within 24 hours with a custom proposal.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Your Name
                          </label>
                          <input
                            type="text"
                            required
                            className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none"
                            placeholder="Jane Doe"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none"
                            placeholder="jane@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Phone / WhatsApp
                          </label>
                          <input
                            type="tel"
                            required
                            className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none"
                            placeholder="+92 300 0000000"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            What do you need?
                          </label>
                          <select className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none">
                            <option value="">Select a service</option>
                            <option value="web">Web & App Development</option>
                            <option value="seo">SEO Optimization</option>
                            <option value="ai-systems">AI Systems Development</option>
                            <option value="automation">AI Business Automation</option>
                            <option value="full">Full Package</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Budget Range
                          </label>
                          <select className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none">
                            <option value="">Select your budget</option>
                            <option value="low">Under $1,000</option>
                            <option value="mid">$1,000 – $5,000</option>
                            <option value="high">$5,000 – $15,000</option>
                            <option value="premium">$15,000+</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Timeline
                          </label>
                          <select className="mt-1 w-full rounded-xl bg-[#FFFFFF] border border-[#000000]/10 focus:border-[#F7F2D4]/50 focus:ring-1 focus:ring-[#F7F2D4]/20 text-[#000000] px-4 py-2.5 text-sm transition-all outline-none">
                            <option value="">Select your timeline</option>
                            <option value="urgent">ASAP (1-2 weeks)</option>
                            <option value="normal">Standard (3-6 weeks)</option>
                            <option value="relaxed">Relaxed (2-3 months)</option>
                            <option value="flexible">Flexible / Not sure</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                            Project Details
                          </label>
                          <textarea
                            rows={2}
                            required
                            className="mt-1 w-full rounded-xl bg-[#F7F2D4]/5 border border-[#000000]/10 focus:border-[#F7F2D4] focus:ring-1 focus:ring-[#F7F2D4] text-[#000000] px-4 py-2.5 text-sm transition-all outline-none resize-none"
                            placeholder="Briefly describe your project..."
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-all transform active:scale-95 shadow-lg"
                        >
                          <span>Send Message</span>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 12h14M12 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center p-6 bg-[#FFFFFF] rounded-2xl border border-[#F7F2D4]/20 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-[#F7F2D4]/10 flex items-center justify-center border border-[#F7F2D4]/30">
                        <svg
                          className="w-8 h-8 text-[#000000]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="font-syne text-xl font-bold text-[#000000]">
                        Message Sent!
                      </h3>
                      <p className="text-sm text-[#000000]/80 leading-relaxed">
                        Thank you for reaching out. Our team will review your
                        project details and get back to you within 24 hours.
                      </p>
                      <button
                        onClick={resetForm}
                        className="text-xs uppercase tracking-wider text-[#000000] font-bold border-b border-[#F7F2D4] pb-0.5 hover:text-[#000000] hover:border-[#000000]/10 transition-all"
                      >
                        Send Another Message
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
