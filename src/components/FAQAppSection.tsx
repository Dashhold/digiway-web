"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "What is Digiway?",
    answer: "Digiway is a comprehensive payment gateway solution that enables businesses to accept, process, and manage online payments seamlessly. We provide enterprise-grade infrastructure with consumer-grade simplicity.",
  },
  {
    question: "How is Digiway different from other payment platforms?",
    answer: "Digiway offers AI-powered fraud detection, instant settlements, voice-enabled payments, and 24×7 support. Our platform is built with bank-grade security and PCI DSS compliance, ensuring the highest level of protection for your transactions.",
  },
  {
    question: "Is Digiway Safe?",
    answer: "Yes, absolutely. Digiway uses 256-bit encryption, is PCI DSS Level 1 compliant, and follows RBI guidelines. We implement multi-layer security protocols to protect every transaction and keep your data safe.",
  },
  {
    question: "How does Digiway Work?",
    answer: "Digiway integrates seamlessly with your website or app through our APIs and SDKs. Once integrated, customers can make payments using various methods like UPI, cards, net banking, and wallets. Funds are settled directly to your bank account.",
  },
  {
    question: "How to do bulk invoice payments?",
    answer: "You can upload multiple invoices through our dashboard and send payment links to your customers via email or SMS. Our bulk payment feature allows you to process hundreds of invoices in minutes with automated reconciliation.",
  },
];

export default function FAQAppSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-[#F0F4FF] to-[#E8EFFF]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">
          {/* FAQ Section - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[20px] sm:text-[24px] md:text-[28px] font-bold text-[#1E3A8A] mb-4 md:mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-2.5 md:space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] font-semibold text-[#1E3A8A] pr-3 md:pr-4">
                      {faq.question}
                    </span>
                    <div className="flex-shrink-0">
                      {openIndex === index ? (
                        <Minus className="w-4 h-4 md:w-5 md:h-5 text-[#4F46E5]" strokeWidth={2.5} />
                      ) : (
                        <Plus className="w-4 h-4 md:w-5 md:h-5 text-[#6B7280]" strokeWidth={2.5} />
                      )}
                    </div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openIndex === index ? "auto" : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 md:px-5 pb-4 md:pb-5 pt-0">
                      <p className="text-[12px] sm:text-[13px] md:text-[14px] leading-[1.7] text-[#6B7280]">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* App Download Section - Right Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Banner with Phone */}
            <div
              className="relative rounded-2xl md:rounded-3xl overflow-visible"
              style={{
                background: "linear-gradient(135deg, #D8E4FF 0%, #E8EFFF 100%)",
                border: "1px solid rgba(11,42,120,0.08)",
              }}
            >
              {/* Background Decorative Elements */}
              <div className="absolute top-1/2 right-8 md:right-16 lg:right-32 w-32 h-32 md:w-48 md:h-48 lg:w-96 lg:h-96 bg-blue-400/5 rounded-full blur-3xl -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 md:w-32 md:h-32 lg:w-64 lg:h-64 bg-emerald-400/5 rounded-full blur-3xl"></div>

              {/* Content Container */}
              <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:py-10 lg:px-12 min-h-[320px] sm:min-h-[360px] md:min-h-[300px] lg:min-h-[400px]">
                
                {/* Text Content - Visible on Mobile, Hidden on Desktop */}
                <div className="md:hidden mb-4">
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B2A78] leading-tight mb-2">
                    Download the Digiway App
                  </h3>
                  <p className="text-[13px] sm:text-[14px] text-[#64748B] mb-4">
                    Manage your business anytime, anywhere
                  </p>

                  {/* App Store Buttons - Inside Banner on Mobile */}
                  <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mb-4">
                    <a
                      href="https://play.google.com/store"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="bg-black text-white rounded-lg px-4 py-2.5 flex items-center gap-2.5 shadow-md">
                        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-[8px] leading-tight opacity-80">GET IT ON</div>
                          <div className="text-[13px] font-semibold leading-tight">Google Play</div>
                        </div>
                      </div>
                    </a>
                    <a
                      href="https://apps.apple.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="bg-black text-white rounded-lg px-4 py-2.5 flex items-center gap-2.5 shadow-md">
                        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-[8px] leading-tight opacity-80">Download on the</div>
                          <div className="text-[13px] font-semibold leading-tight">App Store</div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Phone Image - Positioned from bottom */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="absolute bottom-0 right-2 sm:right-4 md:right-6 lg:right-8 xl:right-12"
                  style={{
                    filter: "drop-shadow(0 15px 40px rgba(15,23,42,0.15))",
                  }}
                >
                  <Image
                    src="/phone-1.png"
                    alt="Digiway App"
                    width={500}
                    height={650}
                    className="h-[180px] sm:h-[220px] md:h-[280px] lg:h-[380px] xl:h-[480px] w-auto object-contain object-bottom"
                    priority
                  />
                </motion.div>
              </div>
            </div>

            {/* App Store Buttons - Below Banner on Desktop only */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden md:flex flex-row items-center justify-center gap-3 lg:gap-4 mt-4 lg:mt-6"
            >
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-black text-white rounded-lg lg:rounded-xl px-5 lg:px-6 py-2.5 lg:py-3 flex items-center gap-2.5 lg:gap-3 shadow-md">
                  <svg className="w-6 h-6 lg:w-7 lg:h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] leading-tight opacity-80">GET IT ON</div>
                    <div className="text-[14px] lg:text-[15px] font-semibold leading-tight">Google Play</div>
                  </div>
                </div>
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-black text-white rounded-lg lg:rounded-xl px-5 lg:px-6 py-2.5 lg:py-3 flex items-center gap-2.5 lg:gap-3 shadow-md">
                  <svg className="w-6 h-6 lg:w-7 lg:h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] leading-tight opacity-80">Download on the</div>
                    <div className="text-[14px] lg:text-[15px] font-semibold leading-tight">App Store</div>
                  </div>
                </div>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
