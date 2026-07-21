"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const articles = [
  {
    category: "INSIGHTS",
    title: "How AI is Transforming Fintech in 2025",
    description: "From fraud detection to customer insights, explore how artificial intelligence is reshaping financial innovation globally.",
    date: "05 Jan, 2025",
    readTime: "5 min read",
    image: "/img-1.jpeg",
    gradient: "from-blue-600/90 to-cyan-500/90",
  },
  {
    category: "PAYMENTS",
    title: "The Rise of UPI 2.0: Smarter, Faster, Global",
    description: "Discover the new features of UPI 2.0 that are redefining how users transact across borders and ecosystems.",
    date: "03 Jan, 2025",
    readTime: "6 min read",
    image: "/img-2.jpeg",
    gradient: "from-gray-800/90 to-gray-600/90",
  },
  {
    category: "GLOBAL",
    title: "Cross-Border UPI: Breaking Financial Barriers for NRIs",
    description: "Understand how Digiway and NPCI's initiatives are making global UPI transfers secure, instant, and accessible.",
    date: "01 Feb, 2025",
    readTime: "4 min read",
    image: "/img-3.jpeg",
    gradient: "from-blue-700/90 to-blue-500/90",
  },
];

export default function NewsSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex items-start justify-between mb-5 md:mb-7 px-4 sm:px-6 md:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[20px] sm:text-[24px] md:text-[28px] font-bold text-[#1E3A8A] leading-tight mb-1 md:mb-1.5">
              Latest News & Insights
            </h2>
            <p className="text-[12px] md:text-[13px] text-[#6B7280] max-w-[400px] md:max-w-[480px]">
              Stay updated with expert perspectives and insights from the Digiway team.
            </p>
          </motion.div>

          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden sm:flex text-[12px] md:text-[13px] font-semibold text-[#4F46E5] hover:text-[#4338CA] items-center gap-1.5 transition-colors duration-300 group"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </div>

        {/* Articles Grid - Horizontal scroll on mobile */}
        <div className="md:px-6 lg:px-8 xl:px-10">
          {/* Mobile: Horizontal scroll */}
          <div className="flex md:hidden gap-4 overflow-x-auto scrollbar-hide px-4 pb-2 snap-x snap-mandatory">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer min-w-[280px] snap-start"
              >
                {/* Image Container */}
                <div className="relative h-[140px] rounded-xl overflow-hidden mb-3 bg-gray-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="text-[10px] font-bold text-[#6B7280] tracking-[1.2px] uppercase mb-1.5">
                    {article.category}
                  </div>
                  <h3 className="text-[14px] font-bold text-[#1E3A8A] leading-snug mb-2 group-hover:text-[#4F46E5] transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-[11px] leading-[1.6] text-[#6B7280] mb-2.5 line-clamp-2">
                    {article.description}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Tablet & Desktop: Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative h-[160px] rounded-xl overflow-hidden mb-3.5 bg-gray-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="text-[10px] font-bold text-[#6B7280] tracking-[1.2px] uppercase mb-1.5">
                    {article.category}
                  </div>
                  <h3 className="text-[15px] font-bold text-[#1E3A8A] leading-snug mb-2 group-hover:text-[#4F46E5] transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-[12px] leading-[1.6] text-[#6B7280] mb-3">
                    {article.description}
                  </p>
                  <div className="flex items-center gap-2.5 text-[11px] text-[#9CA3AF]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Mobile "View all" link */}
        <div className="flex sm:hidden justify-center mt-5 px-4">
          <a
            href="#"
            className="text-[13px] font-semibold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1.5 transition-colors duration-300"
          >
            View all articles
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
