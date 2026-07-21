"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CTABannerProps {
  heading: string;
  description?: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  backgroundVariant?: "blue" | "emerald" | "gradient";
}

const bgVariants = {
  blue: "bg-gradient-to-br from-[#0B2A78] via-[#1e3a8a] to-[#1e40af]",
  emerald: "bg-gradient-to-br from-[#065f46] via-[#047857] to-[#059669]",
  gradient: "bg-gradient-to-br from-[#0B2A78] via-[#1e3a8a] to-[#10B981]",
};

export default function CTABanner({
  heading,
  description,
  primaryButton,
  secondaryButton,
  backgroundVariant = "blue",
}: CTABannerProps) {
  return (
    <section className={`relative py-16 md:py-24 overflow-hidden ${bgVariants[backgroundVariant]}`}>
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/[0.04] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/[0.03] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div className="relative max-w-[800px] mx-auto px-4 md:px-6 lg:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[28px] md:text-[40px] font-[800] text-white tracking-tight mb-4"
        >
          {heading}
        </motion.h2>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[15px] md:text-[17px] text-white/80 leading-relaxed mb-8 max-w-[560px] mx-auto"
          >
            {description}
          </motion.p>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a
            href={primaryButton.href}
            className="inline-flex items-center gap-2 px-7 py-3 text-[14px] font-semibold bg-white text-[#0B2A78] rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {primaryButton.text}
            <ArrowRight className="w-4 h-4" />
          </a>
          {secondaryButton && (
            <a
              href={secondaryButton.href}
              className="inline-flex items-center gap-2 px-7 py-3 text-[14px] font-semibold border-2 border-white/30 text-white rounded-xl hover:border-white/50 hover:bg-white/10 transition-all duration-200"
            >
              {secondaryButton.text}
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}