"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface ShowcaseRowProps {
  icon?: any;
  eyebrow?: string;
  heading: string;
  body: string;
  bullets?: string[];
  mockup: React.ReactNode;
  mockupPosition?: "left" | "right";
  backgroundVariant?: "white" | "light-blue" | "light-gray";
  ctaButton?: { text: string; href: string };
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function ShowcaseRow({
  icon,
  eyebrow,
  heading,
  body,
  bullets,
  mockup,
  mockupPosition = "right",
  backgroundVariant = "white",
  ctaButton,
}: ShowcaseRowProps) {
  const Icon = icon;
  return (
    <section className={`py-14 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Mockup */}
          <motion.div
            initial={{ opacity: 0, x: mockupPosition === "left" ? -30 : 30, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`w-full lg:w-1/2 flex justify-center ${mockupPosition === "left" ? "lg:order-1" : "lg:order-2"}`}
          >
            {mockup}
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`w-full lg:w-1/2 ${mockupPosition === "left" ? "lg:order-2" : "lg:order-1"}`}
          >
            {(Icon || eyebrow) && (
              <div className="flex items-center gap-2.5 mb-4">
                {Icon && (
                  <span className="w-9 h-9 rounded-full bg-[#10B981] flex items-center justify-center shadow-md shadow-[#10B981]/25">
                    <Icon className="w-4 h-4 text-white" strokeWidth={2.2} />
                  </span>
                )}
                {eyebrow && (
                  <span className="text-[12px] font-bold text-[#10B981] uppercase tracking-wider">{eyebrow}</span>
                )}
              </div>
            )}
            <h2 className="text-[24px] md:text-[32px] font-[800] text-[#111827] tracking-tight mb-4 leading-tight">
              {heading}
            </h2>
            <p className="text-[14px] md:text-[16px] text-[#6B7280] leading-relaxed mb-5">{body}</p>

            {bullets && (
              <ul className="space-y-2.5 mb-6">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[13.5px] text-[#374151]">
                    <span className="w-5 h-5 rounded-full bg-[#10B981]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#10B981]" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {ctaButton && (
              <a
                href={ctaButton.href}
                className="group inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold bg-[#0B2A78] text-white rounded-full hover:bg-[#1e40af] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {ctaButton.text}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
