"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export default function InteractiveShowcase() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("web-app");
  const [goal, setGoal] = useState("leads-sales");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    
    // Simulate inquiry submission
    setSubmitted(true);
  };

  return (
    <section className="relative py-28 overflow-hidden bg-[#050505] text-[#FFFFFF]">
      {/* Aurora Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#F7F2D4]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#E8DDB5]/5 blur-[100px] pointer-events-none" />
      
      {/* Micro Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none opacity-40" />

      {/* Decorative top dividing border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFFFFF]/10 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form-panel"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative bg-gradient-to-b from-[#121214]/80 to-[#0C0C0E]/95 border border-[#FFFFFF]/10 rounded-3xl p-8 md:p-14 backdrop-blur-md shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
            >
              {/* Corner accent glow lines */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#F7F2D4]/20 to-transparent" />
              <div className="absolute -inset-px rounded-3xl border border-[#F7F2D4]/5 pointer-events-none" />

              {/* Minimal Header */}
              <div className="mb-12 flex items-center justify-between">
                <div>
                  <span className="text-[#F7F2D4] font-semibold text-xs tracking-[0.25em] uppercase block mb-3">
                    Project Planner
                  </span>
                  <h2 className="font-syne text-[clamp(28px,3.8vw,42px)] font-bold tracking-[-0.03em] leading-[1.1] text-white">
                    Let&apos;s build something together.
                  </h2>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 bg-[#FFFFFF]/5 border border-[#FFFFFF]/10 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F7F2D4]" />
                  <span>Custom Scoped</span>
                </div>
              </div>

              {/* Conversational Natural Language Form */}
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="font-syne text-[clamp(20px,2.8vw,30px)] font-bold tracking-[-0.02em] leading-[1.7] text-[#9CA3AF]">
                  Hello, my name is{" "}
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="your name"
                    className="border-b-2 border-[#FFFFFF]/20 focus:border-[#F7F2D4] bg-transparent outline-none px-2 py-0.5 w-[200px] text-center placeholder-[#9CA3AF]/30 transition-all duration-300 font-semibold text-[#F7F2D4] focus:ring-4 focus:ring-[#F7F2D4]/5"
                  />
                  , and you can reach me at{" "}
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your email"
                    className="border-b-2 border-[#FFFFFF]/20 focus:border-[#F7F2D4] bg-transparent outline-none px-2 py-0.5 w-[230px] text-center placeholder-[#9CA3AF]/30 transition-all duration-300 font-semibold text-[#F7F2D4] focus:ring-4 focus:ring-[#F7F2D4]/5"
                  />
                  . <br className="hidden lg:inline" />
                  I would like to collaborate with your team on a{" "}
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="border-b-2 border-[#FFFFFF]/20 focus:border-[#F7F2D4] bg-transparent outline-none py-0.5 cursor-pointer text-[#F7F2D4] hover:text-[#F7F2D4]/90 transition-all duration-300 text-[0.98em] font-semibold focus:ring-4 focus:ring-[#F7F2D4]/5"
                  >
                    <option value="web-app" className="text-white bg-[#121214] text-sm font-sans">Web App or SaaS platform</option>
                    <option value="ai-system" className="text-white bg-[#121214] text-sm font-sans">Custom AI Chat or Search system</option>
                    <option value="automation" className="text-white bg-[#121214] text-sm font-sans">Business process automation</option>
                    <option value="seo-growth" className="text-white bg-[#121214] text-sm font-sans">Conversion-driven SEO site</option>
                  </select>
                  {" "}to help my business{" "}
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="border-b-2 border-[#FFFFFF]/20 focus:border-[#F7F2D4] bg-transparent outline-none py-0.5 cursor-pointer text-[#F7F2D4] hover:text-[#F7F2D4]/90 transition-all duration-300 text-[0.98em] font-semibold focus:ring-4 focus:ring-[#F7F2D4]/5"
                  >
                    <option value="leads-sales" className="text-white bg-[#121214] text-sm font-sans">acquire more leads & sales</option>
                    <option value="save-time" className="text-white bg-[#121214] text-sm font-sans">automate operational tasks</option>
                    <option value="launch-mvp" className="text-white bg-[#121214] text-sm font-sans">launch a new product quickly</option>
                    <option value="modernize" className="text-white bg-[#121214] text-sm font-sans">upgrade outdated software systems</option>
                  </select>
                  .
                </div>

                {/* Styled CTA Button and Details Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-6 border-t border-[#FFFFFF]/5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      className="bg-[#F7F2D4] hover:bg-[#E8DDB5] text-[#000000] font-bold px-8 py-4 rounded-xl text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-[0_4px_25px_rgba(247,242,212,0.25)] flex items-center justify-center gap-2 group self-start"
                    >
                      Send Project Inquiry
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                    <span className="text-[11px] text-[#9CA3AF] block sm:inline">Typical reply time: <strong>under 12 hours</strong></span>
                  </div>
                  <p className="text-xs text-[#6B7280] leading-relaxed max-w-xs md:text-right">
                    No complicated onboarding. We will review your selections and email a scoping blueprint.
                  </p>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success-panel"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-b from-[#121214]/80 to-[#0C0C0E]/95 border border-[#F7F2D4]/20 rounded-3xl p-12 md:p-16 text-center space-y-6 max-w-2xl mx-auto shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#F7F2D4]" />
              <div className="w-16 h-16 mx-auto rounded-full bg-[#F7F2D4]/10 flex items-center justify-center border border-[#F7F2D4]/30 text-[#F7F2D4] shadow-[0_0_20px_rgba(247,242,212,0.15)] animate-pulse">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-syne text-2xl md:text-3xl font-bold text-white">Inquiry Received</h3>
              <p className="text-[#9CA3AF] text-sm md:text-base leading-relaxed">
                Thank you, <strong className="text-white">{name}</strong>. We&apos;ve logged your request regarding a{" "}
                <span className="text-[#F7F2D4] font-semibold">{service === "web-app" ? "Web App" : service === "ai-system" ? "AI Integration" : service === "automation" ? "Process Automation" : "SEO platform"}</span>. 
                Our team will reach out to you at <span className="text-white underline">{email}</span> within 12 hours with a custom scoping document.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setSubmitted(false);
                  }}
                  className="text-xs font-semibold uppercase tracking-wider text-[#F7F2D4] hover:text-[#E8DDB5] border-b border-[#F7F2D4]/30 pb-0.5 transition-colors"
                >
                  Send another request
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
