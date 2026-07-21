"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AppDownloadSection() {
  return (
    <section className="py-14 lg:py-18 bg-white relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-[#2563EB]/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[260px] h-[260px] bg-[#00C2FF]/[0.03] rounded-full blur-3xl" />

      <div className="relative max-w-[1440px] mx-auto px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left - Phone Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <Image
                src="/phone-1.png"
                alt="Digiway Mobile App"
                width={270}
                height={540}
                className="relative z-10 drop-shadow-[0_18px_50px_rgba(37,99,235,0.2)]"
                priority
              />
              {/* Decorative glow behind phone */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/20 to-[#00C2FF]/20 rounded-full blur-3xl scale-75 z-0" />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#22C55E]/[0.08] border border-[#22C55E]/[0.15] rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[11.5px] font-semibold text-[#22C55E]">
                Available on iOS & Android
              </span>
            </div>

            <div>
              <h2 className="text-[30px] lg:text-[36px] font-extrabold text-[#1a1a2e] tracking-[-0.02em] leading-[1.15]">
                Your Payments,{" "}
                <span className="gradient-text">In Your Pocket</span>
              </h2>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#5a5a7a] max-w-[400px]">
                Download the Digiway app and manage your payments, track settlements, and monitor transactions from anywhere. Available for both iOS and Android devices.
              </p>
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { label: "Instant Payments", value: "UPI & Cards" },
                { label: "Real-time Alerts", value: "Push Notifications" },
                { label: "Biometric Login", value: "Face ID & Fingerprint" },
                { label: "Offline QR", value: "No Internet Needed" },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="p-2.5 bg-[#f8faff] rounded-lg border border-[#e8ecf4]"
                >
                  <div className="text-[11px] text-[#8a8aaa] mb-0.5">{feature.label}</div>
                  <div className="text-[12px] font-semibold text-[#1a1a2e]">{feature.value}</div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              {/* Google Play Button */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 px-5 py-3.5 bg-gradient-to-br from-[#1a1a2e] to-[#2a2a3e] rounded-2xl hover:shadow-[0_8px_30px_rgba(26,26,46,0.3)] transition-all duration-300 border border-white/5 relative overflow-hidden"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="relative z-10 flex-shrink-0">
                  <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z" fill="#4CAF50"/>
                  <path d="M16.81 15.12L6.05 21.34L13.69 12L16.81 15.12Z" fill="#F44336"/>
                  <path d="M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.5 12.92 20.16 13.19L17.89 14.5L14.5 12L17.89 9.5L20.16 10.81Z" fill="#FFC107"/>
                  <path d="M6.05 2.66L16.81 8.88L13.69 12L6.05 2.66Z" fill="#2196F3"/>
                </svg>
                <div className="text-left relative z-10">
                  <div className="text-[9px] text-white/70 leading-tight font-medium tracking-wide uppercase">Get it on</div>
                  <div className="text-[15px] font-bold text-white leading-tight tracking-tight">Google Play</div>
                </div>
              </motion.a>

              {/* App Store Button */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3 px-5 py-3.5 bg-gradient-to-br from-[#1a1a2e] to-[#2a2a3e] rounded-2xl hover:shadow-[0_8px_30px_rgba(26,26,46,0.3)] transition-all duration-300 border border-white/5 relative overflow-hidden"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="relative z-10 flex-shrink-0">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.97 2.93 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                </svg>
                <div className="text-left relative z-10">
                  <div className="text-[9px] text-white/70 leading-tight font-medium tracking-wide uppercase">Download on the</div>
                  <div className="text-[15px] font-bold text-white leading-tight tracking-tight">App Store</div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}