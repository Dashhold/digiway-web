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
  Clock, Zap, Headphones, Receipt, Landmark,
  FileCheck, BarChart3, CalendarClock, TrendingUp,
} from "lucide-react";

export default function TaxPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Pay & Track Your"
        titleHighlight="GST, TDS and Advance Tax"
        description="File and pay GST, TDS, and advance tax from a single dashboard. Auto-calculated challans, deadline reminders, and instant payment confirmations — no more portal hopping."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Trusted by 40,000+ Businesses", variant: "success" }}
        stats={[
          { icon: Receipt, label: "GST, TDS & Advance Tax" },
          { icon: Clock, label: "Never Miss a Deadline" },
          { icon: Zap, label: "Instant Challan Payment" },
          { icon: Headphones, label: "24/7 Tax Support" },
        ]}
        ctaButtons={{ primary: { text: "Start Paying Taxes", href: "#" } }}
      />

      <FeatureShowcase
        title="Every Tax Obligation, One Dashboard"
        subtitle="Compute, pay, and reconcile GST, TDS, and advance tax with automation that keeps you compliant all year round."
        features={[
          { icon: Receipt, title: "Auto-Calculated Challans", description: "GST, TDS, and advance tax challans generated automatically from your ledgers.", bullets: ["Zero manual entry", "Accurate to the rupee"] },
          { icon: CalendarClock, title: "Deadline Tracking", description: "Stay ahead of every due date with a live calendar of upcoming tax filings.", bullets: ["Due-date calendar", "Smart reminders"] },
          { icon: FileCheck, title: "Instant Confirmations", description: "Get government-verified challan receipts the moment your payment clears.", bullets: ["Verified receipts", "Downloadable proofs"] },
          { icon: BarChart3, title: "Compliance Reports", description: "Track your tax outflow across quarters with ready-to-share compliance reports.", bullets: ["Quarterly summaries", "Audit-ready exports"] },
        ]}
        chart={{
          title: "Tax Outflow Trends",
          subtitle: "GST, TDS & advance tax paid over time",
          legend: "Compliance Tracking",
          points: [30, 42, 38, 60, 78, 66, 74, 88],
          footerLabel: "Current Financial Year",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={Landmark}
        eyebrow="Tax Ledger"
        heading="See Exactly What You Owe, Quarter by Quarter"
        body="A clear breakdown of your GST, TDS, and advance tax liability across the year. Know what's due, what's paid, and what's coming up — all in real rupees."
        bullets={[
          "Live view of GST, TDS & advance tax dues",
          "Quarter-wise liability breakdown",
          "Track paid vs pending in one glance",
        ]}
        mockup={
          <BarChartCard
            title="Tax Paid"
            period="This Quarter"
            amount="₹8,45,000"
            delta="12%"
            bars={[48, 72, 55, 88, 64, 96, 70]}
            labels={["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={FileCheck}
        eyebrow="Filing Status"
        heading="Track Every Challan From Draft to Paid"
        body="Watch your tax payments move through each stage in real time. Generated, submitted, and confirmed — with government challan numbers logged automatically."
        bullets={[
          "Real-time status for every challan",
          "Auto-logged challan reference numbers",
          "Never lose track of a filing again",
        ]}
        mockup={
          <StatusListCard
            title="Tax Filings"
            badge="This Month"
            rows={[
              { title: "GST GSTR-3B", meta: "₹3,20,000 challan", status: "Done" },
              { title: "TDS Form 26Q", meta: "₹1,10,000 challan", status: "Done" },
              { title: "Advance Tax Q2", meta: "₹4,15,000 challan", status: "Running" },
            ]}
            footerLabel="Next due"
            footerValue="15 Jun · TDS"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "GST Paid", value: "₹6,20,000", delta: "14% this quarter", icon: Receipt },
              { label: "TDS Deposited", value: "₹2,35,000", delta: "8% this quarter", icon: Landmark },
              { label: "Advance Tax", value: "₹4,15,000", delta: "19% this quarter", icon: TrendingUp },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Stay Compliant in Three Steps"
        subtitle="From calculation to confirmed payment in minutes"
        steps={[
          { title: "Connect Your Ledgers", description: "Sync your accounting data so challans are calculated accurately and automatically." },
          { title: "Review & Approve", description: "Verify your auto-generated GST, TDS, and advance tax amounts before paying." },
          { title: "Pay & Archive", description: "Clear the challan instantly and store government-verified receipts for audits." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "We used to miss TDS deadlines every other quarter. Digiway's reminders ended that completely.", author: "Anjali Rao", role: "Finance Controller", company: "BrightEdge Retail", rating: 5 },
          { quote: "Auto-calculated GST challans save my team hours each month. Reconciliation is finally painless.", author: "Vikram Shah", role: "Founder", company: "Nova Traders", rating: 5 },
          { quote: "Advance tax used to be a scramble. Now it's a two-minute approval and done.", author: "Priya Nair", role: "CFO", company: "Meridian Foods", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Which taxes can I pay through Digiway?", answer: "You can compute and pay GST, TDS, and advance tax, along with generating the corresponding government challans, all from one dashboard." },
          { question: "How are my tax amounts calculated?", answer: "Once your ledgers are connected, Digiway auto-calculates your GST, TDS, and advance tax liability so challans are accurate to the rupee." },
          { question: "Will I get valid government challan receipts?", answer: "Yes. As soon as a payment clears, you receive a government-verified challan receipt that you can download for audit and record-keeping." },
          { question: "How does deadline tracking work?", answer: "Digiway maintains a live calendar of your upcoming filings and sends smart reminders before every GST, TDS, and advance tax due date." },
          { question: "Can I export reports for my auditor?", answer: "Yes. You can generate quarter-wise and year-end compliance reports and export audit-ready summaries in a few clicks." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Never Miss a Tax Deadline Again"
        description="Join thousands of businesses paying GST, TDS, and advance tax on time with Digiway."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to a Tax Expert", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
