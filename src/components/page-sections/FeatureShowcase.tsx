"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { LineChartCard } from "./mockups/ChartCards";

interface ShowcaseFeature {
  icon: any;
  title: string;
  description: string;
  bullets?: string[];
}

interface FeatureShowcaseProps {
  title?: string;
  subtitle?: string;
  features: ShowcaseFeature[];
  chart?: {
    title?: string;
    subtitle?: string;
    legend?: string;
    points?: number[];
    labels?: string[];
    footerLabel?: string;
  };
  backgroundVariant?: "white" | "light-blue" | "light-gray";
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function FeatureShowcase({
  title,
  subtitle,
  features,
  chart,
  backgroundVariant = "white",
}: FeatureShowcaseProps) {
  return (
    <section className={`py-16 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 max-w-[620px]"
          >
            {title && (
              <h2 className="text-[26px] md:text-[34px] font-[800] text-[#0B2A78] tracking-tight mb-3 leading-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[15px] md:text-[16px] text-[#6B7280] leading-relaxed">{subtitle}</p>
            )}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-[1fr_400px] gap-6 lg:gap-8 items-stretch">
          {/* Feature cards grid */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
            {features.slice(0, 4).map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`group rounded-2xl p-5 md:p-6 border transition-all duration-300 ${
                    i === 0
                      ? "bg-[#10B981]/[0.04] border-[#10B981]/30"
                      : "bg-white border-gray-100 hover:border-[#10B981]/30"
                  } shadow-[0_4px_24px_rgba(11,42,120,0.05)] hover:shadow-[0_10px_40px_rgba(11,42,120,0.1)]`}
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#10B981] to-[#34d399] flex items-center justify-center mb-4 shadow-lg shadow-[#10B981]/20">
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
                  </div>
                  <h3 className="text-[15px] md:text-[16px] font-bold text-[#111827] mb-2 group-hover:text-[#0B2A78] transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-[12.5px] md:text-[13px] text-[#6B7280] leading-relaxed mb-3">
                    {f.description}
                  </p>
                  {f.bullets && (
                    <ul className="space-y-1.5">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-[12px] text-[#4b5563]">
                          <span className="w-4 h-4 rounded-full bg-[#10B981]/15 flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5 text-[#10B981]" strokeWidth={3} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Chart card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center"
          >
            <LineChartCard {...chart} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
