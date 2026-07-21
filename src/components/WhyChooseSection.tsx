"use client";

import { motion } from "framer-motion";
import { Shield, Building2, Brain, Clock, Mic } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Bank Grade Security",
    description: "256-bit encryption, PCI DSS certified & RBI compliant",
    color: "#0B2A78",
  },
  {
    icon: Building2,
    title: "Instant Settlements",
    description: "Get settled within 1 day to your bank account",
    color: "#10B981",
  },
  {
    icon: Brain,
    title: "AI-Powered Platform",
    description: "Smart fraud detection & real-time monitoring",
    color: "#0B2A78",
  },
  {
    icon: Clock,
    title: "24×7 Support",
    description: "Round-the-clock support from real humans",
    color: "#10B981",
  },
  {
    icon: Mic,
    title: "Voice Enabled",
    description: "Make payments using voice in 10+ Indian languages",
    color: "#0B2A78",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-8 md:py-10 bg-[#F8FAFB] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Radial gradient glows with animation */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.06, 0.08, 0.06],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#60A5FA] rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.05, 0.07, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#10B981] rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.04, 0.06, 0.04],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0B2A78] rounded-full blur-3xl"
        />

        {/* Mesh grid pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            linear-gradient(to right, #E0E7FF 1px, transparent 1px),
            linear-gradient(to bottom, #E0E7FF 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />

        {/* Floating particles */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-[20%] w-2 h-2 bg-blue-400/30 rounded-full blur-sm"
        />
        
        <motion.div
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-40 right-[30%] w-3 h-3 bg-green-400/30 rounded-full blur-sm"
        />

        <motion.div
          animate={{
            y: [-15, 15, -15],
            x: [15, -15, 15],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-32 left-[40%] w-2 h-2 bg-blue-500/30 rounded-full blur-sm"
        />

        <motion.div
          animate={{
            y: [10, -10, 10],
            x: [-15, 15, -15],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
          className="absolute bottom-20 right-[25%] w-3 h-3 bg-green-500/30 rounded-full blur-sm"
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 lg:px-10 relative z-10">
        {/* Section Header - Left Aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="text-[10px] md:text-[11px] font-bold text-gray-600 tracking-[1.5px] uppercase mb-1.5">
            WHY CHOOSE DIGIWAY?
          </div>
          <h2 className="text-[22px] sm:text-[26px] md:text-[28px] lg:text-[32px] font-bold leading-tight">
            <span className="text-[#0B2A78]">Powering Growth.</span>{" "}
            <span className="text-[#10B981]">Building Trust.</span>
          </h2>
        </motion.div>

        {/* Features Grid - Glassmorphism Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group h-full"
              >
                {/* Glassmorphism Card */}
                <div className="h-full bg-white/30 backdrop-blur-2xl rounded-xl p-3 md:p-4 border border-white/40 hover:bg-white/40 hover:border-white/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(11,42,120,0.15)] flex flex-col relative overflow-hidden">
                  {/* Glossy overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Content container */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon Container - No Background */}
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.3 }}
                      className="w-10 h-10 md:w-12 md:h-12 mb-2 md:mb-3 flex items-center justify-center"
                    >
                      <Icon 
                        className="w-6 h-6 md:w-7 md:h-7"
                        style={{ 
                          color: feature.color,
                        }}
                        strokeWidth={2.5}
                      />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-[13px] md:text-[14px] font-bold text-[#0B2A78] mb-1 leading-tight group-hover:text-[#10B981] transition-colors duration-300" style={{
                        textShadow: "0 1px 2px rgba(255, 255, 255, 0.8)"
                      }}>
                        {feature.title}
                      </h3>
                      <p className="text-[11px] md:text-[12px] leading-[1.5] md:leading-[1.6] text-gray-700 font-medium" style={{
                        textShadow: "0 1px 1px rgba(255, 255, 255, 0.5)"
                      }}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
