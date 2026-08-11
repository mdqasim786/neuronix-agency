"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";

const sections = [
  {
    title: "Acceptance of Terms",
    content: "By accessing or using the Neuronix Tech Labs website and solutions, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our website or solutions.",
  },
  {
    title: "Solutions Description",
    content: "Neuronix Tech Labs provides web development, application development, AI systems, automation, and related technology solutions. The specific scope, deliverables, timeline, and pricing for each project are outlined in a separate proposal or agreement signed by both parties.",
  },
  {
    title: "Project Terms",
    content: "Each project is governed by a separate agreement that defines scope, deliverables, milestones, payment terms, and timelines. In the absence of a signed agreement, these general terms apply to the extent permitted by law. Revisions and additional work outside the agreed scope may incur extra charges.",
  },
  {
    title: "Payment Terms",
    content: "Payment terms are defined in each project proposal or agreement. Typically, projects are structured with milestone-based payments. Late payments may result in project delays or suspension of work until outstanding amounts are cleared.",
  },
  {
    title: "Intellectual Property",
    content: "Upon full payment for a project, the client receives full ownership of the final deliverables specifically created for that project. Neuronix Tech Labs retains the right to display completed work in our portfolio unless otherwise agreed in writing.",
  },
  {
    title: "Confidentiality",
    content: "Both parties agree to keep confidential information shared during the course of a project private and not disclose it to third parties without consent. This obligation continues beyond the termination of the project.",
  },
  {
    title: "Limitation of Liability",
    content: "Neuronix Tech Labs shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our solutions or website. Our total liability for any claim is limited to the amount paid by the client for the specific project giving rise to the claim.",
  },
  {
    title: "Website Usage",
    content: "You agree not to misuse our website for any unlawful purpose or in violation of any applicable laws. This includes attempting to gain unauthorized access, distributing malware, or engaging in any activity that disrupts the website's operation.",
  },
  {
    title: "Third-Party Links",
    content: "Our website may contain links to third-party websites. We are not responsible for the content, privacy practices, or terms of those websites. Accessing third-party links is at your own risk.",
  },
  {
    title: "Changes to Terms",
    content: "We reserve the right to modify these Terms and Conditions at any time. Changes will be posted on this page with the updated effective date. Continued use of our solutions after changes constitutes acceptance of the new terms.",
  },
  {
    title: "Governing Law",
    content: "These Terms and Conditions are governed by the laws of Pakistan. Any disputes arising from these terms shall be resolved through negotiation, and if unresolved, through the courts of Pakistan.",
  },
  {
    title: "Contact",
    content: "For questions about these Terms and Conditions, please reach out to us via email or WhatsApp through our contact page.",
  },
];

export default function TermsClient() {
  return (
    <>
      <PageHero
        headline="Terms & Conditions"
        description="The terms governing our solutions and your use of our website."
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
