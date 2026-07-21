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
import { BarChartCard, StatusListCard, StatCardsRow } from "@/components/page-sections/mockups/ChartCards";
import {
  Zap, Headphones, FileText, Send, BarChart3, Palette,
  Bell, TrendingUp, Wallet, CheckCircle2,
} from "lucide-react";

export default function InvoicingPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Create, Send & Get Paid with"
        titleHighlight="Smart Digital Invoicing"
        description="Design professional GST invoices in seconds, send them by email or WhatsApp, and get paid faster with built-in payment links. Track every invoice from sent to settled."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Get Paid 2x Faster", variant: "success" }}
        stats={[
          { icon: FileText, label: "GST-Ready Invoices" },
          { icon: Send, label: "Send via Email & WhatsApp" },
          { icon: Zap, label: "Built-in Payment Links" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Create Your First Invoice", href: "#" } }}
      />

      <FeatureShowcase
        title="From Draft to Paid, Beautifully Simple"
        subtitle="A complete invoicing workflow built to help you look professional and collect payments without the follow-up chase."
        features={[
          { icon: Palette, title: "Branded Invoices", description: "Create polished, GST-compliant invoices with your logo, colors, and terms in seconds.", bullets: ["Custom branding", "GST-compliant templates"] },
          { icon: Send, title: "Send Anywhere", description: "Deliver invoices instantly over email and WhatsApp with a tap-to-pay link included.", bullets: ["Email & WhatsApp", "One-tap payment link"] },
          { icon: Bell, title: "Auto Reminders", description: "Automatically nudge clients about upcoming and overdue invoices so you get paid on time.", bullets: ["Scheduled reminders", "Overdue alerts"] },
          { icon: BarChart3, title: "Payment Tracking", description: "See who has paid, who hasn't, and your outstanding receivables at a glance.", bullets: ["Live paid/unpaid status", "Receivables dashboard"] },
        ]}
        chart={{
          title: "Invoicing Trends",
          subtitle: "Invoices raised vs payments collected",
          legend: "Receivables Monitoring",
          points: [22, 34, 48, 64, 80, 76, 88, 94],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Receivables"
        heading="Know Exactly How Much You're Owed"
        body="Track invoiced revenue and collections week over week. Spot slow-paying clients early and keep your cash flow predictable — all in rupees, all in real time."
        bullets={[
          "Weekly invoiced vs collected view",
          "Outstanding receivables at a glance",
          "Spot late payers before they hurt cash flow",
        ]}
        mockup={
          <BarChartCard
            title="Collected"
            period="This Week"
            amount="₹3,72,500"
            delta="21%"
            bars={[52, 68, 44, 90, 76, 98, 60]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={CheckCircle2}
        eyebrow="Invoice Status"
        heading="Track Every Invoice From Sent to Settled"
        body="No more guessing whether a client paid. Watch each invoice move through sent, viewed, and paid in real time — with automatic reminders doing the follow-up for you."
        bullets={[
          "Real-time status for every invoice",
          "Automatic follow-up reminders",
          "Instant alerts the moment you're paid",
        ]}
        mockup={
          <StatusListCard
            title="Recent Invoices"
            badge="This Week"
            rows={[
              { title: "INV-2041 · Acme Corp", meta: "₹1,25,000", status: "Done" },
              { title: "INV-2042 · Zephyr Labs", meta: "₹84,000", status: "Done" },
              { title: "INV-2043 · Orbit Media", meta: "₹1,63,500 · overdue", status: "Running" },
            ]}
            footerLabel="Outstanding"
            footerValue="₹1,63,500"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Invoiced", value: "₹12,40,000", delta: "24% this month", icon: FileText },
              { label: "Collected", value: "₹10,76,500", delta: "18% this month", icon: Wallet },
              { label: "Outstanding", value: "₹1,63,500", delta: "11% cleared", icon: TrendingUp },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Get Paid in Three Steps"
        subtitle="Create, send, and collect without the back-and-forth"
        steps={[
          { title: "Create an Invoice", description: "Pick a branded template, add line items, and let GST calculate automatically." },
          { title: "Send with a Pay Link", description: "Share it over email or WhatsApp with a built-in payment link your client can tap." },
          { title: "Get Paid & Track", description: "Receive payments instantly and watch every invoice update to paid in real time." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Adding payment links to invoices cut our collection time in half. Clients just tap and pay.", author: "Rahul Deshmukh", role: "Owner", company: "Deshmukh Interiors", rating: 5 },
          { quote: "The auto-reminders alone recovered lakhs in overdue invoices we'd have chased manually.", author: "Sneha Kulkarni", role: "Operations Head", company: "Craftline Studio", rating: 5 },
          { quote: "Professional, GST-ready invoices in under a minute. My accountant loves the exports.", author: "Imran Sheikh", role: "Founder", company: "Pixel & Co", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Are the invoices GST-compliant?", answer: "Yes. Digiway invoices are GST-ready with automatic tax calculation, HSN/SAC support, and compliant formatting out of the box." },
          { question: "How do clients pay my invoices?", answer: "Every invoice includes a built-in payment link. Clients can pay via UPI, cards, net banking, or wallets in a single tap." },
          { question: "Can I send invoices over WhatsApp?", answer: "Yes. You can deliver invoices by email and WhatsApp, and each one carries a tap-to-pay link for faster collection." },
          { question: "Do reminders go out automatically?", answer: "Yes. You can schedule reminders for upcoming due dates and set automatic overdue alerts so you never have to chase manually." },
          { question: "Can I track which invoices are paid?", answer: "Absolutely. A live dashboard shows the status of every invoice — sent, viewed, paid, or overdue — along with your total receivables." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Send Your First Invoice in Minutes"
        description="Join thousands of businesses that create, send, and get paid faster with Digiway invoicing."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
