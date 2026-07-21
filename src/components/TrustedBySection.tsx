"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Zap, Building2, TrendingUp } from "lucide-react";

const logos = [
  { name: "HDFC", src: "/hdfc.png" },
  { name: "ICICI", src: "/icici.png" },
  { name: "Axis Bank", src: "/AXISBANK.png" },
  { name: "Kotak", src: "/kotak.png" },
  { name: "SBI", src: "/sbi.png" },
  { name: "Paytm", src: "/paytm-log.png" },
];

const features = [
  {
    icon: Shield,
    title: "Bank Grade Security",
    description: "256-bit encryption & PCI compliant infrastructure",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Instant API response & high uptime processing",
  },
  {
    icon: Building2,
    title: "Multi Bank Network",
    description: "Integrated with India's leading banking partners",
  },
  {
    icon: TrendingUp,
    title: "99.9% Success Rate",
    description: "Optimized routing for maximum transaction success",
  },
];

export default function TrustedBySection() {
  return (
    <>
    <section className="py-3 lg:py-4 bg-[#F8FAFB] overflow-hidden relative">
      {/* Background Elements - Matching Hero Section */}
      <div className="absolute inset-0">
        {/* Light blue radial gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#60A5FA]/[0.08] rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#3B82F6]/[0.06] rounded-full blur-3xl" />
        
        {/* Mesh gradient overlay */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            linear-gradient(to right, #E0E7FF 1px, transparent 1px),
            linear-gradient(to bottom, #E0E7FF 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-[32%_68%] gap-3 lg:gap-3">
          {/* LEFT CARD - Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-white/60 backdrop-blur-[20px] rounded-xl shadow-[0_20px_60px_rgba(20,45,120,0.08)] border border-white/80 hover:shadow-[0_25px_70px_rgba(20,45,120,0.12)] transition-all duration-300 hover:-translate-y-1 h-full overflow-hidden relative">
              {/* World Map Background - More Visible */}
              <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
                <Image
                  src="/worldmap-dotstyle.png"
                  alt="World Map"
                  fill
                  className="object-cover object-center"
                />
              </div>

              <div className="relative z-10 p-3 sm:p-3.5">
                <div className="mb-3">
                  <h3 className="text-sm sm:text-base font-bold mb-1 leading-tight">
                    <span className="text-[#0B2A78]">
                      Why Businesses
                    </span>
                    <br />
                    <span className="text-[#10B981]">
                      Trust Digiway
                    </span>
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-gray-700 font-medium leading-relaxed">
                    Built with enterprise-grade infrastructure for secure and reliable payment processing.
                  </p>
                </div>

                {/* Feature Blocks */}
                <div className="space-y-2">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="p-2 rounded-lg bg-white/50 backdrop-blur-sm border border-blue-100/60 hover:bg-white/70 hover:border-blue-200 hover:shadow-md transition-all duration-300">
                        <div className="flex items-start gap-2">
                          <div className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full ${
                            index % 2 === 0 
                              ? 'bg-[#0B2A78] shadow-blue-900/30' 
                              : 'bg-[#10B981] shadow-green-500/30'
                          } flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                            <feature.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[11px] sm:text-xs font-bold text-gray-900 mb-0.5">
                              {feature.title}
                            </h4>
                            <p className="text-[10px] sm:text-[11px] text-gray-700 leading-relaxed font-medium">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CARD - Logo Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="bg-white/60 backdrop-blur-[20px] rounded-xl shadow-[0_20px_60px_rgba(20,45,120,0.08)] border border-white/80 hover:shadow-[0_25px_70px_rgba(20,45,120,0.12)] transition-all duration-300 hover:-translate-y-1 h-full flex flex-col overflow-hidden">
              {/* Logo Marquee Container */}
              <div className="bg-gradient-to-br from-[#F8FBFF] to-white rounded-lg p-2 overflow-hidden relative border-b border-blue-50 mx-3 mt-3">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-r from-[#F8FBFF] via-[#F8FBFF] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none" />

                {/* Infinite Scroll */}
                <div className="relative flex">
                  <div className="flex animate-marquee-seamless hover:[animation-play-state:paused]">
                    {[...logos, ...logos].map((logo, index) => (
                      <div
                        key={`logo-${index}`}
                        className="flex items-center justify-center flex-shrink-0 mx-3 sm:mx-4 hover:scale-110 transition-all duration-300"
                      >
                        <Image
                          src={logo.src}
                          alt={logo.name}
                          width={70}
                          height={25}
                          className="h-5 sm:h-6 lg:h-6 w-auto object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Section with World Map Background */}
              <div className="relative flex-1 p-3 sm:p-4">
                {/* World Map Background - More Visible */}
                <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
                  <Image
                    src="/worldmap-dotstyle.png"
                    alt="World Map"
                    fill
                    className="object-cover object-center"
                  />
                </div>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col justify-between h-full gap-2.5">
                  {/* Hero Text */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center lg:text-left"
                  >
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                      <span className="text-[#0B2A78]">
                        One Platform
                      </span>
                      <br />
                      <span className="text-[#10B981]">
                        Unlimited Payouts
                      </span>
                    </h3>
                  </motion.div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      className="text-center lg:text-left p-2.5 sm:p-3 rounded-lg bg-white/50 backdrop-blur-sm border border-blue-100/60 hover:bg-white/70 hover:border-blue-200 transition-all duration-300"
                    >
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0B2A78] mb-0.5">
                        100+
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-700 font-medium leading-tight">
                        Trusted Bank Partners
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      className="text-center lg:text-left p-2.5 sm:p-3 rounded-lg bg-white/50 backdrop-blur-sm border border-green-100/60 hover:bg-white/70 hover:border-green-200 transition-all duration-300"
                    >
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#10B981] mb-0.5">
                        10,000+
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-700 font-medium leading-tight">
                        Active Businesses
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.6 }}
                      className="text-center lg:text-left p-2.5 sm:p-3 rounded-lg bg-white/50 backdrop-blur-sm border border-blue-100/60 hover:bg-white/70 hover:border-blue-200 transition-all duration-300"
                    >
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0B2A78] mb-0.5">
                        99.9%
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-700 font-medium leading-tight">
                        Platform Uptime
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.7 }}
                      className="text-center lg:text-left p-2.5 sm:p-3 rounded-lg bg-white/50 backdrop-blur-sm border border-green-100/60 hover:bg-white/70 hover:border-green-200 transition-all duration-300"
                    >
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-[#10B981] mb-0.5">
                        256-bit
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-700 font-medium leading-tight">
                        Bank-Grade Encryption
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </>
  );
}