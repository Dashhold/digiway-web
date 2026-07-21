"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "How do I get started with Digiway?", answer: "Getting started is simple. Sign up on our platform, complete the KYC verification, and integrate our APIs or use our dashboard to start accepting payments within minutes. Our onboarding team is available 24×7 to help you every step of the way." },
  { question: "What payment methods does Digiway support?", answer: "Digiway supports 100+ payment methods including UPI, Credit/Debit Cards (Visa, Mastercard, Rupay), Net Banking (50+ banks), Popular Wallets (Paytm, PhonePe, Amazon Pay), EMI options, and International payments." },
  { question: "How does the settlement process work?", answer: "Digiway offers T+0 instant settlement for eligible businesses, meaning funds are transferred to your bank account within seconds of the transaction. For standard settlement, we offer T+1 settlement." },
  { question: "Is Digiway secure and compliant?", answer: "Absolutely. Digiway is PCI DSS Level 1 compliant, RBI certified, and uses 256-bit AES encryption for all data. Our AI-powered fraud detection system monitors every transaction in real-time." },
  { question: "What are the pricing and fees?", answer: "Digiway offers transparent, competitive pricing with no hidden fees. UPI starts at 0% fees, cards at 1.75% + GST, and net banking at flat ₹10 per transaction. Custom pricing is available for high-volume businesses." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 lg:py-16 bg-[#f8faff]">
      <div className="max-w-[680px] mx-auto px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-[28px] lg:text-[32px] font-extrabold text-[#1a1a2e] tracking-[-0.02em]">
            Frequently Asked <span className="gradient-text-blue">Questions</span>
          </h2>
          <p className="mt-2.5 text-[14px] text-[#5a5a7a]">Everything you need to know about Digiway</p>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="bg-white rounded-xl card-shadow overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full p-4 text-left"
              >
                <span className="text-[13px] font-semibold text-[#1a1a2e] pr-4">{faq.question}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#8a8aaa] flex-shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-4 pb-4">
                      <p className="text-[12.5px] leading-[1.7] text-[#6a6a8a]">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}