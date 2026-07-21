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
  Smartphone, Zap, Clock, Bell, ShieldCheck, Landmark, Wallet, QrCode,
  CreditCard, TrendingUp, BarChart3, Headphones,
} from "lucide-react";

export default function UpiCollectionsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Collect Payments Instantly with"
        titleHighlight="UPI Collect Requests"
        description="Send UPI collect requests and get paid in real time. Automate recurring collections with UPI Autopay and settle funds the same day."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Real-Time UPI Collections", variant: "success" }}
        stats={[
          { icon: Zap, label: "Real-Time Credit" },
          { icon: Clock, label: "Same-Day Settlement" },
          { icon: Smartphone, label: "UPI Autopay Ready" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Start Collecting on UPI", href: "#" } }}
      />

      <FeatureShowcase
        title="Powerful UPI Collections for Every Business"
        subtitle="Request, recover and reconcile UPI payments with the speed and automation modern businesses expect."
        features={[
          { icon: Smartphone, title: "UPI Collect Requests", description: "Push collect requests straight to your customer's UPI app for a one-tap approval.", bullets: ["One-tap approval", "Works on all UPI apps"] },
          { icon: Zap, title: "Real-Time Settlement", description: "Approved payments reflect instantly so you always know exactly what has been collected.", bullets: ["Instant credit", "Live payment status"] },
          { icon: Clock, title: "UPI Autopay", description: "Set up recurring mandates for subscriptions, EMIs and bills that collect automatically.", bullets: ["Recurring mandates", "Auto-debit on schedule"] },
          { icon: BarChart3, title: "Smart Reconciliation", description: "Every UPI collection is auto-matched to your orders for effortless accounting.", bullets: ["Auto-matching", "Zero manual effort"] },
        ]}
        chart={{
          title: "UPI Collection Trends",
          subtitle: "Collect requests vs successful credits",
          legend: "UPI Performance",
          points: [22, 34, 48, 60, 74, 82, 79, 91],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={Smartphone}
        eyebrow="UPI Apps"
        heading="Reach Customers on Every UPI App"
        body="Send collect requests that land directly in your customer's favourite UPI app. From PhonePe to GPay, they approve with a single tap and you get paid instantly."
        bullets={[
          "Works with PhonePe, GPay, Paytm & more",
          "One-tap approval, real-time credit",
          "UPI Autopay for recurring collections",
        ]}
        mockup={
          <PaymentMethodsGrid
            methods={[
              { icon: Smartphone, title: "UPI Collect", subtitle: "One-tap approval", highlight: true },
              { icon: QrCode, title: "UPI QR", subtitle: "Scan & pay" },
              { icon: Clock, title: "UPI Autopay", subtitle: "Recurring mandates" },
              { icon: Landmark, title: "Net Banking", subtitle: "50+ banks" },
              { icon: Wallet, title: "Wallets", subtitle: "Paytm, Amazon Pay" },
              { icon: CreditCard, title: "Cards", subtitle: "Visa, Mastercard, Rupay" },
            ]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={ShieldCheck}
        eyebrow="Collect Request"
        heading="A UPI Request Customers Trust"
        body="Each collect request shows a clear amount and merchant name inside a secure, familiar UPI flow. Transparency drives higher approval rates and faster payments."
        bullets={[
          "Clear amount & merchant details",
          "Secure, NPCI-compliant UPI flow",
          "Instant success confirmation",
        ]}
        mockup={<PaymentSummaryCard />}
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Collected on UPI", value: "₹42,80,000", delta: "38% this week", icon: TrendingUp },
              { label: "Collect Requests", value: "24,150", delta: "19% this week", icon: Smartphone },
              { label: "Success Rate", value: "96.4%", delta: "3% this week", icon: Zap },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Start UPI Collections in Three Steps"
        subtitle="From request to settlement, all in real time"
        steps={[
          { title: "Enter Customer VPA", description: "Add the customer's UPI ID and the amount you want to collect." },
          { title: "Send Collect Request", description: "The request lands in their UPI app for a quick one-tap approval." },
          { title: "Get Paid Instantly", description: "Approved payments reflect in real time and settle to your account the same day." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "UPI Autopay handles all our subscription renewals. Failed collections dropped drastically.", author: "Vikram Rao", role: "Product Head", company: "StreamOne", rating: 5 },
          { quote: "Collect requests get approved in seconds. Our recovery time went from days to minutes.", author: "Sneha Kulkarni", role: "Finance Manager", company: "EduPrime", rating: 5 },
          { quote: "Same-day settlement on UPI transformed our daily cash flow. Highly recommend.", author: "Rahul Desai", role: "Founder", company: "FreshCart", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "What is a UPI collect request?", answer: "A UPI collect request is a payment request you send to a customer's UPI ID. They approve it in their UPI app and the amount is debited instantly." },
          { question: "How fast are UPI collections settled?", answer: "Approved UPI payments reflect in real time, and funds are settled to your bank account on a same-day or T+1 cycle." },
          { question: "What is UPI Autopay?", answer: "UPI Autopay lets you set up recurring mandates so payments for subscriptions, EMIs or bills are collected automatically on schedule." },
          { question: "Which UPI apps are supported?", answer: "Collect requests work across all major UPI apps including PhonePe, Google Pay, Paytm, BHIM and bank UPI apps." },
          { question: "Is there a limit on UPI collection amounts?", answer: "UPI transaction limits follow NPCI guidelines. Higher limits are available for verified merchants and specific use cases." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Start Collecting Payments on UPI"
        description="Send real-time collect requests and automate recurring payments with Digiway UPI Collections."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
