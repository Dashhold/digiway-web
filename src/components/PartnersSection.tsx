"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const partners = [
  { name: "Airpay", src: "/our-partners/airpay.png" },
  { name: "Enkash", src: "/our-partners/enkash-blue-logo.png" },
  { name: "HDFC Bank", src: "/our-partners/hdfc.png" },
  { name: "Jana Small Finance Bank", src: "/our-partners/jana-small-finance-bank.jpg" },
  { name: "Jio Payments", src: "/our-partners/JioPaymentIcons.png" },
  // MobiKwik's logo also renders small in-file, so size it up to match.
  { name: "MobiKwik", src: "/our-partners/mobikwik.png", large: true },
  { name: "PayG", src: "/our-partners/PayG-Dark.png" },
  { name: "Paywiz", src: "/our-partners/paywiz.png" },
  // PhonePe and SabPaisa render smaller within their source files, so we
  // bump their display size to visually match the rest of the row.
  { name: "PhonePe", src: "/our-partners/PhonePe-Logo.png", large: true },
  { name: "SabPaisa", src: "/our-partners/sab-paisa.png", large: true },
  { name: "South Indian Bank", src: "/our-partners/south.png" },
];

// Split into two rows so they can scroll in opposite directions —
// reads as more dynamic than a single strip and fills the section nicely.
const rowOne = partners.filter((_, i) => i % 2 === 0);
const rowTwo = partners.filter((_, i) => i % 2 === 1);

function LogoCard({ partner }: { partner: { name: string; src: string; large?: boolean } }) {
  return (
    <div className="flex-shrink-0 flex items-center justify-center w-[150px] sm:w-[170px] h-[76px] sm:h-[84px] mx-2.5 sm:mx-3 bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(11,42,120,0.06)] hover:shadow-[0_10px_30px_rgba(11,42,120,0.12)] hover:border-[#10B981]/30 hover:-translate-y-0.5 transition-all duration-300 px-5">
      <Image
        src={partner.src}
        alt={partner.name}
        width={partner.large ? 160 : 120}
        height={partner.large ? 64 : 48}
        className={`w-auto object-contain transition-transform duration-300 hover:scale-105 ${
          partner.large ? "max-h-12 sm:max-h-14" : "max-h-8 sm:max-h-9"
        }`}
      />
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  delayOffset = 0,
}: {
  items: { name: string; src: string; large?: boolean }[];
  reverse?: boolean;
  /** Negative seconds offset so this row starts partway through its loop,
   *  instead of every row beginning flush at the left edge together. */
  delayOffset?: number;
}) {
  return (
    <div className="flex w-max">
      <div
        className={`flex ${reverse ? "animate-marquee-reverse" : "animate-marquee-seamless"} hover:[animation-play-state:paused]`}
        style={delayOffset ? { animationDelay: `${delayOffset}s` } : undefined}
      >
        {[...items, ...items].map((partner, index) => (
          <LogoCard key={`${partner.name}-${index}`} partner={partner} />
        ))}
      </div>
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section className="py-14 md:py-16 bg-[#F8FAFB] relative overflow-hidden">
      {/* Background accents to match the site's visual language */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#10B981]/[0.05] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#60A5FA]/[0.06] rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <p className="text-[12px] md:text-[13px] font-bold text-[#10B981] uppercase tracking-wider mb-2.5">
            Our Partners
          </p>
          <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-[800] text-[#0B2A78] tracking-tight leading-tight">
            Backed by India's Leading Banks & Fintechs
          </h2>
          <p className="mt-3 text-[13px] md:text-[15px] text-gray-500 max-w-[520px] mx-auto leading-relaxed">
            We work alongside trusted banking and payment partners to keep every transaction fast, secure, and reliable.
          </p>
        </motion.div>
      </div>

      {/* Full-bleed scrolling logo rows */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative space-y-4"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F8FAFB] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F8FAFB] to-transparent z-10 pointer-events-none" />

        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse delayOffset={-15} />
      </motion.div>
    </section>
  );
}
