"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Brain, Headphones, Mic } from "lucide-react";

const features = [
  { icon: Shield, title: "Bank Grade Security", description: "256-bit encryption, PCI DSS Level 1 compliant, and multi-layer security to protect every transaction.", color: "#2563EB", bg: "#2563EB" },
  { icon: Zap, title: "Instant Settlement", description: "Get funds settled in your account within seconds with T+0 settlement. No more waiting for days.", color: "#f59e0b", bg: "#f59e0b" },
  { icon: Brain, title: "AI Fraud Detection", description: "Advanced AI-powered fraud detection system that monitors every transaction in real-time to prevent fraud.", color: "#8b5cf6", bg: "#8b5cf6" },
  { icon: Headphones, title: "24×7 Support", description: "Round-the-clock dedicated support team with average response time under 30 seconds for critical issues.", color: "#22C55E", bg: "#22C55E" },
  { icon: Mic, title: "Voice Payments", description: "Enable payments through voice commands. Built for accessibility and the next-gen payment experience.", color: "#00C2FF", bg: "#00C2FF" },
];

export default function WhyDigiwaySection() {
  return (
    <section className="py-14 lg:py-16 bg-[#f8faff] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#2563EB]/[0.03] rounded-full blur-3xl" />
      <div className="max-w-[1440px] mx-auto px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-[28px] lg:text-[32px] font-extrabold text-[#1a1a2e] tracking-[-0.02em]">
            Powering Growth.{" "}
            <span className="gradient-text">Building Trust.</span>
          </h2>
          <p className="mt-2.5 text-[14px] text-[#5a5a7a] max-w-[480px] mx-auto">
            Enterprise-grade infrastructure with consumer-grade simplicity — that's the Digiway difference.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-white rounded-xl p-5 card-shadow hover:card-shadow-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"
                style={{ background: feature.bg }}
              />
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${feature.bg}15` }}
              >
                <feature.icon className="w-4.5 h-4.5" style={{ color: feature.color }} />
              </div>
              <h3 className="text-[13.5px] font-bold text-[#1a1a2e] mb-1.5">{feature.title}</h3>
              <p className="text-[12px] leading-[1.7] text-[#6a6a8a]">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}