"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface HeroStat {
  icon?: any;
  label: string;
}

interface PageHeroProps {
  title: string;
  titleHighlight?: string;
  description: string;
  backgroundVariant?: "blue" | "emerald" | "gradient" | "light" | "dark";
  layout?: "left" | "centered";
  ctaButtons?: {
    primary?: { text: string; href: string };
    secondary?: { text: string; href: string };
  };
  badge?: {
    text: string;
    variant?: "success" | "info" | "warning";
  };
  stats?: HeroStat[];
}

const bgVariants = {
  blue: "bg-gradient-to-br from-[#0B2A78] via-[#1e3a8a] to-[#1e40af]",
  emerald: "bg-gradient-to-br from-[#065f46] via-[#047857] to-[#059669]",
  gradient: "bg-gradient-to-br from-[#0B2A78] via-[#1e3a8a] to-[#10B981]",
  light: "bg-[#F8FAFB]",
  dark: "bg-[#0a0a0a]",
};

const textColors = {
  blue: "text-white",
  emerald: "text-white",
  gradient: "text-white",
  light: "text-[#0B2A78]",
  dark: "text-white",
};

const descColors = {
  blue: "text-white/80",
  emerald: "text-white/80",
  gradient: "text-white/80",
  light: "text-[#6B7280]",
  dark: "text-white/60",
};

const badgeVariants = {
  success: "bg-[#10B981]/15 border-[#10B981]/30 text-[#10B981]",
  info: "bg-blue-500/15 border-blue-500/30 text-blue-400",
  warning: "bg-amber-500/15 border-amber-500/30 text-amber-400",
};

const badgeLightVariants = {
  success: "bg-[#10B981]/10 border-[#10B981]/20 text-[#059669]",
  info: "bg-blue-500/10 border-blue-500/20 text-[#2563EB]",
  warning: "bg-amber-500/10 border-amber-500/20 text-[#D97706]",
};

export default function PageHero({
  title,
  titleHighlight,
  description,
  backgroundVariant = "blue",
  layout = "left",
  ctaButtons,
  badge,
  stats,
}: PageHeroProps) {
  const isLight = backgroundVariant === "light";
  const isCentered = layout === "centered";

  return (
    <section className={`relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden ${bgVariants[backgroundVariant]}`}>
      {/* World map dot pattern background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src="/worldmap-dotstyle.png"
          alt=""
          fill
          className={`object-cover object-center ${isLight ? "opacity-[0.06]" : "opacity-[0.08]"}`}
          aria-hidden="true"
        />
      </div>

      {/* Gradient overlays for blending */}
      <div className={`absolute inset-0 ${isLight ? "bg-gradient-to-r from-[#F8FAFB] via-[#F8FAFB]/90 to-transparent" : "bg-gradient-to-r from-[#0B2A78]/80 via-[#0B2A78]/40 to-transparent"}`} />

      {/* Decorative glows */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-[10%] w-[300px] h-[300px] bg-[#10B981]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-[5%] w-[250px] h-[250px] bg-blue-400/10 rounded-full blur-[80px]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-[15%] right-[12%] w-16 h-16 rounded-2xl border ${isLight ? "border-[#0B2A78]/10 bg-[#0B2A78]/5" : "border-white/10 bg-white/5"} backdrop-blur-sm`}
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className={`absolute top-[40%] right-[8%] w-10 h-10 rounded-xl border ${isLight ? "border-[#10B981]/15 bg-[#10B981]/5" : "border-emerald-400/15 bg-emerald-400/5"} backdrop-blur-sm`}
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className={`absolute bottom-[20%] right-[18%] w-12 h-12 rounded-full border ${isLight ? "border-[#0B2A78]/10 bg-[#0B2A78]/5" : "border-white/10 bg-white/5"} backdrop-blur-sm`}
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className={isCentered ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
          {/* Badge */}
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border mb-6 backdrop-blur-sm ${
                isLight ? badgeLightVariants[badge.variant || "success"] : badgeVariants[badge.variant || "success"]
              }`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${isLight ? "bg-[#10B981]" : "bg-current"} animate-pulse`} />
              <span className="text-[11px] font-semibold tracking-wide">{badge.text}</span>
            </motion.div>
          )}

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-[32px] sm:text-[38px] md:text-[48px] lg:text-[54px] font-[800] leading-[1.08] tracking-[-0.02em] mb-6 ${textColors[backgroundVariant]}`}
          >
            {title}
            {titleHighlight && (
              <>
                {" "}
                <span className="text-[#10B981]">{titleHighlight}</span>
              </>
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-[15px] md:text-[17px] leading-relaxed mb-8 ${descColors[backgroundVariant]} ${
              isCentered ? "max-w-[600px] mx-auto" : "max-w-[560px]"
            }`}
          >
            {description}
          </motion.p>

          {/* Stats row */}
          {stats && stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className={`flex flex-wrap gap-6 sm:gap-10 mb-8 ${isCentered ? "justify-center" : ""}`}
            >
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="flex flex-col items-center gap-2">
                    {Icon && (
                      <span className="w-10 h-10 rounded-xl bg-[#10B981]/15 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#10B981]" strokeWidth={2.2} />
                      </span>
                    )}
                    <span className={`text-[12px] font-semibold ${isLight ? "text-[#0B2A78]" : "text-white/80"}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* CTA Buttons */}
          {ctaButtons && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`flex flex-wrap gap-3 ${isCentered ? "justify-center" : ""}`}
            >
              {ctaButtons.primary && (
                <a
                  href={ctaButtons.primary.href}
                  className={`group inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                    isLight
                      ? "bg-[#0B2A78] text-white hover:bg-[#1e40af]"
                      : backgroundVariant === "dark"
                      ? "bg-[#10B981] text-white hover:bg-[#059669] shadow-[0_8px_30px_rgba(16,185,129,0.4)]"
                      : "bg-white text-[#0B2A78] hover:bg-gray-50"
                  }`}
                >
                  {ctaButtons.primary.text}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}
              {ctaButtons.secondary && (
                <a
                  href={ctaButtons.secondary.href}
                  className={`inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-semibold rounded-full border-2 transition-all duration-300 hover:-translate-y-0.5 ${
                    isLight
                      ? "border-[#0B2A78]/20 text-[#0B2A78] hover:border-[#0B2A78]/40 hover:bg-[#0B2A78]/5"
                      : "border-white/30 text-white hover:border-white/50 hover:bg-white/10"
                  }`}
                >
                  {ctaButtons.secondary.text}
                </a>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}