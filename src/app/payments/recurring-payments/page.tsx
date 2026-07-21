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
  Repeat, CalendarClock, Bell, Headphones,
  TrendingUp, RefreshCw,
} from "lucide-react";

export default function RecurringPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Automate Revenue with"
        titleHighlight="Recurring Payments & Mandates"
        description="Collect subscriptions, EMIs, and memberships on autopilot with UPI Autopay, e-NACH, and card mandates. Set it once and let every cycle collect itself."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "UPI Autopay · e-NACH · Card Mandates", variant: "success" }}
        stats={[
          { icon: Repeat, label: "Set-and-Forget Cycles" },
          { icon: CalendarClock, label: "Auto Debit on Due Date" },
          { icon: TrendingUp, label: "Lower Involuntary Churn" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Start Recurring Billing", href: "#" } }}
      />

      <FeatureShowcase
        title="Every Mandate, One Platform"
        subtitle="Register a mandate once and automate collections for subscriptions, EMIs, and memberships across UPI Autopay, e-NACH, and card networks."
        features={[
          { icon: Repeat, title: "Multi-Rail Mandates", description: "Support UPI Autopay, e-NACH, and card mandates so every customer can subscribe on their preferred rail.", bullets: ["UPI Autopay & e-NACH", "Visa / Mastercard mandates"] },
          { icon: CalendarClock, title: "Scheduled Auto-Debit", description: "Payments trigger automatically on each due date — daily, weekly, monthly, or custom billing cycles.", bullets: ["Flexible billing frequency", "Fixed & variable amounts"] },
          { icon: Bell, title: "Pre-Debit Notifications", description: "Compliant reminders are sent before every debit, keeping customers informed and reducing disputes.", bullets: ["Automated reminders", "Fewer chargebacks"] },
          { icon: RefreshCw, title: "Smart Retries & Dunning", description: "Failed cycles retry intelligently and recover revenue that would otherwise be lost to churn.", bullets: ["Auto-retry logic", "Recover failed debits"] },
        ]}
        chart={{
          title: "Recurring Revenue",
          subtitle: "Active mandates vs collected cycles",
          legend: "Subscription Growth",
          points: [22, 30, 44, 58, 70, 82, 90, 96],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Recurring Revenue"
        heading="Predictable Income, Cycle After Cycle"
        body="Turn one-time buyers into recurring revenue. Watch monthly collections compound as mandates stack up and auto-debit runs on schedule without a single manual invoice."
        bullets={[
          "Subscriptions, memberships & EMI plans",
          "Fixed or usage-based recurring amounts",
          "Real-time view of collected vs due cycles",
        ]}
        mockup={
          <BarChartCard
            title="Monthly Recurring Revenue"
            period="This Week"
            amount="₹36,90,000"
            delta="21%"
            bars={[52, 60, 68, 74, 82, 90, 98]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={CalendarClock}
        eyebrow="Auto-Debit Engine"
        heading="Debits That Fire on Their Own"
        body="Once a mandate is active, every cycle collects automatically on the due date. Failed attempts retry with smart dunning, so involuntary churn drops and revenue stays predictable."
        bullets={[
          "Auto-debit on each scheduled due date",
          "Intelligent retries recover failed cycles",
          "Compliant pre-debit reminders sent to payers",
        ]}
        mockup={
          <StatusListCard
            title="Today's Debit Run"
            badge="Today"
            rows={[
              { title: "Pro Plan — 1,840 subs", meta: "₹18,40,000 · UPI Autopay", status: "Done" },
              { title: "Home Loan EMIs — 620", meta: "₹12,60,000 · e-NACH", status: "Done" },
              { title: "Gym Memberships — 300", meta: "₹4,50,000 · Card Mandate", status: "Running" },
            ]}
            footerLabel="Collection success"
            footerValue="97.8% this cycle"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Recurring Collected", value: "₹36,90,000", delta: "21% this month", icon: TrendingUp },
              { label: "Active Mandates", value: "9,240", delta: "8% this week", icon: Repeat },
              { label: "Retry Recovered", value: "₹2,84,500", delta: "3% of cycles", icon: RefreshCw },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Launch Recurring Billing in Three Steps"
        subtitle="From first mandate to automated collections in minutes"
        steps={[
          { title: "Register a Mandate", description: "Collect customer authorization via UPI Autopay, e-NACH, or card mandate in a single flow." },
          { title: "Set the Billing Cycle", description: "Define amount and frequency — daily, weekly, monthly, or custom — with fixed or variable values." },
          { title: "Collect Automatically", description: "Debits fire on every due date, failed cycles retry, and revenue lands in your account on schedule." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "UPI Autopay cut our subscription churn dramatically — customers no longer forget to renew.", author: "Meera Joshi", role: "Growth Lead", company: "StreamBox", rating: 5 },
          { quote: "e-NACH mandates automated our entire EMI book. Collections are hands-off now.", author: "Vikram Singh", role: "Finance Head", company: "CreditWise", rating: 5 },
          { quote: "Smart retries recover lakhs every month that we used to write off as failed payments.", author: "Divya Menon", role: "Revenue Ops", company: "FitClub", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Which recurring payment methods are supported?", answer: "Digiway supports UPI Autopay, e-NACH (bank account mandates), and card mandates on Visa and Mastercard, covering every popular recurring rail in India." },
          { question: "Can I collect variable amounts each cycle?", answer: "Yes. Mandates support both fixed and variable amounts within an approved upper limit, ideal for usage-based or metered billing." },
          { question: "How are customers notified before a debit?", answer: "Compliant pre-debit notifications are sent automatically ahead of every charge, keeping customers informed and reducing disputes and chargebacks." },
          { question: "What happens when a recurring payment fails?", answer: "Failed cycles are retried automatically with smart dunning logic, helping you recover revenue and reduce involuntary churn." },
          { question: "Is there a limit on billing frequency?", answer: "You can schedule daily, weekly, monthly, or fully custom billing cycles to match subscriptions, memberships, or EMI plans." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Put Your Revenue on Autopilot"
        description="Automate subscriptions, EMIs, and memberships with UPI Autopay, e-NACH, and card mandates on Digiway."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
