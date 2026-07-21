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
  Building2, Clock, Zap, ShieldCheck, TrendingUp, BarChart3, Layers,
  FileText, Users, Landmark, Receipt,
} from "lucide-react";

export default function VendorPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Settle Every Supplier Bill with"
        titleHighlight="Effortless Vendor Payments"
        description="Automate supplier settlements from purchase order to payout. Match invoices, apply approvals and pay vendors on time — every time."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Built for Growing Supply Chains", variant: "success" }}
        stats={[
          { icon: Building2, label: "10,000+ Vendors Managed" },
          { icon: Clock, label: "On-Time Settlements" },
          { icon: Zap, label: "Auto Invoice Matching" },
          { icon: ShieldCheck, label: "TDS Compliant" },
        ]}
        ctaButtons={{ primary: { text: "Automate Vendor Payments", href: "#" } }}
      />

      <FeatureShowcase
        title="Supplier Settlements Without the Spreadsheets"
        subtitle="Bring purchase orders, invoices and approvals into one flow so your vendors are paid accurately and on schedule."
        features={[
          { icon: Receipt, title: "Invoice Matching", description: "Automatically match invoices to purchase orders and flag mismatches before payment.", bullets: ["2-way & 3-way match", "Duplicate detection"] },
          { icon: ShieldCheck, title: "Approval Workflows", description: "Route every payment through the right approvers based on amount and department.", bullets: ["Tiered approvals", "Full audit trail"] },
          { icon: FileText, title: "TDS & GST Handling", description: "Apply the correct TDS deductions and capture GST details for clean compliance.", bullets: ["Auto TDS deduction", "GST-ready records"] },
          { icon: BarChart3, title: "Payable Analytics", description: "See outstanding payables, due dates and vendor spend across your business.", bullets: ["Ageing reports", "Spend insights"] },
        ]}
        chart={{
          title: "Vendor Spend",
          subtitle: "Total supplier settlements over time",
          legend: "Payables Monitoring",
          points: [40, 52, 48, 66, 84, 78, 90, 86],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Payables"
        heading="Full Visibility Into Every Rupee You Owe"
        body="Track supplier spend week over week, understand your payables cycle and never miss a due date. Digiway turns scattered vendor bills into a clear, controllable cash outflow."
        bullets={[
          "Consolidated view of all supplier bills",
          "Due-date reminders and scheduling",
          "Spend breakdown by vendor and category",
        ]}
        mockup={
          <BarChartCard
            title="Vendor Spend"
            period="This Week"
            amount="₹87,40,000"
            delta="16%"
            bars={[60, 74, 52, 88, 70, 96, 58]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={Building2}
        eyebrow="Settlement Runs"
        heading="Pay Every Approved Invoice on Schedule"
        body="Group approved invoices into settlement runs and release them together. Watch each supplier payment complete in real time, with automatic reconciliation and remittance advice."
        bullets={[
          "Batch approved invoices into runs",
          "Real-time settlement status per vendor",
          "Automatic remittance advice to suppliers",
        ]}
        mockup={
          <StatusListCard
            title="Settlement Run"
            badge="Today"
            rows={[
              { title: "Raw Material Suppliers", meta: "142 invoices", status: "Done" },
              { title: "Logistics Partners", meta: "38 invoices", status: "Done" },
              { title: "Packaging Vendors", meta: "24 / 60", status: "Running" },
              { title: "Service Contractors", meta: "51 invoices", status: "Queued" },
            ]}
            footerLabel="Total settled"
            footerValue="₹64.2 L today"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Settled This Month", value: "₹9,84,20,000", delta: "16% vs last month", icon: TrendingUp },
              { label: "Active Vendors", value: "3,420", delta: "8% this quarter", icon: Building2 },
              { label: "On-Time Rate", value: "98.6%", delta: "1.2% this month", icon: Clock },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="From Invoice to Payout, Automated"
        subtitle="A controlled workflow that keeps suppliers paid and compliance clean"
        steps={[
          { title: "Onboard Vendors", description: "Add supplier bank and GST details with a quick, verified onboarding flow." },
          { title: "Capture Invoices", description: "Upload or auto-import invoices and match them against purchase orders." },
          { title: "Approve Payments", description: "Route each invoice through tiered approvals with TDS applied automatically." },
          { title: "Settle & Reconcile", description: "Release settlement runs and reconcile every payout with remittance advice." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Invoice matching alone saved our accounts team days each month. Vendors get paid on time now.", author: "Meera Krishnan", role: "Head of Procurement", company: "Sunrise Foods", rating: 5 },
          { quote: "Automatic TDS and GST capture made our audits painless. Everything reconciles cleanly.", author: "Arjun Desai", role: "Finance Manager", company: "BuildWell Infra", rating: 5 },
          { quote: "Our suppliers trust us more because payments are predictable. That's improved our credit terms.", author: "Pooja Reddy", role: "Founder", company: "Craftly Retail", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Can Digiway match invoices to purchase orders automatically?", answer: "Yes, we support 2-way and 3-way matching between invoices, purchase orders and goods receipts, and flag any mismatches before payment." },
          { question: "How is TDS handled on vendor payments?", answer: "Applicable TDS is deducted automatically based on the vendor category and section, and captured in your records for filing." },
          { question: "Can I set approval limits by amount or team?", answer: "Yes, you can configure tiered approval workflows so payments route to the right approvers based on amount, department or vendor." },
          { question: "Do vendors receive payment confirmation?", answer: "Every settled invoice generates remittance advice that is shared with the supplier, along with UTR details for reconciliation." },
          { question: "Which payment modes are used for supplier settlements?", answer: "Vendor payments are settled over IMPS, NEFT and RTGS, routed automatically based on amount and timing." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Settle Your Suppliers the Smart Way"
        description="Join businesses automating vendor payments end to end with Digiway."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
