"use client";

import { motion } from "framer-motion";

interface FeatureItem {
  icon: any;
  title: string;
  description: string;
  iconColor?: string;
}

interface FeatureGridProps {
  title?: string;
  subtitle?: string;
  features: FeatureItem[];
  columns?: 2 | 3 | 4;
  variant?: "cards" | "minimal" | "bordered";
  backgroundVariant?: "white" | "light-blue" | "light-gray";
}

const bgVariants = {
  white: "bg-white",
  "light-blue": "bg-[#f0f9ff]",
  "light-gray": "bg-[#f9fafb]",
};

const iconGradients = [
  "from-emerald-400 to-teal-500",
  "from-blue-400 to-indigo-500",
  "from-violet-400 to-purple-500",
  "from-orange-400 to-amber-500",
  "from-cyan-400 to-blue-500",
  "from-rose-400 to-pink-500",
];

export default function FeatureGrid({
  title,
  subtitle,
  features,
  columns = 3,
  variant = "cards",
  backgroundVariant = "white",
}: FeatureGridProps) {
  const colClasses = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className={`py-16 md:py-20 ${bgVariants[backgroundVariant]}`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            {title && (
              <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-[15px] md:text-[17px] text-[#6B7280] max-w-[600px] mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        <div className={`grid grid-cols-2 ${colClasses[columns]} gap-4 md:gap-6`}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const gradientClass = iconGradients[index % iconGradients.length];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`group relative p-4 md:p-7 rounded-2xl transition-all duration-300 cursor-default ${
                  variant === "cards"
                    ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(11,42,120,0.1),0_2px_8px_rgba(16,185,129,0.08)]"
                    : variant === "bordered"
                    ? "bg-white border border-gray-100 hover:border-[#10B981]/30 hover:shadow-lg hover:shadow-emerald-500/5"
                    : "bg-transparent hover:bg-white/80 hover:shadow-md"
                }`}
              >
                {/* Subtle gradient glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#10B981]/5 to-[#0B2A78]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-3 md:mb-5 bg-gradient-to-br ${gradientClass} shadow-lg shadow-black/5`}>
                    <Icon
                      className="w-4 h-4 md:w-5 md:h-5 text-white"
                      strokeWidth={2.5}
                    />
                  </div>
                  <h3 className="text-[14px] md:text-[17px] font-bold text-[#111827] mb-1.5 md:mb-2.5 group-hover:text-[#0B2A78] transition-colors duration-200 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-[12px] md:text-[14px] text-[#6B7280] leading-relaxed line-clamp-3 md:line-clamp-none">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}