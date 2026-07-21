"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Twitter, Linkedin, Github, Youtube } from "lucide-react";

const footerSections = [
  {
    title: "Products",
    links: [
      { label: "Bulk Payouts", href: "/payments/bulk-payouts" },
      { label: "Vendor Payments", href: "/payments/vendor-payments" },
      { label: "Bill Payments", href: "/payments/bill-payments" },
      { label: "Salary Disbursements", href: "/payments/salary-disbursements" },
      { label: "Tax Payments", href: "/payments/tax-payments" },
      { label: "Invoicing", href: "/payments/invoicing" },
      { label: "Rental Payments", href: "/payments/rental-payments" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/company/about" },
      { label: "Press", href: "/company/press" },
      { label: "Contact", href: "/company/contact" },
      { label: "Blog", href: "/resources/blog" },
      { label: "Help Center", href: "/resources/help-center" },
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "Channel Partners", href: "/partnerships/channel-partners" },
      { label: "Integration Partners", href: "/partnerships/integration-partners" },
      { label: "Affiliates", href: "/partnerships/affiliates" },
      { label: "Referral Program", href: "/partnerships/referral-program" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "API Documentation", href: "/developers/api-docs" },
      { label: "Sandbox", href: "/developers/sandbox" },
      { label: "SDKs & Libraries", href: "/developers/sdks" },
      { label: "System Status", href: "/developers/status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, label: "Twitter" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Github, label: "GitHub" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Clean Gradient Background - Blue to Green */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B2A78] via-[#0f3d8a] to-[#10B981]" />
      
      {/* Subtle overlay patterns for depth */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10B981]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0B2A78]/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-8 md:pt-10 pb-3 md:pb-4">
        {/* Top Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-6 pb-6 md:pb-7 border-b border-white/10">
          {/* Brand - Full width on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2 sm:col-span-3 lg:col-span-1"
          >
            <div className="mb-3 md:mb-4 inline-block relative rounded-xl p-2.5 bg-gradient-to-br from-white via-white to-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.15)] overflow-hidden">
              {/* Glossy sheen highlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/70 rounded-full blur-xl pointer-events-none" />
              <Image
                src="/main-logo.png"
                alt="Digiway"
                width={120}
                height={120}
                className="relative z-10 rounded-lg"
              />
            </div>
            <p className="text-[10px] md:text-[11px] leading-[1.7] text-white/80 max-w-[200px]">
              India's complete financial platform for businesses. Accept payments, make payouts, and grow.
            </p>

            {/* Social Icons */}
            <div className="flex gap-1.5 mt-2.5 md:mt-3">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  className="w-6 h-6 rounded-lg bg-white/[0.15] hover:bg-white/[0.25] flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-3 h-3 text-white/90" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Link Sections */}
          {footerSections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="col-span-1"
            >
              <h4 className="text-[9px] md:text-[10px] font-semibold text-white mb-2 md:mb-2.5 uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-1 md:space-y-1.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[10px] md:text-[11px] text-white/70 hover:text-white transition-colors block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-3 md:pt-4 gap-2">
          <p className="text-[9px] md:text-[10px] text-white/60 text-center sm:text-left">
            © 2026 Digiway Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-3 md:gap-3">
            <a href="#" className="text-[9px] md:text-[10px] text-white/60 hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="text-[9px] md:text-[10px] text-white/60 hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="text-[9px] md:text-[10px] text-white/60 hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Banner Below Footer */}
      <div className="relative bg-[#E8EFFF] border-t border-gray-200">
        <div className="max-w-[1280px] mx-auto px-2 sm:px-4 md:px-8 lg:px-10 py-2 md:py-3">
          <div className="flex flex-row items-center justify-between gap-1.5 sm:gap-3 overflow-x-auto scrollbar-hide">
            {/* Left: Contact Info - Horizontal on all screens */}
            <div className="flex flex-row items-center gap-1.5 sm:gap-3 md:gap-5 flex-shrink-0">
              <a
                href="mailto:support@digiway.co"
                className="flex items-center gap-1 text-[#1E3A8A] hover:text-[#4F46E5] transition-colors flex-shrink-0"
              >
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-[9px] sm:text-[10px] md:text-[12px] font-medium whitespace-nowrap">support@digiway.co</span>
              </a>
              <a
                href="tel:+918030223456"
                className="flex items-center gap-1 text-[#1E3A8A] hover:text-[#4F46E5] transition-colors flex-shrink-0"
              >
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="text-[9px] sm:text-[10px] md:text-[12px] font-medium whitespace-nowrap">+91 80 3022 3456</span>
              </a>
            </div>

            {/* Right: Certification Logos - Compact on mobile */}
            <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-shrink-0">
              <div className="flex items-center gap-0.5 sm:gap-1 px-1 sm:px-1.5 md:px-2.5 py-0.5 sm:py-1 bg-white rounded border border-gray-200 shadow-sm">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-[#1E3A8A] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[7px] sm:text-[8px] md:text-[10px] font-semibold text-[#1E3A8A] leading-tight whitespace-nowrap">PCI DSS</span>
              </div>
              <div className="flex items-center gap-0.5 sm:gap-1 px-1 sm:px-1.5 md:px-2.5 py-0.5 sm:py-1 bg-white rounded border border-gray-200 shadow-sm">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-[#1E3A8A] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[7px] sm:text-[8px] md:text-[10px] font-semibold text-[#1E3A8A] leading-tight whitespace-nowrap">ISO 27001</span>
              </div>
              <div className="flex items-center gap-0.5 sm:gap-1 px-1 sm:px-1.5 md:px-2.5 py-0.5 sm:py-1 bg-white rounded border border-gray-200 shadow-sm">
                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 text-[#1E3A8A] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[7px] sm:text-[8px] md:text-[10px] font-semibold text-[#1E3A8A] leading-tight whitespace-nowrap">RBI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}