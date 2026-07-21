"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import CTABanner from "@/components/page-sections/CTABanner";
import { Mail, Phone, MapPin, MessageCircle, Clock, Headphones } from "lucide-react";

export default function ContactPage() {
  return (
    <main>
      <Header />
      <PageHero
        title="Get in Touch"
        description="Have a question about our platform? Need help with integration? Want to explore partnership opportunities? We'd love to hear from you."
        backgroundVariant="blue"
        badge={{ text: "Contact Us", variant: "info" }}
      />
      <FeatureGrid
        title="How Can We Help?"
        subtitle="Choose the right channel for your inquiry"
        features={[
          { icon: Mail, title: "Sales Inquiry", description: "Interested in Digiway for your business? Our sales team will help you find the right plan and get started." },
          { icon: Headphones, title: "Technical Support", description: "Facing an issue with your integration? Our support engineers are available 24/7 to help you resolve it." },
          { icon: MessageCircle, title: "Partnership", description: "Want to integrate Digiway into your platform or explore co-marketing opportunities? Let's talk." },
          { icon: Phone, title: "Phone Support", description: "Enterprise customers can reach our dedicated phone support line for priority assistance during business hours." },
          { icon: Clock, title: "Response Time", description: "We respond to all inquiries within 4 business hours. Enterprise customers get priority with 1-hour SLA." },
          { icon: MapPin, title: "Visit Us", description: "Our headquarters is in Bangalore. Schedule a visit to meet our team and see our operations firsthand." },
        ]}
        columns={3}
        backgroundVariant="light-gray"
      />
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">Send Us a Message</h2>
            <p className="text-[15px] md:text-[17px] text-[#6B7280]">Fill out the form below and we'll get back to you shortly</p>
          </div>
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">First Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px]" placeholder="John" />
              </div>
              <div>
                <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">Last Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px]" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">Work Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px]" placeholder="john@company.com" />
            </div>
            <div>
              <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">Company</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px]" placeholder="Your Company Name" />
            </div>
            <div>
              <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">Subject</label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px] text-[#6B7280]">
                <option>Sales Inquiry</option>
                <option>Technical Support</option>
                <option>Partnership</option>
                <option>Press Inquiry</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-[14px] font-semibold text-[#111827] mb-1.5">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 outline-none transition-all text-[14px] resize-none" placeholder="Tell us how we can help..." />
            </div>
            <button type="submit" className="w-full md:w-auto px-8 py-3 bg-[#0B2A78] text-white font-semibold rounded-xl hover:bg-[#1e40af] transition-colors shadow-lg hover:shadow-xl">
              Send Message
            </button>
          </form>
        </div>
      </section>
      <section className="py-12 bg-[#f9fafb]">
        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <MapPin className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
              <h3 className="text-[14px] font-bold text-[#111827] mb-1">Address</h3>
              <p className="text-[13px] text-[#6B7280]">100 Feet Road, Koramangala<br />Bangalore, Karnataka 560034</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <Mail className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
              <h3 className="text-[14px] font-bold text-[#111827] mb-1">Email</h3>
              <p className="text-[13px] text-[#6B7280]">hello@digiway.com<br />support@digiway.com</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-sm">
              <Phone className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
              <h3 className="text-[14px] font-bold text-[#111827] mb-1">Phone</h3>
              <p className="text-[13px] text-[#6B7280]">+91 80 4567 8900<br />Mon–Fri, 9 AM – 6 PM IST</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
