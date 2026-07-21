"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import CTABanner from "@/components/page-sections/CTABanner";
import { ArrowRight, Clock, Tag } from "lucide-react";

const blogPosts = [
  { title: "How UPI is Reshaping B2B Payments in India", category: "Industry Insights", date: "Dec 10, 2025", readTime: "8 min", excerpt: "Explore how UPI's instant payment capabilities are transforming how businesses pay vendors, collect from customers, and manage cash flow." },
  { title: "5 Ways to Reduce Payment Failures and Improve Success Rates", category: "Technical Guide", date: "Dec 3, 2025", readTime: "6 min", excerpt: "Practical strategies to identify and fix common causes of payment failures, from bank downtime to incorrect beneficiary details." },
  { title: "GST Compliance for Digital Businesses: A Complete Guide", category: "Compliance", date: "Nov 25, 2025", readTime: "12 min", excerpt: "Everything you need to know about GST compliance for online businesses, including e-invoicing, return filing, and tax payment deadlines." },
  { title: "Building a Scalable Payment Infrastructure: Lessons from Scaling to 50K Customers", category: "Engineering", date: "Nov 18, 2025", readTime: "10 min", excerpt: "Our engineering team shares key architectural decisions and trade-offs made while scaling Digiway's payment platform." },
  { title: "Vendor Payment Automation: ROI Calculator and Framework", category: "Business Guide", date: "Nov 10, 2025", readTime: "7 min", excerpt: "Calculate the ROI of automating your vendor payments and learn our framework for measuring efficiency gains." },
  { title: "The Future of Embedded Finance in India", category: "Industry Insights", date: "Nov 3, 2025", readTime: "9 min", excerpt: "How embedded financial services are creating new revenue streams for SaaS platforms, marketplaces, and ERP systems." },
];

export default function BlogPage() {
  return (
    <main>
      <Header />
      <PageHero title="Digiway Blog" description="Insights, guides, and updates on digital payments, fintech trends, and building better businesses from our team." backgroundVariant="blue" badge={{ text: "Resources", variant: "info" }} />
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="space-y-6">
            {blogPosts.map((post, index) => (
              <a key={index} href="#" className="block p-6 bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.1),0_8px_40px_rgba(37,99,235,0.12)] transition-all duration-300 group">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#f0fdf4] text-[#10B981]">
                    <Tag className="w-3 h-3" /> {post.category}
                  </span>
                  <span className="text-[12px] text-[#6B7280]">{post.date}</span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#6B7280]">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="text-[18px] md:text-[20px] font-bold text-[#111827] mb-2 group-hover:text-[#10B981] transition-colors">{post.title}</h3>
                <p className="text-[14px] text-[#6B7280] leading-relaxed mb-3">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#10B981]">
                  Read more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CTABanner heading="Stay Updated" description="Subscribe to our newsletter for the latest insights on payments and fintech." primaryButton={{ text: "Subscribe", href: "#" }} backgroundVariant="gradient" />
      <Footer />
    </main>
  );
}
