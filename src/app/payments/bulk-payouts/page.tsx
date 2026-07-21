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
  Send, Clock, Zap, ShieldCheck, TrendingUp, BarChart3, Layers,
  Wallet, Users, FileText, Landmark,
} from "lucide-react";

export default function BulkPayoutsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Pay Thousands in One Click with"
        titleHighlight="Automated Bulk Payouts"
        description="Disburse funds to thousands of beneficiaries at once over IMPS, NEFT, RTGS and UPI. Upload a file, approve, and let Digiway handle the rest."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Trusted by 12,000+ Businesses", variant: "success" }}
        stats={[
          { icon: Send, label: "Up to 50,000 / Batch" },
          { icon: Clock, label: "Real-Time Transfers" },
          { icon: Zap, label: "99.2% Success Rate" },
          { icon: ShieldCheck, label: "Bank-Grade Security" },
        ]}
        ctaButtons={{ primary: { text: "Start Disbursing Funds", href: "#" } }}
      />

      <FeatureShowcase
        title="Mass Disbursements, Fully Automated"
        subtitle="From payroll to refunds and incentives, move money to any bank account or UPI ID at scale — with complete visibility and control."
        features={[
          { icon: Layers, title: "Bulk File Upload", description: "Upload a single CSV or Excel sheet and process thousands of payouts in one batch.", bullets: ["CSV & Excel support", "Auto validation"] },
          { icon: BarChart3, title: "Live Payout Tracking", description: "Monitor every transfer in real time with granular status for each beneficiary.", bullets: ["Per-transfer status", "Instant webhooks"] },
          { icon: ShieldCheck, title: "Maker-Checker Approvals", description: "Multi-level authorization keeps large disbursements secure and auditable.", bullets: ["Role-based access", "Full audit trail"] },
          { icon: Zap, title: "Smart Retry Engine", description: "Failed transfers are auto-retried and reconciled without any manual effort.", bullets: ["Auto retries", "Instant refunds"] },
        ]}
        chart={{
          title: "Disbursement Volume",
          subtitle: "Total payout value processed daily",
          legend: "Payout Monitoring",
          points: [30, 48, 42, 70, 96, 88, 78, 82],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Cash Flow"
        heading="Move Crores Without Breaking a Sweat"
        body="Whether it's daily gig payouts or month-end incentives, Digiway processes high-volume disbursements with predictable timing and clear reporting on every rupee."
        bullets={[
          "IMPS, NEFT, RTGS & UPI in one flow",
          "Schedule batches for the right settlement window",
          "Real-time balance and utilization insights",
        ]}
        mockup={
          <BarChartCard
            title="Payout Volume"
            period="This Week"
            amount="₹3,42,80,000"
            delta="24%"
            bars={[48, 72, 60, 95, 80, 100, 66]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={Send}
        eyebrow="Batch Processing"
        heading="Every Batch, Tracked to the Last Transfer"
        body="Kick off a batch and watch it complete in real time. Successful, running, and queued transfers are shown at a glance, with instant reconciliation when the batch finishes."
        bullets={[
          "Real-time per-batch progress",
          "Automatic reconciliation on completion",
          "Downloadable settlement reports",
        ]}
        mockup={
          <StatusListCard
            title="Payout Batches"
            badge="Today"
            rows={[
              { title: "Gig Worker Payouts", meta: "8,420 transfers", status: "Done" },
              { title: "Refund Disbursements", meta: "1,150 transfers", status: "Done" },
              { title: "Incentive Batch", meta: "620 / 1,800", status: "Running" },
              { title: "Reseller Commissions", meta: "2,300 transfers", status: "Queued" },
            ]}
            footerLabel="Total disbursed"
            footerValue="₹2.4 Cr today"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Disbursed Today", value: "₹2,42,60,000", delta: "24% vs yesterday", icon: TrendingUp },
              { label: "Beneficiaries Paid", value: "18,940", delta: "12% this week", icon: Users },
              { label: "Success Rate", value: "99.2%", delta: "0.4% this month", icon: Zap },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="From Upload to Paid in Minutes"
        subtitle="A simple, controlled workflow for high-volume disbursements"
        steps={[
          { title: "Upload Beneficiaries", description: "Import a CSV or Excel file with account details, UPI IDs and amounts." },
          { title: "Validate & Approve", description: "Digiway verifies accounts and applies maker-checker approvals before release." },
          { title: "Process the Batch", description: "Funds move over IMPS, NEFT, RTGS or UPI in a single automated run." },
          { title: "Reconcile Instantly", description: "Track every transfer and download settlement reports the moment it's done." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "We pay 9,000 delivery partners every night. Digiway made it a single click instead of a full team's day.", author: "Rohit Sharma", role: "Head of Operations", company: "QuickDrop Logistics", rating: 5 },
          { quote: "The maker-checker flow gave our finance team the control they needed for crore-scale payouts.", author: "Anjali Nair", role: "VP Finance", company: "GigForce", rating: 5 },
          { quote: "Failed transfers auto-retry and reconcile themselves. Our manual follow-ups dropped to almost zero.", author: "Vikram Rao", role: "Finance Controller", company: "MartUp", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "How many payouts can I process in a single batch?", answer: "You can process up to 50,000 transfers in one batch, with no limit on the number of batches per day." },
          { question: "Which transfer modes are supported?", answer: "Bulk payouts support IMPS, NEFT, RTGS and UPI, and Digiway automatically routes each transfer through the optimal channel." },
          { question: "What happens if a transfer fails?", answer: "Failed transfers are automatically retried and, if still unsuccessful, the amount is reversed to your payout balance and reconciled." },
          { question: "Can I control who approves large disbursements?", answer: "Yes, maker-checker workflows with role-based access let you require multi-level approval before any batch is released." },
          { question: "Do you provide settlement and reconciliation reports?", answer: "Every batch generates a downloadable report with per-transfer status, UTR numbers and timestamps for full reconciliation." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Disburse Funds at Scale Today"
        description="Join businesses paying millions of beneficiaries seamlessly with Digiway Bulk Payouts."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
