"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/data";

const budgetOptions = [
  { pkr: "Under PKR 100,000 / USD 350", value: "under-100k" },
  { pkr: "PKR 100,000–250,000 / USD 350–900", value: "100k-250k" },
  { pkr: "PKR 250,000–500,000 / USD 900–1,800", value: "250k-500k" },
  { pkr: "PKR 500,000+ / USD 1,800+", value: "500k+" },
  { pkr: "Not sure yet", value: "unsure" },
];

const timelineOptions = [
  { label: "Within 2 weeks", value: "urgent" },
  { label: "3–6 weeks", value: "normal" },
  { label: "2–3 months", value: "relaxed" },
  { label: "Flexible / Not sure", value: "flexible" },
];

export default function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        headline="Let us build something useful."
        description="Tell us what you are building, the problem you want to solve, and where you need technical support."
        image="/images/contact-hero.webp"
      />

      <section className="relative py-24 md:py-28 overflow-hidden bg-[#F9F9F9]">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F9F9F9] to-white" />

        <Container className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Left: Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              <p className="text-[#6B7280] text-base leading-relaxed">
                We review every inquiry personally. Tell us about your project and we will suggest the
                most practical next step.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] font-medium">Email</p>
                    <button
                      onClick={() => copyToClipboard(siteConfig.email, "email")}
                      className="text-sm text-[#000000] hover:text-[#000000] transition-colors text-left"
                    >
                      {siteConfig.email}
                      {copied === "email" && <span className="text-[#000000] text-xs ml-2">Copied!</span>}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] font-medium">WhatsApp</p>
                    <a
                      href={`https://wa.me/${siteConfig.phone.replace(/\s/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#000000] hover:text-[#000000] transition-colors"
                    >
                      {siteConfig.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] font-medium">Location</p>
                    <p className="text-sm text-[#000000]">{siteConfig.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F2D4]/10 border border-[#F7F2D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] font-medium">Response Time</p>
                    <p className="text-sm text-[#000000]">{siteConfig.responseTime}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3"
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Country
                      </label>
                      <input
                        id="country"
                        type="text"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                        placeholder="Pakistan, USA, UAE..."
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="service"
                      required
                      className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="web">Web Development</option>
                      <option value="app">App Development</option>
                      <option value="seo">SEO Optimization</option>
                      <option value="ai-system">AI System</option>
                      <option value="ai-automation">AI Automation</option>
                      <option value="improvement">Existing Product Improvement</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Estimated Budget
                      </label>
                      <select
                        id="budget"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                      >
                        <option value="">Select range</option>
                        {budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.pkr}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                        Preferred Timeline
                      </label>
                      <select
                        id="timeline"
                        required
                        className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors"
                      >
                        <option value="">Select timeline</option>
                        {timelineOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                      Project Description
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      required
                      className="w-full bg-[#FFFFFF] border border-[#000000]/10 rounded-xl px-4 py-3 text-sm text-[#000000] focus:outline-none focus:border-[#F7F2D4]/50 transition-colors resize-none"
                      placeholder="Tell us about your project, goals, current challenges, and timeline expectations..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      "Request Consultation"
                    )}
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
                    Your project brief has been received. We review every inquiry personally and typically respond within 1 hour.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-wider text-[#000000] font-semibold hover:text-[#000000] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* What Happens Next */}
      <section className="relative py-24 md:py-28 overflow-hidden bg-[#000000]">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#F7F2D4]/10 pointer-events-none" />
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[#F7F2D4] font-semibold text-xs tracking-[0.2em] uppercase block mb-4">
              What Happens Next
            </span>
            <h2 className="font-syne text-[clamp(28px,4.5vw,40px)] font-bold tracking-[-0.03em] leading-[1.1] text-[#FFFFFF]">
              After You Submit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Requirement Review",
                desc: "We review the submitted information and identify any missing details.",
              },
              {
                step: "02",
                title: "Discovery Conversation",
                desc: "We discuss goals, scope, timeline, budget, and the most practical solution.",
              },
              {
                step: "03",
                title: "Proposal & Milestones",
                desc: "You receive a clear proposal covering deliverables, timeline, payment milestones, and next steps.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`${i % 2 === 0 ? "bg-[#000000] border-[#FFFFFF]/10" : "bg-white border-[#000000]/10"} border rounded-xl p-6 text-center cursor-default transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(247,242,212,0.15)]`}
              >
                <span className={`font-mono text-2xl font-bold ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"} block mb-3`}>{item.step}</span>
                <h3 className={`font-syne font-bold text-lg ${i % 2 === 0 ? "text-[#FFFFFF]" : "text-[#000000]"} mb-2`}>{item.title}</h3>
                <p className={`${i % 2 === 0 ? "text-[#9CA3AF]" : "text-[#6B7280]"} text-sm leading-relaxed`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
