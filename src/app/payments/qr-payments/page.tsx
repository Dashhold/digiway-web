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
  QrCode, Store, Printer, Zap, ShieldCheck, Smartphone, Landmark, Wallet,
  CreditCard, TrendingUp, BarChart3, Clock, Headphones, Bell,
} from "lucide-react";

export default function QrPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Accept Payments with"
        titleHighlight="Dynamic & Static QR Codes"
        description="Collect payments in-store and online with QR codes. No POS machine, no card reader, no extra hardware — just scan and pay."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "No Hardware Required", variant: "success" }}
        stats={[
          { icon: Zap, label: "Instant Scan & Pay" },
          { icon: Store, label: "In-Store & Online" },
          { icon: Clock, label: "Real-Time Alerts" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Get Your QR Code", href: "#" } }}
      />

      <FeatureShowcase
        title="QR Payments Built for Every Counter"
        subtitle="From a single static sticker to dynamic per-order codes, collect payments anywhere your customers are."
        features={[
          { icon: QrCode, title: "Dynamic QR Codes", description: "Generate a fresh QR with a pre-filled amount for every order to avoid manual entry errors.", bullets: ["Per-order amount", "Auto-generated codes"] },
          { icon: Printer, title: "Static QR Standees", description: "Print one QR sticker or standee and reuse it for every walk-in customer at your counter.", bullets: ["Print once, use forever", "Ideal for counters"] },
          { icon: Bell, title: "Instant Notifications", description: "Get real-time alerts on your phone the moment a customer completes a QR payment.", bullets: ["Real-time alerts", "Audio confirmation"] },
          { icon: BarChart3, title: "Sales Insights", description: "Track collections across outlets and staff with a clear, real-time QR dashboard.", bullets: ["Outlet-wise reports", "Live collection data"] },
        ]}
        chart={{
          title: "QR Collection Trends",
          subtitle: "Scans vs successful payments",
          legend: "QR Performance",
          points: [18, 30, 44, 58, 70, 84, 80, 92],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={QrCode}
        eyebrow="Scan to Pay"
        heading="One QR, Every Way to Pay"
        body="Customers scan a single QR code and pay using any UPI app, wallet or card. No hardware to buy, no machine to maintain — just display your QR and get paid."
        bullets={[
          "Works with all UPI apps & wallets",
          "Dynamic and static QR options",
          "No POS, card reader or hardware",
        ]}
        mockup={
          <PaymentMethodsGrid
            methods={[
              { icon: QrCode, title: "Scan & Pay", subtitle: "Any UPI app", highlight: true },
              { icon: Smartphone, title: "UPI", subtitle: "PhonePe, GPay, Paytm" },
              { icon: Store, title: "In-Store QR", subtitle: "Counter standee" },
              { icon: Printer, title: "Static QR", subtitle: "Print & reuse" },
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
        eyebrow="Payment Confirmation"
        heading="A Checkout Customers Trust at the Counter"
        body="Dynamic QR codes open a secure summary with the exact amount pre-filled, so there are no typos and no disputes. Both you and your customer see instant confirmation."
        bullets={[
          "Pre-filled amount, zero errors",
          "Secure, NPCI-compliant flow",
          "Instant confirmation for both sides",
        ]}
        mockup={<PaymentSummaryCard />}
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Collected via QR", value: "₹31,20,000", delta: "29% this week", icon: TrendingUp },
              { label: "QR Payments", value: "18,940", delta: "22% this week", icon: QrCode },
              { label: "Active Outlets", value: "1,260", delta: "11% this week", icon: Store },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Start Accepting QR Payments in Three Steps"
        subtitle="Go live at your counter or online in minutes"
        steps={[
          { title: "Generate Your QR", description: "Create a static QR for your counter or a dynamic QR with a pre-filled amount per order." },
          { title: "Display or Share", description: "Print the QR as a standee, add it to your bill, or show it on any screen." },
          { title: "Get Paid Instantly", description: "Customers scan and pay, and you get a real-time notification with same-day settlement." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "We put one QR standee on the counter and card machine costs vanished overnight.", author: "Deepak Sharma", role: "Owner", company: "Chai Point Cafe", rating: 5 },
          { quote: "Dynamic QR with the amount pre-filled means no more wrong payments from customers.", author: "Anjali Menon", role: "Store Manager", company: "FreshMart", rating: 5 },
          { quote: "Instant payment alerts let my staff confirm orders in seconds. Game changer for us.", author: "Suresh Patel", role: "Franchise Owner", company: "QuickBite", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "What's the difference between static and dynamic QR?", answer: "A static QR is printed once and reused for every customer who enters the amount themselves. A dynamic QR is generated per order with the amount pre-filled." },
          { question: "Do I need any hardware to accept QR payments?", answer: "No. QR payments need no POS machine or card reader. You simply display a printed QR or show one on any screen." },
          { question: "Can customers pay my QR from any app?", answer: "Yes. Your QR works with all major UPI apps and wallets including PhonePe, Google Pay, Paytm and BHIM." },
          { question: "How do I know when a payment is received?", answer: "You get an instant notification and audio confirmation the moment a QR payment succeeds, so staff can confirm orders immediately." },
          { question: "How quickly are QR collections settled?", answer: "QR payments reflect in real time and are settled to your bank account on a same-day or T+1 cycle." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Start Accepting QR Payments Today"
        description="Get your dynamic and static QR codes and collect payments in-store and online with Digiway."
        primaryButton={{ text: "Get Your QR Code", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
