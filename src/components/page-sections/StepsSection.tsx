"use client";

import { motion } from "framer-motion";

interface Step {
  title: string;
  description: string;
  icon?: any;
}

interface StepsSectionProps {
  title: string;
  subtitle?: string;
  steps: Step[];
  variant?: "numbered" | "icons" | "minimal";
  backgroundVariant?: "white" | "light-blue" | "light-gray";
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

export default function StepsSection({
  title,
  subtitle,
  steps,
  variant = "numbered",
  backgroundVariant = "white",
}: StepsSectionProps) {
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

        <div className="max-w-[700px] mx-auto relative">
          {/* Connecting line */}
          <div className="absolute left-[23px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-[#10B981]/20 via-[#10B981]/40 to-[#10B981]/20 hidden md:block" />

          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-start gap-5 relative"
                >
                  {/* Step indicator */}
                  <div className="flex-shrink-0 relative z-10">
                    {variant === "numbered" ? (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white text-[16px] font-bold shadow-lg shadow-[#10B981]/20">
                        {index + 1}
                      </div>
                    ) : Icon ? (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center shadow-lg shadow-[#10B981]/20">
                        <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                      </div>
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-[#10B981] mt-4 ml-[18px]" />
                    )}
                  </div>

                  {/* Step content */}
                  <div className="flex-1 pt-2.5">
                    <h3 className="text-[17px] font-bold text-[#111827] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-[14px] text-[#6B7280] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}