"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";

const sections = [
  {
    title: "Information We Collect",
    content: "We may collect personal information such as your name, email address, phone number, and company name when you fill out our contact form, subscribe to our newsletter, or communicate with us through email or other channels. We also automatically collect technical data including IP address, browser type, device information, and usage patterns when you visit our website.",
  },
  {
    title: "How We Use Your Information",
    content: "The information we collect is used to respond to your inquiries, provide our services, improve our website and offerings, send relevant communications about our services, and comply with legal obligations. We do not sell your personal information to third parties.",
  },
  {
    title: "Data Protection",
    content: "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. This includes secure servers, encrypted communications, and restricted access to personal information.",
  },
  {
    title: "Third-Party Services",
    content: "We may use third-party service providers for hosting, analytics, email delivery, and payment processing. These providers have access to your information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.",
  },
  {
    title: "Cookies",
    content: "Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings.",
  },
  {
    title: "Your Rights",
    content: "Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. You may also have the right to restrict or object to certain processing activities. To exercise these rights, please contact us using the information below.",
  },
  {
    title: "Changes to This Policy",
    content: "We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with the updated effective date. We encourage you to review this policy periodically.",
  },
  {
    title: "Contact Us",
    content: "If you have any questions about this Privacy Policy or how we handle your data, please contact us via email or WhatsApp through our contact page.",
  },
];

export default function PrivacyPolicyClient() {
  return (
    <>
      <PageHero
        headline="Privacy Policy"
        description="How we collect, use, and protect your data."
      />

      <section className="relative py-24 md:py-28 overflow-hidden bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm text-[#6B7280] leading-relaxed mb-12"
          >
            <p>Last updated: July 2026</p>
          </motion.div>

          <div className="space-y-10">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <h2 className="font-syne text-lg md:text-xl font-bold text-[#000000] mb-3">
                  {section.title}
                </h2>
                <p className="text-[#6B7280] text-sm md:text-base leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
