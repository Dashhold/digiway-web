"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items: FAQItem[];
  variant?: "default" | "bordered" | "minimal";
  backgroundVariant?: "white" | "light-blue" | "light-gray";
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function FAQAccordion({
  title = "Frequently Asked Questions",
  items,
  variant = "default",
  backgroundVariant = "white",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`py-16 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[800px] mx-auto px-4 md:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">
            {title}
          </h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className={`rounded-xl overflow-hidden transition-all duration-200 ${
                variant === "bordered"
                  ? "border border-gray-200 hover:border-[#10B981]/40"
                  : variant === "minimal"
                  ? ""
                  : "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset rounded-xl"
                aria-expanded={openIndex === index}
              >
                <span className="text-[15px] font-semibold text-[#111827] pr-4">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#6B7280] flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 text-[14px] text-[#6B7280] leading-relaxed">
                      {item.answer}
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