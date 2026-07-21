"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureShowcase from "@/components/page-sections/FeatureShowcase";
import ShowcaseRow from "@/components/page-sections/ShowcaseRow";
import StepsSection from "@/components/page-sections/StepsSection";
import TestimonialsSection from "@/components/page-sections/TestimonialsSection";
import FAQAccordion from "@/components/page-sections/FAQAccordion";
import CTABanner from "@/components/page-sections/CTABanner";
import { LineChartCard, StatCardsRow } from "@/components/page-sections/mockups/ChartCards";
import { PaymentMethodsGrid, PaymentSummaryCard } from "@/components/page-sections/mockups/PaymentMockups";
import {
  Activity, Clock, Zap, Headphones, ShieldCheck, CreditCard, Wallet,
  Landmark, Smartphone, TrendingUp, BarChart3, Layers,
} from "lucide-react";

export default function PaymentGatewayPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Accept Payments with a"
        titleHighlight="Cutting-Edge Payment Gateway"
        description="Accept online payments via Web, iOS, Android or APIs. UPI, Net Banking, Debit Cards, Wallets — anytime, anywhere."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "India's Fastest Payment Gateway", variant: "success" }}
        stats={[
          { icon: Activity, label: "99.9% Uptime" },
          { icon: Clock, label: "< 2 Sec Processing" },
          { icon: Zap, label: "Instant Settlement" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Start Accepting Payments", href: "#" } }}
      />

      <FeatureShowcase
        title="One Integration, Every Payment Method"
        subtitle="A high-performance gateway built for conversion, with the analytics and reliability serious businesses need."
        features={[
          { icon: Activity, title: "Financial Tracking", description: "Centralized data hub for all incoming and outgoing payment streams in one unified view.", bullets: ["Real-time ledger", "Unified dashboard"] },
          { icon: BarChart3, title: "Deep Transaction Data", description: "Deep-dive analytics into customer behavior and payment processing performance metrics.", bullets: ["Cohort insights", "Success analytics"] },
          { icon: ShieldCheck, title: "Financial Reconciliation", description: "Automated real-time bank reconciliation to ensure your balances are always accurate.", bullets: ["Auto-matching", "Zero manual effort"] },
          { icon: Layers, title: "All-in-One Dashboard", description: "High-performance experience designed for speed and clarity in data-heavy tasks.", bullets: ["Fast UX", "Actionable views"] },
        ]}
        chart={{
          title: "Payment Trends",
          subtitle: "Transaction volume vs settlement speed",
          legend: "Financial Monitoring",
          points: [20, 30, 46, 72, 90, 84, 72, 68],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={CreditCard}
        eyebrow="Checkout"
        heading="Every Payment Method Your Customers Want"
        body="Give customers the freedom to pay the way they prefer. Cards, UPI, net banking, wallets, and BNPL — all through a single, secure checkout that adapts to every device."
        bullets={[
          "UPI, cards, net banking, wallets & BNPL",
          "PCI DSS compliant, tokenized checkout",
          "Optimized for mobile conversions",
        ]}
        mockup={
          <PaymentMethodsGrid
            methods={[
              { icon: Smartphone, title: "UPI", subtitle: "PhonePe, GPay, Paytm" },
              { icon: Landmark, title: "Net Banking", subtitle: "50+ banks" },
              { icon: Wallet, title: "Wallets", subtitle: "Paytm, Amazon Pay" },
              { icon: ShieldCheck, title: "Debit Cards", subtitle: "All banks" },
              { icon: CreditCard, title: "Credit Cards", subtitle: "Visa, Mastercard, Amex" },
              { icon: Zap, title: "BNPL", subtitle: "Buy Now Pay Later", highlight: true },
            ]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={ShieldCheck}
        eyebrow="Secure Checkout"
        heading="A Checkout Your Customers Trust"
        body="A transparent, branded payment summary builds confidence at the most critical moment. Show fees clearly, offer preferred methods, and close the sale."
        bullets={[
          "Transparent fee breakdown",
          "Branded, trusted checkout experience",
          "Smart routing for higher success rates",
        ]}
        mockup={<PaymentSummaryCard />}
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Collected", value: "₹1,25,400", delta: "32% this week", icon: TrendingUp },
              { label: "Payouts", value: "₹1,10,300", delta: "9% this week", icon: Wallet },
              { label: "Settlements", value: "₹2,31,200", delta: "21% this week", icon: Landmark },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Get Live in Three Steps"
        subtitle="Start accepting payments in minutes, not weeks"
        steps={[
          { title: "Sign Up & Verify", description: "Complete KYC and business verification to activate your merchant account." },
          { title: "Integrate the API", description: "Use our SDKs and plugins to add the checkout to your website or app." },
          { title: "Start Collecting", description: "Accept payments instantly and track every transaction in your dashboard." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Our checkout conversion improved by 18% after switching to Digiway's gateway.", author: "Neha Verma", role: "Head of Growth", company: "ShopEase", rating: 5 },
          { quote: "Settlement is same-day, every day. That alone changed our cash flow planning.", author: "Karan Mehta", role: "Finance Lead", company: "Urban Mart", rating: 5 },
          { quote: "Integration took our devs less than a day. Documentation is excellent.", author: "Sara Iqbal", role: "Engineering Manager", company: "Loop Retail", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Which payment methods does the gateway support?", answer: "Digiway's gateway supports credit and debit cards, UPI, net banking, and major wallets, along with international card payments." },
          { question: "How quickly are funds settled?", answer: "Standard settlement is T+1, with T+0 (same-day) settlement available for eligible merchants." },
          { question: "Is the gateway PCI DSS compliant?", answer: "Yes, Digiway's gateway is fully PCI DSS certified and handles card data with bank-grade tokenization." },
          { question: "Can I use the gateway for international payments?", answer: "Yes, multi-currency acceptance is supported alongside domestic payment methods." },
          { question: "What integration options are available?", answer: "We offer REST APIs, prebuilt SDKs for major platforms, and plugins for popular e-commerce platforms." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Start Accepting Payments Today"
        description="Join thousands of businesses collecting payments seamlessly with Digiway's gateway."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
