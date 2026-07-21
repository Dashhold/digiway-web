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
  Receipt, Clock, Zap, ShieldCheck, TrendingUp, BarChart3, Layers,
  Globe, CalendarClock, FileText, Landmark,
} from "lucide-react";

export default function BillPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Pay Every Bill in One Place with"
        titleHighlight="Unified Bill Payments"
        description="Electricity, mobile and DTH recharges, FASTag, gas, water and GST — pay and automate every biller through a single BBPS-powered platform."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "20,000+ Billers Supported", variant: "success" }}
        stats={[
          { icon: Globe, label: "20,000+ Billers" },
          { icon: Clock, label: "Instant Confirmation" },
          { icon: Zap, label: "Auto-Pay Scheduling" },
          { icon: ShieldCheck, label: "BBPS Certified" },
        ]}
        ctaButtons={{ primary: { text: "Start Paying Bills", href: "#" } }}
      />

      <FeatureShowcase
        title="One Platform for Every Bill You Pay"
        subtitle="From utilities and recharges to FASTag and GST, fetch bills, pay instantly and automate the ones that repeat."
        features={[
          { icon: Layers, title: "Every Biller Category", description: "Electricity, water, gas, broadband, DTH, mobile, FASTag and municipal taxes in one place.", bullets: ["20,000+ billers", "BBPS-powered fetch"] },
          { icon: CalendarClock, title: "Auto-Pay & Reminders", description: "Schedule recurring bills and get alerts before every due date.", bullets: ["Set-and-forget auto-pay", "Due-date reminders"] },
          { icon: FileText, title: "GST & Tax Payments", description: "Pay GST challans and government dues with instant, verifiable receipts.", bullets: ["GST challan support", "Digital receipts"] },
          { icon: BarChart3, title: "Spend Tracking", description: "See where your money goes across utilities, recharges and taxes.", bullets: ["Category breakdown", "Monthly trends"] },
        ]}
        chart={{
          title: "Bill Payment Volume",
          subtitle: "Total bills paid across categories",
          legend: "Payments Monitoring",
          points: [35, 44, 58, 52, 74, 82, 78, 92],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Spend"
        heading="Track Where Every Rupee Goes"
        body="Bring all your recurring outflows into one view. Digiway shows how much you spend on utilities, recharges, FASTag and taxes so nothing slips through the cracks."
        bullets={[
          "Consolidated spend across all billers",
          "Category-wise breakdown and trends",
          "Never miss a payment with reminders",
        ]}
        mockup={
          <BarChartCard
            title="Bill Spend"
            period="This Week"
            amount="₹6,84,000"
            delta="11%"
            bars={[52, 66, 48, 82, 74, 90, 60]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={Receipt}
        eyebrow="Scheduled Payments"
        heading="Recurring Bills That Pay Themselves"
        body="Queue up every biller and let auto-pay handle the rest. Watch each scheduled payment process in real time, with instant BBPS confirmation and receipts on file."
        bullets={[
          "Auto-pay across every biller category",
          "Real-time status for each payment",
          "Instant BBPS receipts and confirmations",
        ]}
        mockup={
          <StatusListCard
            title="Scheduled Bills"
            badge="Today"
            rows={[
              { title: "Electricity — 4 accounts", meta: "₹48,200", status: "Done" },
              { title: "FASTag Recharge — Fleet", meta: "₹1,20,000", status: "Done" },
              { title: "GST Challan Payment", meta: "In progress", status: "Running" },
              { title: "Broadband & DTH", meta: "₹18,400", status: "Queued" },
            ]}
            footerLabel="Total paid"
            footerValue="₹3.1 L today"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Bills Paid This Month", value: "₹42,60,000", delta: "11% vs last month", icon: TrendingUp },
              { label: "Active Billers", value: "1,280", delta: "9% this quarter", icon: Globe },
              { label: "Auto-Pay Success", value: "99.7%", delta: "0.3% this month", icon: Zap },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Pay Any Bill in Three Steps"
        subtitle="Fetch, pay and automate every biller from one dashboard"
        steps={[
          { title: "Add Your Billers", description: "Search 20,000+ BBPS billers and link accounts across every category." },
          { title: "Fetch & Pay", description: "Bills are fetched automatically so you can pay the exact amount instantly." },
          { title: "Automate Recurring", description: "Enable auto-pay with reminders so repeat bills are never missed again." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "We manage FASTag and electricity for our whole fleet from one screen. It's saved us hours every week.", author: "Amit Joshi", role: "Fleet Manager", company: "RoadLink Transport", rating: 5 },
          { quote: "Auto-pay means our office utilities and GST challans are never late. Zero penalties this year.", author: "Kavya Pillai", role: "Admin Head", company: "Zenith Offices", rating: 5 },
          { quote: "Instant BBPS receipts make reconciliation effortless for our accounts team.", author: "Sanjay Gupta", role: "Accountant", company: "GreenLeaf Retail", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Which types of bills can I pay?", answer: "You can pay electricity, water, gas, broadband, mobile and DTH recharges, FASTag, municipal taxes and GST challans, among 20,000+ BBPS billers." },
          { question: "Is Digiway a BBPS-certified platform?", answer: "Yes, bill payments are processed over the BBPS network, so every transaction is standardized, secure and instantly confirmed." },
          { question: "Can I set up auto-pay for recurring bills?", answer: "Yes, you can schedule auto-pay for any biller with due-date reminders, so recurring bills are paid automatically." },
          { question: "Do I get a receipt for each payment?", answer: "Every payment generates an instant digital BBPS receipt with a reference number for easy reconciliation." },
          { question: "Can I pay GST and government dues here?", answer: "Yes, you can pay GST challans and supported government dues directly, with verifiable receipts for your records." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Pay and Automate Every Bill Today"
        description="Join businesses managing all their billers seamlessly with Digiway Bill Payments."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
