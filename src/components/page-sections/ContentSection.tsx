"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ContentSectionProps {
  heading: string;
  body: string | React.ReactNode;
  imagePosition?: "left" | "right" | "none";
  imageSrc?: string;
  imageAlt?: string;
  backgroundVariant?: "white" | "light-blue" | "light-gray";
  ctaButton?: {
    text: string;
    href: string;
    variant?: "primary" | "secondary";
  };
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function ContentSection({
  heading,
  body,
  imagePosition = "right",
  imageSrc,
  imageAlt,
  backgroundVariant = "white",
  ctaButton,
}: ContentSectionProps) {
  return (
    <section className={`py-16 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className={`flex flex-col ${imagePosition !== "none" ? "lg:flex-row" : ""} items-center gap-10 lg:gap-16`}>
          {/* Image */}
          {imageSrc && imagePosition !== "none" && (
            <motion.div
              initial={{ opacity: 0, x: imagePosition === "left" ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`lg:w-1/2 ${imagePosition === "left" ? "lg:order-1" : "lg:order-2"}`}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#10B981]/10 to-[#2563EB]/10 rounded-3xl blur-2xl" />
                <img
                  src={imageSrc}
                  alt={imageAlt || heading}
                  className="relative rounded-2xl shadow-xl w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: imagePosition === "left" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`${imagePosition !== "none" ? "lg:w-1/2" : "max-w-3xl mx-auto"} ${imagePosition === "left" ? "lg:order-2" : "lg:order-1"}`}
          >
            <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-5">
              {heading}
            </h2>
            {typeof body === "string" ? (
              <p className="text-[15px] md:text-[17px] text-[#6B7280] leading-relaxed mb-6">
                {body}
              </p>
            ) : (
              <div className="mb-6">{body}</div>
            )}
            {ctaButton && (
              <a
                href={ctaButton.href}
                className={`inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-xl transition-all duration-200 ${
                  ctaButton.variant === "secondary"
                    ? "border-2 border-[#0B2A78]/20 text-[#0B2A78] hover:border-[#0B2A78]/40 hover:bg-[#0B2A78]/5"
                    : "bg-[#0B2A78] text-white hover:bg-[#1e40af] shadow-lg hover:shadow-xl"
                }`}
              >
                {ctaButton.text}
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}