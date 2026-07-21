"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface Benefit {
  icon?: any;
  title: string;
  description: string;
}

interface BenefitsSectionProps {
  title: string;
  subtitle?: string;
  benefits: Benefit[];
  layout?: "list" | "grid";
  backgroundVariant?: "white" | "light-blue" | "light-gray";
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function BenefitsSection({
  title,
  subtitle,
  benefits,
  layout = "list",
  backgroundVariant = "white",
}: BenefitsSectionProps) {
  return (
    <section className={`py-16 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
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
          {subtitle && (
            <p className="text-[15px] md:text-[17px] text-[#6B7280] max-w-[600px] mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>

        {layout === "list" ? (
          <div className="max-w-[700px] mx-auto space-y-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {Icon ? (
                      <div className="w-10 h-10 rounded-xl bg-[#f0fdf4] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#10B981]" strokeWidth={2} />
                      </div>
                    ) : (
                      <CheckCircle className="w-6 h-6 text-[#10B981]" strokeWidth={2} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#111827] mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-[14px] text-[#6B7280] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group p-6 bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.1),0_8px_40px_rgba(37,99,235,0.12)] transition-all duration-300"
                >
                  <div className="flex-shrink-0 mb-4">
                    {Icon ? (
                      <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#10B981]" strokeWidth={2} />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-[#10B981]" strokeWidth={2} />
                      </div>
                    )}
                  </div>
                  <h3 className="text-[16px] font-bold text-[#111827] mb-2 group-hover:text-[#10B981] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-[14px] text-[#6B7280] leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}