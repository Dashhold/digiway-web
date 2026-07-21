"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Shield,
  ArrowRight,
  CreditCard,
  Smartphone,
  QrCode,
  Globe,
  Zap,
  BarChart3,
  Users,
  CheckCircle,
  Lock,
  Clock,
  Headphones,
  Download,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

// Payment Product Icons
const paymentProducts = [
  { icon: CreditCard, label: "Payment Gateway", color: "#2563EB" },
  { icon: Zap, label: "BBPS", color: "#10B981" },
  { icon: Smartphone, label: "AEPS", color: "#F59E0B" },
  { icon: Smartphone, label: "UPI Payments", color: "#8B5CF6" },
  { icon: QrCode, label: "QR Payments", color: "#EC4899" },
  { icon: Globe, label: "International", color: "#06B6D4" },
];

// Trust Row Items
const trustItems = [
  { icon: Lock, label: "100% Secure" },
  { icon: CheckCircle, label: "PCI DSS Certified" },
  { icon: BarChart3, label: "99.99% Uptime" },
  { icon: Headphones, label: "24×7 Support" },
];

export default function HeroSection() {
  return (
    <section className="relative pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden bg-[#F8FAFB]">
      {/* Background Elements */}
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
          backgroundSize: '60px 0px'
        }} />
        
        {/* Curved abstract lines */}
        <svg className="absolute top-20 right-0 w-[400px] h-[400px] opacity-20" viewBox="0 0 600 600">
          <path
            d="M 0 300 Q 150 150 300 300 T 600 300"
            stroke="#3B82F6"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
          <path
            d="M 0 200 Q 200 50 400 200 T 600 200"
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
        </svg>

        {/* World Map - Behind Dashboard */}
        <div className="absolute top-0 right-0 w-[55%] h-full flex items-center justify-center opacity-[0.15]">
          <Image
            src="/worldmap-dotstyle.png"
            alt=""
            width={960}
            height={720}
            className="object-contain scale-120"
            priority
          />
        </div>
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 xl:gap-10">
          {/* Left Content */}
          <div className="lg:w-1/2 space-y-4 md:space-y-5">
            {/* Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-[#10B981]/10 to-[#0B2A78]/10 border border-[#10B981]/20 rounded-full"
            >
              <div className="w-1 h-1 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[9px] md:text-[10px] font-semibold text-[#0B2A78]">
                Smart Payment Solutions for Every Business
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <h1 className="text-[32px] sm:text-[38px] md:text-[48px] lg:text-[52px] font-[800] leading-[0.95] tracking-[-0.02em]">
                <span className="text-[#0B2A78]">India's Complete</span>
                <br />
                <span className="text-[#0B2A78]">Financial Platform</span>
                <br />
                <span className="text-[#10B981]">for Businesses</span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[13px] md:text-[14px] leading-relaxed text-[#6B7280] max-w-[480px]"
            >
              Accept payments, automate payouts, and grow your business with India's most trusted payment infrastructure.
            </motion.p>

            {/* Payment Product Icons */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-2.5"
            >
              {paymentProducts.map((product, index) => (
                <motion.div
                  key={product.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="group relative"
                >
                  <div className="w-[44px] h-[44px] md:w-[48px] md:h-[48px] bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] flex items-center justify-center cursor-pointer transition-all hover:shadow-[0_6px_24px_rgba(0,0,0,0.12)]">
                    <product.icon 
                      className="w-4 h-4 md:w-5 md:h-5 transition-colors" 
                      style={{ color: product.color }}
                    />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#111827] text-white text-[10px] font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {product.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-2.5"
            >
              <button className="inline-flex items-center gap-2 px-6 py-2.5 text-[13px] font-semibold text-white bg-[#0B2A78] rounded-xl hover:bg-[#0B2A78]/90 transition-all hover:shadow-[0_0_25px_rgba(16,185,129,0.3)]">
                Get Started Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center gap-2 px-6 py-2.5 text-[13px] font-semibold text-[#0B2A78] bg-white border-2 border-[#0B2A78]/20 rounded-xl hover:border-[#0B2A78]/40 transition-all">
                Contact Sales
              </button>
            </motion.div>

            {/* Trust Row */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:flex md:flex-wrap gap-4 md:gap-6 pt-2"
            >
              {/* 100% Secure */}
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-5 h-5 md:w-7 md:h-7 text-[#10B981]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] md:text-[12px] font-bold text-[#111827] leading-tight">100% Secure</div>
                  <div className="text-[8px] md:text-[10px] text-[#6B7280]">& Compliant</div>
                </div>
              </div>

              {/* PCI DSS Certified */}
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 md:w-7 md:h-7 text-[#10B981]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] md:text-[12px] font-bold text-[#111827] leading-tight">PCI DSS</div>
                  <div className="text-[8px] md:text-[10px] text-[#6B7280]">Certified</div>
                </div>
              </div>

              {/* 99.99% Uptime */}
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 md:w-7 md:h-7 text-[#6366F1]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] md:text-[12px] font-bold text-[#111827] leading-tight">99.99%</div>
                  <div className="text-[8px] md:text-[10px] text-[#6B7280]">Uptime</div>
                </div>
              </div>

              {/* 24x7 Support */}
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center flex-shrink-0">
                  <Headphones className="w-5 h-5 md:w-7 md:h-7 text-[#6366F1]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-[10px] md:text-[12px] font-bold text-[#111827] leading-tight">24x7</div>
                  <div className="text-[8px] md:text-[10px] text-[#6B7280]">Support</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Dashboard Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 relative"
          >
            <div className="space-y-4">
              {/* Main Dashboard Image */}
              <motion.div
                animate={{ y: [-8, 0, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
                style={{
                  transform: 'perspective(1200px) rotateY(-2deg) rotateX(2deg)',
                }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
                  <Image
                    src="/herosection-comp.png"
                    alt="Digiway Dashboard"
                    width={600}
                    height={450}
                    className="w-full h-auto"
                    priority
                  />
                </div>
              </motion.div>

              {/* Info Cards Below Dashboard */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
              >
                {/* AI Fraud Detection Card */}
                <div className="bg-white rounded-xl p-2.5 md:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.06)] md:shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 md:w-4.5 md:h-4.5 text-[#10B981]" />
                    </div>
                    <div>
                      <h4 className="text-[10px] md:text-[11px] font-bold text-[#111827] mb-0.5 leading-tight">
                        AI Powered Fraud Detection
                      </h4>
                      <p className="text-[9px] md:text-[10px] text-[#6B7280] leading-relaxed">
                        Advanced protection for every transaction.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trusted Businesses Card */}
                <div className="bg-white rounded-xl p-2.5 md:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.06)] md:shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5 flex-shrink-0">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] border-2 border-white" />
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] border-2 border-white" />
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] border-2 border-white" />
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#10B981] flex items-center justify-center text-white text-[8px] md:text-[9px] font-bold border-2 border-white">
                        12K+
                      </div>
                    </div>
                    <div>
                      <h4 className="text-[10px] md:text-[11px] font-bold text-[#111827] mb-0.5 leading-tight">
                        Trusted by 12,000+
                      </h4>
                      <p className="text-[9px] md:text-[10px] text-[#6B7280]">
                        Businesses
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}