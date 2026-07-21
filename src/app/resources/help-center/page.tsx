"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FAQAccordion from "@/components/page-sections/FAQAccordion";
import CTABanner from "@/components/page-sections/CTABanner";
import { Search, BookOpen, CreditCard, Settings, Shield, Users } from "lucide-react";

const categories = [
  { icon: CreditCard, title: "Payments", articles: 45, description: "Payment collection, payouts, refunds, and settlement queries" },
  { icon: Settings, title: "Integration", articles: 32, description: "API setup, webhooks, SDKs, and technical configuration" },
  { icon: Shield, title: "Security & Compliance", articles: 18, description: "KYC, PCI DSS, data security, and regulatory compliance" },
  { icon: Users, title: "Account Management", articles: 28, description: "Account setup, team access, roles, and permissions" },
  { icon: BookOpen, title: "Billing & Pricing", articles: 15, description: "Plans, pricing, invoices, and subscription management" },
];

export default function HelpCenterPage() {
  return (
    <main>
      <Header />
      <PageHero title="How Can We Help?" description="Find answers to your questions, step-by-step guides, and troubleshooting tips. Our help center is available 24/7." backgroundVariant="blue" badge={{ text: "Resources", variant: "info" }} />
      <section className="py-12 md:py-16 bg-[#f9fafb]">
        <div className="max-w-[700px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
            <input type="text" placeholder="Search for help articles..." className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none text-[15px] shadow-sm" />
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16 bg-[#f9fafb]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <h2 className="text-[24px] font-[800] text-[#0B2A78] tracking-tight mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, index) => (
              <a key={index} href="#" className="p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
                <cat.icon className="w-8 h-8 text-[#10B981] mb-3" />
                <h3 className="text-[16px] font-bold text-[#111827] mb-1 group-hover:text-[#10B981] transition-colors">{cat.title}</h3>
                <p className="text-[13px] text-[#6B7280] mb-2">{cat.description}</p>
                <span className="text-[12px] font-semibold text-[#2563EB]">{cat.articles} articles</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <FAQAccordion items={[
        { question: "How do I set up my Digiway account?", answer: "Sign up at digiway.com, complete your business KYC verification, and configure your bank account. Most accounts are approved within 24 hours." },
        { question: "What payment methods does Digiway support?", answer: "We support UPI, NEFT, RTGS, IMPS, credit/debit cards, net banking, and popular wallets. Available methods depend on your plan and integration type." },
        { question: "How long do settlements take?", answer: "UPI settlements are same-day. NEFT/IMPS settlements are T+1. Enterprise customers can negotiate faster settlement cycles based on transaction volume." },
        { question: "How do I issue a refund?", answer: "Navigate to the transaction in your dashboard, click Refund, enter the amount (full or partial), and confirm. Refunds are processed within 3-5 business days." },
        { question: "Is there an API rate limit?", answer: "Standard accounts have a rate limit of 100 requests per minute. Enterprise accounts can request higher limits based on their integration needs." },
      ]} backgroundVariant="white" />
      <CTABanner heading="Still Need Help?" description="Our support team is available 24/7 to assist you with any questions or issues." primaryButton={{ text: "Contact Support", href: "/company/contact" }} secondaryButton={{ text: "Join Community", href: "#" }} backgroundVariant="gradient" />
      <Footer />
    </main>
  );
}
