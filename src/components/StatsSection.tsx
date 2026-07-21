"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "10M+", label: "Transactions Daily" },
  { value: "₹50,000 Cr+", label: "Total Transaction Value" },
  { value: "12,000+", label: "Active Merchants" },
  { value: "99.99%", label: "Uptime" },
  { value: "24×7", label: "Customer Support" },
];

export default function StatsSection() {
  return (
    <section className="py-6 md:py-10 lg:py-12 bg-[#F8FAFB] relative overflow-hidden">
      {/* Background Elements - Matching Solutions Section */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#60A5FA]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#10B981]/[0.05] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            linear-gradient(to right, #E0E7FF 1px, transparent 1px),
            linear-gradient(to bottom, #E0E7FF 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10">
        {/* MOBILE LAYOUT (< md) */}
        <div className="md:hidden relative">
          {/* India Gate - Top Outside Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            animate={{ y: [-4, 0, -4] }}
            className="flex justify-center mb-[-50px] relative z-10"
            style={{
              filter: "drop-shadow(0 8px 20px rgba(15,23,42,0.12))",
              transition: "transform 3s ease-in-out",
            }}
          >
            <Image
              src="/indiagate-comp.png"
              alt="India Gate"
              width={320}
              height={180}
              className="w-[220px] h-auto object-contain"
              priority
            />
          </motion.div>

          {/* Stats Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm border border-white/60"
            style={{
              paddingTop: "70px",
              paddingBottom: "32px",
              paddingLeft: "20px",
              paddingRight: "20px",
            }}
          >
            {/* Background Effects */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[250px] h-[200px] bg-gradient-to-br from-[#C7D7F0]/20 to-transparent rounded-full blur-3xl opacity-60" />
              <div className="absolute bottom-0 left-0 w-[200px] h-[150px] bg-gradient-to-tr from-[#D4E1F5]/15 to-transparent rounded-full blur-3xl opacity-60" />
              
              {/* Subtle dots */}
              <div className="absolute top-8 left-[15%] w-1 h-1 bg-[#8B9DC3]/15 rounded-full"></div>
              <div className="absolute top-20 right-[20%] w-1 h-1 bg-[#8B9DC3]/15 rounded-full"></div>
              <div className="absolute bottom-16 left-[30%] w-1 h-1 bg-[#8B9DC3]/15 rounded-full"></div>
              <div className="absolute bottom-24 right-[25%] w-1 h-1 bg-[#8B9DC3]/15 rounded-full"></div>
            </div>

            <div className="relative z-10">
              {/* Stats Grid - 2x2 + 1 centered */}
              <div className="space-y-4">
                {/* Row 1: 2 columns */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="backdrop-blur-[10px] bg-white/90 border border-[#E6ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] rounded-2xl p-4 text-center cursor-pointer transition-shadow duration-300"
                  >
                    <motion.div 
                      className="text-[24px] font-bold text-[#10B981] leading-none mb-1.5"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      10M+
                    </motion.div>
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Transactions
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.35 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="backdrop-blur-[10px] bg-white/90 border border-[#E6ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] rounded-2xl p-4 text-center cursor-pointer transition-shadow duration-300"
                  >
                    <motion.div 
                      className="text-[24px] font-bold text-[#10B981] leading-none mb-1.5"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      ₹50,000 Cr+
                    </motion.div>
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Transaction Value
                    </div>
                  </motion.div>
                </div>

                {/* Row 2: 2 columns */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="backdrop-blur-[10px] bg-white/90 border border-[#E6ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] rounded-2xl p-4 text-center cursor-pointer transition-shadow duration-300"
                  >
                    <motion.div 
                      className="text-[24px] font-bold text-[#10B981] leading-none mb-1.5"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      12,000+
                    </motion.div>
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Merchants
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.45 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="backdrop-blur-[10px] bg-white/90 border border-[#E6ECF5] shadow-[0_4px_16px_rgba(15,23,42,0.04)] rounded-2xl p-4 text-center cursor-pointer transition-shadow duration-300"
                  >
                    <motion.div 
                      className="text-[24px] font-bold text-[#10B981] leading-none mb-1.5"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      99.99%
                    </motion.div>
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Uptime
                    </div>
                  </motion.div>
                </div>

                {/* Row 3: 1 centered card */}
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="backdrop-blur-[10px] bg-white/70 border border-[#0B2A78]/[0.06] rounded-2xl p-4 text-center w-[calc(50%-8px)] cursor-pointer"
                  >
                    <motion.div 
                      className="text-[24px] font-bold text-[#10B981] leading-none mb-1.5"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      24×7
                    </motion.div>
                    <div className="text-[11px] font-medium text-[#64748B]">
                      Customer Support
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* DESKTOP LAYOUT (md+) */}
        <div className="hidden md:block relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[160px] rounded-3xl overflow-visible"
            style={{
              background: "linear-gradient(135deg, #E8EEF8 0%, #F0F4FA 50%, #E5ECF5 100%)",
            }}
          >
            {/* Background Effects */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-gradient-to-br from-[#C7D7F0]/20 to-transparent rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[250px] bg-gradient-to-tr from-[#D4E1F5]/15 to-transparent rounded-full blur-3xl" />
              
              {/* Decorative dots */}
              <div className="absolute top-8 left-[12%] w-1 h-1 bg-[#8B9DC3]/20 rounded-full"></div>
              <div className="absolute top-16 left-[25%] w-1 h-1 bg-[#8B9DC3]/15 rounded-full"></div>
              <div className="absolute bottom-12 left-[40%] w-1 h-1 bg-[#8B9DC3]/20 rounded-full"></div>
            </div>

            {/* Content Container - Horizontal Layout with India Gate on Right */}
            <div className="relative h-full flex items-center justify-between">
              {/* Statistics - Horizontal Row */}
              <div className="flex items-center gap-6 md:gap-8 lg:gap-10 xl:gap-12 pl-8 md:pl-10 lg:pl-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="cursor-pointer transition-all duration-300"
                  >
                    <motion.div 
                      className="text-[28px] lg:text-[32px] font-bold text-[#10B981] leading-none mb-2"
                      whileHover={{
                        scale: 1.1,
                        textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-[12px] lg:text-[13px] font-medium text-[#5B6B8F] whitespace-nowrap">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* India Gate - Inside Banner - Right Side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden xl:flex items-end h-full pr-0 flex-shrink-0"
              >
                <Image
                  src="/indiagate-comp.png"
                  alt="India Gate"
                  width={640}
                  height={360}
                  className="h-[250px] w-auto object-contain object-bottom"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
