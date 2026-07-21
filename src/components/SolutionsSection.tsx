"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Send,
  Building2,
  Wallet,
  Receipt,
  Code2,
  CreditCard,
  Link2,
  Smartphone,
  QrCode,
  Landmark,
  Repeat,
  ChevronRight,
} from "lucide-react";

const solutions = [
  { 
    icon: Send, 
    title: "Bulk Payouts", 
    description: "Transfer funds to employees, vendors and customers in bulk.",
    color: "#0B2A78",
    category: "Payout"
  },
  { 
    icon: Building2, 
    title: "Vendor Payments", 
    description: "Simplify supplier settlements with automated workflows.",
    color: "#10B981",
    category: "Payout"
  },
  { 
    icon: Wallet, 
    title: "Salary Disbursement", 
    description: "Instant salary transfers through IMPS, UPI and NEFT.",
    color: "#0B2A78",
    category: "Payout"
  },
  { 
    icon: Wallet, 
    title: "Wallet System", 
    description: "Digital wallet solution for seamless payments and balance management.",
    color: "#10B981",
    category: "Banking"
  },
  { 
    icon: Receipt, 
    title: "Bill Payments", 
    description: "Recharge, utility bills, FASTag, telecom and GST payments.",
    color: "#0B2A78",
    category: "Banking"
  },
  { 
    icon: Code2, 
    title: "API Banking", 
    description: "Developer-friendly Banking APIs for fintech integrations.",
    color: "#10B981",
    category: "Banking"
  },
];

// Payin (collection) services — appended after the payout cards so the
// existing row can be scrolled horizontally to reveal them.
const payinSolutions = [
  {
    icon: CreditCard,
    title: "Payment Gateway",
    description: "Accept cards, UPI, net banking and wallets on checkout.",
    color: "#0B2A78",
    category: "Payin",
  },
  {
    icon: Link2,
    title: "Payment Links",
    description: "Share a link and get paid instantly, no code required.",
    color: "#10B981",
    category: "Payin",
  },
  {
    icon: Smartphone,
    title: "UPI Collections",
    description: "Real-time UPI collect requests settled instantly.",
    color: "#0B2A78",
    category: "Payin",
  },
  {
    icon: QrCode,
    title: "QR Payments",
    description: "In-store and online QR collections, no hardware needed.",
    color: "#10B981",
    category: "Payin",
  },
  {
    icon: Landmark,
    title: "Virtual Accounts",
    description: "Dedicated accounts for every customer, auto-reconciled.",
    color: "#0B2A78",
    category: "Payin",
  },
  {
    icon: Repeat,
    title: "Recurring Payments",
    description: "Automate subscriptions and EMIs with smart mandates.",
    color: "#10B981",
    category: "Payin",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: "easeOut" },
  }),
};

// Each "page" is a full 2-row x 3-column grid of 6 cards. The two pages
// (Payout, Payin) sit side by side and are swiped/scrolled between as
// whole slides, so the card grid itself never changes shape.
const pages = [
  { label: "Payout Services", cards: solutions },
  { label: "Payin Services", cards: payinSolutions },
];

export default function SolutionsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);

  const scrollToPage = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
    setActivePage(index);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const index = Math.round(el.scrollLeft / el.clientWidth);
      setActivePage(index);
    };
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="py-6 md:py-7 lg:py-8 bg-[#F8FAFB] relative overflow-hidden">
      {/* Background Elements */}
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

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 lg:px-10 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <p className="text-sm md:text-base font-semibold text-gray-500 mb-2 uppercase tracking-wide">
            Solutions We Provide
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
            <span className="text-[#0B2A78]">Everything Your Business Needs</span>{" "}
            <span className="text-[#10B981]">In One Place</span>
          </h2>
        </motion.div>

        {/* Two Column Layout - Image Left, Cards Right */}
        <div className="grid lg:grid-cols-[320px_1fr] xl:grid-cols-[380px_1fr] gap-6 lg:gap-8 items-center">
          {/* Left: Lady Image - Hidden on mobile, visible on lg+ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Decorative Background Circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[320px] h-[320px] xl:w-[360px] xl:h-[360px] bg-gradient-to-br from-[#0B2A78]/5 via-[#10B981]/5 to-transparent rounded-full blur-2xl"></div>
            </div>

            {/* Image Container */}
            <div className="relative z-10">
              <img
                src="/lady-pic.png"
                alt="Business Solutions"
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>

            {/* Decorative Dots */}
            <div className="absolute top-8 right-8 w-1.5 h-1.5 bg-[#10B981]/30 rounded-full animate-pulse"></div>
            <div className="absolute bottom-16 left-8 w-1.5 h-1.5 bg-[#0B2A78]/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </motion.div>

          {/* Right: Feature Cards - 2 rows x 3 columns, swipe/scroll between Payout and Payin pages */}
          <div className="relative">
            {/* Page Switch Arrow */}
            <button
              type="button"
              onClick={() => scrollToPage(activePage === 0 ? 1 : 0)}
              aria-label={activePage === 0 ? "Scroll to Payin services" : "Scroll back to Payout services"}
              className="hidden sm:flex absolute -top-11 right-0 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-blue-100/70 shadow-[0_4px_14px_rgba(11,42,120,0.1)] text-[11px] font-bold text-[#0B2A78] hover:text-[#10B981] hover:border-[#10B981]/40 transition-all duration-300 z-20"
            >
              <span>{pages[activePage === 0 ? 1 : 0].label}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${activePage === 0 ? "" : "rotate-180"}`} />
            </button>

            <div
              ref={scrollRef}
              className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory"
            >
              {pages.map((page, pageIndex) => (
                <div
                  key={page.label}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4 w-full flex-shrink-0 snap-start"
                >
                  {page.cards.map((solution, i) => (
                    <motion.div
                      key={solution.title}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      whileHover={{ 
                        y: -8,
                        transition: { duration: 0.3 }
                      }}
                      className="group relative"
                    >
                      <div className="h-full bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-blue-100/50 shadow-[0_4px_20px_rgba(11,42,120,0.08)] hover:shadow-[0_12px_40px_rgba(11,42,120,0.15)] hover:border-blue-200/80 transition-all duration-300 cursor-pointer relative overflow-hidden">
                        {/* Gradient Overlay on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-blue-50/0 to-green-50/0 group-hover:from-blue-50/30 group-hover:via-transparent group-hover:to-green-50/20 transition-all duration-500 rounded-2xl" />
                        
                        <div className="relative z-10">
                          {/* Icon Container with Gradient */}
                          <div className="mb-3">
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform duration-300"
                              style={{ 
                                background: solution.color === "#0B2A78" 
                                  ? "linear-gradient(135deg, rgba(11, 42, 120, 0.1) 0%, rgba(11, 42, 120, 0.15) 100%)"
                                  : "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.15) 100%)"
                              }}
                            >
                              {/* Icon Glow Effect */}
                              <div 
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                                style={{ 
                                  backgroundColor: solution.color === "#0B2A78" ? "rgba(11, 42, 120, 0.2)" : "rgba(16, 185, 129, 0.2)"
                                }}
                              />
                              <solution.icon 
                                className="w-6 h-6 relative z-10" 
                                style={{ color: solution.color }}
                                strokeWidth={2.5}
                              />
                            </div>
                          </div>

                          {/* Card Content */}
                          <h3 className="text-sm md:text-[15px] font-bold text-[#0B2A78] mb-2 leading-tight group-hover:text-[#10B981] transition-colors duration-300">
                            {solution.title}
                          </h3>

                          <p className="text-[11px] md:text-xs leading-relaxed text-gray-600 mb-3 min-h-[2.5rem]">
                            {solution.description}
                          </p>

                          {/* Hover Arrow with Background */}
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#10B981] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                            <span>Learn More</span>
                            <svg 
                              className="w-3.5 h-3.5" 
                              fill="none" 
                              viewBox="0 0 24 24" 
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </div>

                        {/* Corner Accent */}
                        <div 
                          className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: `radial-gradient(circle at top right, ${solution.color}15 0%, transparent 70%)`
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>

            {/* Page Dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {pages.map((page, index) => (
                <button
                  key={page.label}
                  type="button"
                  onClick={() => scrollToPage(index)}
                  aria-label={`Show ${page.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activePage === index ? "w-6 bg-[#10B981]" : "w-1.5 bg-blue-200 hover:bg-blue-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}