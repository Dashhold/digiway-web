"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import CTABanner from "@/components/page-sections/CTABanner";
import { Download, ExternalLink } from "lucide-react";

const pressReleases = [
  { date: "Dec 15, 2025", title: "Digiway Raises $50M Series C to Expand Payment Infrastructure Across India", category: "Funding" },
  { date: "Nov 8, 2025", title: "Digiway Crosses 50,000 Business Customers Milestone", category: "Milestone" },
  { date: "Oct 20, 2025", title: "Digiway Launches AI-Powered Fraud Detection for Real-Time Payment Monitoring", category: "Product" },
  { date: "Sep 5, 2025", title: "Digiway Partners with NPCI to Enhance UPI Payment Success Rates", category: "Partnership" },
  { date: "Aug 12, 2025", title: "Digiway Named in Gartner's Cool Vendors in Fintech 2025 Report", category: "Recognition" },
  { date: "Jul 3, 2025", title: "Digiway Processes ₹15,000 Crore in Annual Transaction Volume", category: "Milestone" },
];

const mediaCoverage = [
  { source: "Economic Times", title: "How Digiway is Simplifying B2B Payments for Indian SMEs", date: "Dec 2025" },
  { source: "TechCrunch", title: "Digiway's API-First Approach Disrupts Indian Payment Landscape", date: "Nov 2025" },
  { source: "YourStory", title: "From Startup to Fintech Leader: The Digiway Story", date: "Oct 2025" },
  { source: "Inc42", title: "Top 10 Fintech Startups to Watch in 2026", date: "Sep 2025" },
];

export default function PressPage() {
  return (
    <main>
      <Header />
      <PageHero
        title="Press & Media"
        description="Download brand assets, read press releases, and find media coverage about Digiway. For press inquiries, reach out to our communications team."
        backgroundVariant="blue"
        badge={{ text: "Press Room", variant: "info" }}
        ctaButtons={{ primary: { text: "Download Press Kit", href: "#" }, secondary: { text: "Media Contact", href: "/company/contact" } }}
      />
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)]">
              <div className="w-12 h-12 rounded-xl bg-[#f0fdf4] flex items-center justify-center mb-4">
                <Download className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="text-[18px] font-bold text-[#111827] mb-2">Brand Kit</h3>
              <p className="text-[14px] text-[#6B7280] mb-4">Download our logo, brand guidelines, and visual assets for media use.</p>
              <a href="#" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#10B981] hover:text-[#059669] transition-colors">
                Download Assets <Download className="w-4 h-4" />
              </a>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)]">
              <div className="w-12 h-12 rounded-xl bg-[#f0f9ff] flex items-center justify-center mb-4">
                <ExternalLink className="w-6 h-6 text-[#2563EB]" />
              </div>
              <h3 className="text-[18px] font-bold text-[#111827] mb-2">Media Contact</h3>
              <p className="text-[14px] text-[#6B7280] mb-4">For press inquiries, interview requests, and media partnerships.</p>
              <a href="mailto:press@digiway.com" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#2563EB] hover:text-[#1d4ed8] transition-colors">
                press@digiway.com
              </a>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-[24px] md:text-[30px] font-[800] text-[#0B2A78] tracking-tight mb-8">Press Releases</h2>
            <div className="space-y-4">
              {pressReleases.map((release, index) => (
                <a key={index} href="#" className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-4">
                    <span className="text-[13px] text-[#6B7280] whitespace-nowrap mt-0.5">{release.date}</span>
                    <div>
                      <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#f0f9ff] text-[#2563EB] mb-1.5">{release.category}</span>
                      <h3 className="text-[15px] font-semibold text-[#111827] group-hover:text-[#10B981] transition-colors">{release.title}</h3>
                    </div>
                  </div>
                  <span className="text-[13px] text-[#10B981] font-semibold mt-2 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">Read →</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[24px] md:text-[30px] font-[800] text-[#0B2A78] tracking-tight mb-8">Media Coverage</h2>
            <div className="space-y-4">
              {mediaCoverage.map((coverage, index) => (
                <a key={index} href="#" className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-4">
                    <span className="text-[13px] font-semibold text-[#10B981] whitespace-nowrap mt-0.5">{coverage.source}</span>
                    <h3 className="text-[15px] font-semibold text-[#111827] group-hover:text-[#10B981] transition-colors">{coverage.title}</h3>
                  </div>
                  <span className="text-[13px] text-[#6B7280] mt-2 md:mt-0">{coverage.date}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTABanner
        heading="Need More Information?"
        description="Our communications team is ready to help with any press or media inquiries."
        primaryButton={{ text: "Contact Press Team", href: "/company/contact" }}
        backgroundVariant="gradient"
      />
      <Footer />
    </main>
  );
}
