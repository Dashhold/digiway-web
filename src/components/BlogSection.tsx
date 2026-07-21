"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";

const blogs = [
  {
    category: "Payments",
    title: "The Future of UPI: How India is Leading the Global Payments Revolution",
    description: "Explore how UPI has transformed India's digital payment landscape and what the future holds.",
    date: "Jan 15, 2026",
    readTime: "5 min read",
    gradient: "from-[#2563EB] to-[#00C2FF]",
  },
  {
    category: "Security",
    title: "AI-Powered Fraud Detection: Protecting Businesses in Real-Time",
    description: "Learn how machine learning algorithms are detecting and preventing fraudulent transactions.",
    date: "Jan 10, 2026",
    readTime: "7 min read",
    gradient: "from-[#8b5cf6] to-[#a855f7]",
  },
  {
    category: "Business",
    title: "Instant Settlement: Why T+0 is the New Standard for Indian Fintech",
    description: "Discover how instant settlement is reshaping cash flow management for businesses across India.",
    date: "Jan 5, 2026",
    readTime: "4 min read",
    gradient: "from-[#22C55E] to-[#00C2FF]",
  },
];

export default function BlogSection() {
  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-[28px] lg:text-[32px] font-extrabold text-[#1a1a2e] tracking-[-0.02em]">
            Latest News & <span className="gradient-text-blue">Insights</span>
          </h2>
          <p className="mt-2.5 text-[14px] text-[#5a5a7a] max-w-[420px] mx-auto">
            Stay ahead with the latest trends, updates, and insights from the world of fintech.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {blogs.map((blog, i) => (
            <motion.article
              key={blog.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden card-shadow hover:card-shadow-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              <div className={`h-28 bg-gradient-to-br ${blog.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
                <div className="absolute top-5 right-5 w-14 h-14 rounded-full bg-white/10" />
                <div className="absolute bottom-2.5 left-5 w-9 h-9 rounded-lg bg-white/10 rotate-12" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold rounded-lg">
                    {blog.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-[13.5px] font-bold text-[#1a1a2e] mb-1.5 leading-[1.4] group-hover:text-[#2563EB] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-[12px] leading-[1.6] text-[#6a6a8a] mb-2.5">
                  {blog.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10.5px] text-[#8a8aaa]">
                    <span>{blog.date}</span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      {blog.readTime}
                    </span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-[#2563EB] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}