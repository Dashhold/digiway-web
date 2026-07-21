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
  Users, Clock, Zap, ShieldCheck, TrendingUp, BarChart3, Layers,
  Wallet, CalendarClock, FileText, Landmark,
} from "lucide-react";

export default function SalaryDisbursementsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Run Payroll in Minutes with"
        titleHighlight="Automated Salary Disbursements"
        description="Pay your entire team on time with a single approval. Digiway handles net-pay transfers, payslips and compliance so payday is always stress-free."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Loved by HR & Finance Teams", variant: "success" }}
        stats={[
          { icon: Users, label: "1 to 50,000 Employees" },
          { icon: Clock, label: "Same-Day Credit" },
          { icon: Zap, label: "One-Click Payroll" },
          { icon: ShieldCheck, label: "Fully Compliant" },
        ]}
        ctaButtons={{ primary: { text: "Run Payroll Now", href: "#" } }}
      />

      <FeatureShowcase
        title="Payday, Simplified for Everyone"
        subtitle="From startups to large workforces, disburse accurate salaries on schedule while staying compliant with PF, ESI and TDS."
        features={[
          { icon: CalendarClock, title: "Scheduled Payroll", description: "Set a payday once and let salaries disburse automatically every cycle.", bullets: ["Recurring schedules", "Holiday-aware timing"] },
          { icon: FileText, title: "Payslips & Compliance", description: "Auto-generate payslips and apply PF, ESI and TDS with every run.", bullets: ["Instant payslips", "Statutory deductions"] },
          { icon: ShieldCheck, title: "Secure Approvals", description: "Protect payroll with maker-checker approvals and role-based access.", bullets: ["Multi-level sign-off", "Full audit trail"] },
          { icon: BarChart3, title: "Payroll Insights", description: "Track salary spend, headcount cost and disbursement history at a glance.", bullets: ["Cost breakdown", "Cycle-over-cycle trends"] },
        ]}
        chart={{
          title: "Payroll Spend",
          subtitle: "Monthly net salary disbursed",
          legend: "Payroll Monitoring",
          points: [50, 54, 58, 62, 70, 76, 84, 90],
          footerLabel: "Last 8 Cycles",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Payroll Cost"
        heading="Understand Your Salary Spend at a Glance"
        body="See how payroll trends across the week and month as your team grows. Digiway gives finance a clear picture of net-pay outflow so budgeting is never a guess."
        bullets={[
          "Net-pay outflow across every cycle",
          "Department and location breakdowns",
          "Forecast payroll cost as you scale",
        ]}
        mockup={
          <BarChartCard
            title="Payroll Spend"
            period="This Cycle"
            amount="₹1,24,60,000"
            delta="9%"
            bars={[70, 72, 68, 90, 78, 96, 74]}
            labels={["W1", "W2", "W3", "W4", "W5", "W6", "W7"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={Users}
        eyebrow="Payroll Run"
        heading="Every Employee Paid, Every Payday"
        body="Approve once and watch each department's salaries credit in real time. Digiway tracks every transfer, generates payslips and reconciles the full run automatically."
        bullets={[
          "Real-time credit status per team",
          "Automatic payslip generation",
          "Instant reconciliation after payday",
        ]}
        mockup={
          <StatusListCard
            title="March Payroll Run"
            badge="Payday"
            rows={[
              { title: "Engineering Team", meta: "420 employees", status: "Done" },
              { title: "Sales & Support", meta: "610 employees", status: "Done" },
              { title: "Operations", meta: "180 / 340", status: "Running" },
              { title: "Contract Staff", meta: "220 employees", status: "Queued" },
            ]}
            footerLabel="Total disbursed"
            footerValue="₹1.24 Cr this cycle"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Salaries Disbursed", value: "₹1,24,60,000", delta: "9% vs last cycle", icon: Wallet },
              { label: "Employees Paid", value: "1,590", delta: "6% this quarter", icon: Users },
              { label: "On-Time Payday Rate", value: "100%", delta: "12 cycles running", icon: Clock },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Payroll in Four Simple Steps"
        subtitle="Set it up once and disburse accurate salaries every month"
        steps={[
          { title: "Add Your Team", description: "Import employees with salary structures, bank details and statutory info." },
          { title: "Review the Run", description: "Digiway calculates net pay with PF, ESI and TDS applied automatically." },
          { title: "Approve Payroll", description: "Sign off through maker-checker approvals to release the disbursement." },
          { title: "Pay & Share Payslips", description: "Salaries credit on payday and payslips are shared with every employee." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Payroll used to take our HR team two full days. With Digiway it's one approval and we're done.", author: "Sneha Kulkarni", role: "HR Head", company: "Brightpath Tech", rating: 5 },
          { quote: "PF, ESI and TDS are calculated correctly every single time. Our compliance stress is gone.", author: "Rahul Menon", role: "Finance Lead", company: "NovaWorks", rating: 5 },
          { quote: "Employees get their salary and payslip on the dot. It's done wonders for team morale.", author: "Divya Suresh", role: "People Operations", company: "Kite Studios", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Does Digiway handle PF, ESI and TDS?", answer: "Yes, statutory deductions like PF, ESI and TDS are calculated and applied automatically on every payroll run." },
          { question: "How quickly do salaries reach employees?", answer: "Salaries are credited the same day for eligible accounts, with real-time transfers over IMPS and NEFT." },
          { question: "Can I schedule payroll to run automatically?", answer: "Yes, you can set a recurring payday and Digiway will prepare each cycle, holiday-aware, for your approval." },
          { question: "Are payslips generated automatically?", answer: "Every run auto-generates itemized payslips that are shared securely with each employee." },
          { question: "How is payroll kept secure?", answer: "Payroll is protected by maker-checker approvals, role-based access and a complete audit trail for every disbursement." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Make Every Payday Effortless"
        description="Join teams running accurate, on-time payroll with Digiway Salary Disbursements."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
