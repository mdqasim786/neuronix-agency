"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative min-h-screen py-24 md:py-28 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#FFFFFF] to-white" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-[#000000] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
            Contact
          </span>
          <h2 className="font-syne text-[clamp(28px,4.5vw,48px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#000000]">
            Start the Conversation
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-[#6B7280] text-base leading-relaxed">
              Tell us what you are building, what problem you are solving, and where you need support. We will review your requirements and suggest the most practical next step.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280] font-medium">Email</p>
                  <button
                    onClick={() => copyToClipboard("hello@Neuronix.tech", "email")}
                    className="text-sm text-[#000000] hover:text-[#000000] transition-colors text-left"
                  >
                    hello@Neuronix.tech
                    {copied === "email" && <span className="text-[#000000] text-xs ml-2">Copied!</span>}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280] font-medium">WhatsApp</p>
                  <button
                    onClick={() => copyToClipboard("+92 318 4671907", "phone")}
                    className="text-sm text-[#000000] hover:text-[#000000] transition-colors text-left"
                  >
                    +92 318 4671907
                    {copied === "phone" && <span className="text-[#000000] text-xs ml-2">Copied!</span>}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280] font-medium">Location</p>
                  <p className="text-sm text-[#000000]">Pakistan-based, serving worldwide</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#6B7280]">
              Typical response time: within 24 hours
            </p>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                    Required Service
                  </label>
                  <select className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors">
                    <option value="">Select a service</option>
                    <option value="web">Web & App Development</option>
                    <option value="seo">SEO Optimization</option>
                    <option value="ai">AI Systems Development</option>
                    <option value="automation">AI Business Automation</option>
                    <option value="other">Other / Not sure</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Estimated Budget
                    </label>
                    <select className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors">
                      <option value="">Select range</option>
                      <option value="low">Under $1,000</option>
                      <option value="mid">$1,000 – $5,000</option>
                      <option value="high">$5,000 – $15,000</option>
                      <option value="premium">$15,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                    Project Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg"
                >
                  Request Consultation
                </button>
              </form>
            ) : (
              <div className="bg-[#FFFFFF] border border-[#F7F2D4]/20 rounded-xl p-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F2D4]/10 flex items-center justify-center border border-[#F7F2D4]/30">
                  <svg className="w-7 h-7 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-syne text-xl font-bold text-[#000000]">Thank You</h3>
                <p className="text-sm text-[#6B7280]">
                  Your message has been received. We typically respond within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-wider text-[#000000] font-semibold hover:text-[#000000] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
