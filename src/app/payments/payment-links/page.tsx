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
  Link2, Share2, Zap, Bell, ShieldCheck, Smartphone, Landmark, Wallet,
  CreditCard, TrendingUp, BarChart3, Clock, Headphones,
} from "lucide-react";

export default function PaymentLinksPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Get Paid Instantly with"
        titleHighlight="Shareable Payment Links"
        description="Create a payment link in seconds and share it over WhatsApp, SMS, email or social media. No website, no code, no coding skills required."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "No Code Needed", variant: "success" }}
        stats={[
          { icon: Zap, label: "Links in Seconds" },
          { icon: Share2, label: "Share Anywhere" },
          { icon: Clock, label: "Instant Settlement" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Create Your First Link", href: "#" } }}
      />

      <FeatureShowcase
        title="Everything You Need to Collect Payments"
        subtitle="A code-free way to request money from anyone, anywhere, with the tracking and reliability your business needs."
        features={[
          { icon: Link2, title: "Instant Link Creation", description: "Generate a branded, secure payment link in seconds and start collecting right away.", bullets: ["Custom amount & notes", "Branded checkout page"] },
          { icon: Share2, title: "Share on Any Channel", description: "Send links over WhatsApp, SMS, email or social media to reach customers wherever they are.", bullets: ["WhatsApp & SMS", "Email & social"] },
          { icon: Bell, title: "Smart Reminders", description: "Automatic follow-up notifications nudge customers to complete pending payments.", bullets: ["Auto reminders", "Payment alerts"] },
          { icon: BarChart3, title: "Track Every Link", description: "See which links are paid, pending or expired with a clear, real-time dashboard.", bullets: ["Live link status", "Collection reports"] },
        ]}
        chart={{
          title: "Collection Trends",
          subtitle: "Links created vs payments completed",
          legend: "Link Performance",
          points: [15, 28, 40, 55, 68, 80, 76, 88],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={Link2}
        eyebrow="Payment Links"
        heading="Let Customers Pay However They Like"
        body="Every payment link opens a secure checkout that supports all popular payment methods. Customers pick their favourite way to pay and you get paid faster."
        bullets={[
          "UPI, cards, net banking & wallets",
          "Mobile-optimized, one-tap checkout",
          "PCI DSS compliant & fully secure",
        ]}
        mockup={
          <PaymentMethodsGrid
            methods={[
              { icon: Smartphone, title: "UPI", subtitle: "PhonePe, GPay, Paytm" },
              { icon: Landmark, title: "Net Banking", subtitle: "50+ banks" },
              { icon: Wallet, title: "Wallets", subtitle: "Paytm, Amazon Pay" },
              { icon: ShieldCheck, title: "Debit Cards", subtitle: "All banks" },
              { icon: CreditCard, title: "Credit Cards", subtitle: "Visa, Mastercard, Amex" },
              { icon: Share2, title: "Share Link", subtitle: "WhatsApp, SMS, email", highlight: true },
            ]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={ShieldCheck}
        eyebrow="Branded Checkout"
        heading="A Payment Page Customers Trust"
        body="Each link opens to a clean, branded summary showing exactly what the customer is paying for. Transparent amounts build trust and close the sale."
        bullets={[
          "Clear amount & item breakdown",
          "Your logo and brand colours",
          "Instant payment confirmation",
        ]}
        mockup={<PaymentSummaryCard />}
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Links Created", value: "8,240", delta: "27% this week", icon: Link2 },
              { label: "Collected", value: "₹18,64,500", delta: "34% this week", icon: TrendingUp },
              { label: "Avg. Payment", value: "₹2,260", delta: "6% this week", icon: Wallet },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Collect Payments in Three Steps"
        subtitle="From link to money in your account, no coding required"
        steps={[
          { title: "Create a Link", description: "Enter the amount and description, then generate a secure payment link instantly." },
          { title: "Share It", description: "Send the link via WhatsApp, SMS, email or social media to your customer." },
          { title: "Get Paid", description: "Customer pays through their preferred method and funds settle to your account." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "I sent a payment link over WhatsApp and got paid ₹12,000 within minutes. So simple.", author: "Priya Nair", role: "Freelance Designer", company: "Studio Pixel", rating: 5 },
          { quote: "No website, no developer. I just create links and share them with clients.", author: "Aman Gupta", role: "Founder", company: "HomeBakes", rating: 5 },
          { quote: "The auto-reminders cut our pending payments in half. Cash flow has never been smoother.", author: "Ritu Shah", role: "Operations Head", company: "FitClub", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Do I need a website to use payment links?", answer: "No. Payment links work completely on their own. You can create and share them without any website or app." },
          { question: "How do I share a payment link?", answer: "Share links through WhatsApp, SMS, email, social media or anywhere you can paste a URL." },
          { question: "Which payment methods do links support?", answer: "Customers can pay via UPI, credit and debit cards, net banking and popular wallets from a single link." },
          { question: "Can I reuse a payment link?", answer: "Yes. You can create reusable links for fixed-price products or one-time links for specific invoices." },
          { question: "How quickly do I receive the money?", answer: "Funds are settled to your bank account on a standard T+1 cycle, with faster settlement available for eligible merchants." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Start Collecting with Payment Links"
        description="Create your first link in seconds and get paid by anyone, anywhere, with Digiway."
        primaryButton={{ text: "Create a Link Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
