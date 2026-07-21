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
  Landmark, ShieldCheck, BarChart3, Zap, Headphones,
  TrendingUp, RefreshCw,
} from "lucide-react";

export default function VirtualAccountsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Collect & Reconcile with"
        titleHighlight="Dedicated Virtual Accounts"
        description="Assign a unique virtual account number to every customer, vendor, or invoice. Every inbound transfer maps itself automatically — no more manual matching."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Auto-Reconciliation, Built In", variant: "success" }}
        stats={[
          { icon: Landmark, label: "Unique A/c Per Customer" },
          { icon: Zap, label: "Instant Credit Notifications" },
          { icon: RefreshCw, label: "99% Auto-Reconciled" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Create Virtual Accounts", href: "#" } }}
      />

      <FeatureShowcase
        title="Reconciliation That Runs Itself"
        subtitle="Give each payer a dedicated account number and let every NEFT, RTGS, IMPS, or UPI transfer reconcile automatically the moment it lands."
        features={[
          { icon: Landmark, title: "Unique Account Per Payer", description: "Issue a dedicated virtual account number to every customer, tenant, or invoice for zero-ambiguity collections.", bullets: ["Instant account allocation", "Map to any customer ID"] },
          { icon: RefreshCw, title: "Automatic Reconciliation", description: "Incoming transfers match themselves to the right ledger entry using the virtual account they were paid into.", bullets: ["No manual matching", "Real-time settlement view"] },
          { icon: BarChart3, title: "Live Collection Insights", description: "Track inflows across thousands of virtual accounts with a single, consolidated reporting dashboard.", bullets: ["Per-account inflow trends", "Downloadable statements"] },
          { icon: ShieldCheck, title: "Escrow & Marketplace Ready", description: "Segregate funds for marketplaces and escrow use cases with fully auditable account-level tracking.", bullets: ["Fund segregation", "Audit-friendly trails"] },
        ]}
        chart={{
          title: "Collection Trends",
          subtitle: "Inbound transfers vs auto-reconciled volume",
          legend: "Virtual Account Inflows",
          points: [18, 34, 40, 66, 82, 88, 76, 70],
          footerLabel: "Last 30 Days",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Collections"
        heading="See Every Inbound Rupee in Real Time"
        body="Thousands of payers, one clean view. Track daily collections across all your virtual accounts and watch reconciliation happen the moment funds arrive."
        bullets={[
          "NEFT, RTGS, IMPS & UPI into one account each",
          "Instant credit alerts via webhook & dashboard",
          "Consolidated inflow reporting across accounts",
        ]}
        mockup={
          <BarChartCard
            title="Daily Collections"
            period="This Week"
            amount="₹58,40,000"
            delta="24%"
            bars={[48, 66, 52, 88, 74, 96, 60]}
            labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={RefreshCw}
        eyebrow="Auto-Reconciliation"
        heading="Payments That Match Themselves"
        body="Each transfer carries its own virtual account, so it settles against the right invoice or customer automatically. Your finance team stops chasing statements and starts closing books faster."
        bullets={[
          "Auto-match by virtual account number",
          "Flag exceptions instead of every entry",
          "Cut month-end reconciliation to minutes",
        ]}
        mockup={
          <StatusListCard
            title="Reconciliation Queue"
            badge="Today"
            rows={[
              { title: "Acme Retail — INV-4821", meta: "₹2,40,000 · NEFT", status: "Done" },
              { title: "Orbit Traders — INV-4822", meta: "₹1,15,600 · IMPS", status: "Done" },
              { title: "Nova Foods — INV-4823", meta: "₹86,300 · UPI", status: "Running" },
            ]}
            footerLabel="Auto-reconciled"
            footerValue="99% of inflows"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Collected Today", value: "₹58,40,000", delta: "24% vs avg", icon: TrendingUp },
              { label: "Active Virtual A/cs", value: "12,480", delta: "6% this week", icon: Landmark },
              { label: "Auto-Reconciled", value: "₹2,31,200", delta: "99% match rate", icon: RefreshCw },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Go Live in Three Steps"
        subtitle="Start collecting into virtual accounts in minutes"
        steps={[
          { title: "Activate Virtual Accounts", description: "Complete KYC and enable virtual account issuance on your Digiway dashboard." },
          { title: "Assign Accounts to Payers", description: "Create a unique virtual account for each customer, invoice, or vendor via API or dashboard." },
          { title: "Collect & Auto-Reconcile", description: "Share account details, receive transfers, and watch every payment reconcile itself." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Virtual accounts cut our reconciliation time from two days to under an hour every month.", author: "Priya Nair", role: "Finance Controller", company: "TradeBridge", rating: 5 },
          { quote: "Every customer pays into their own account number — matching is completely hands-off now.", author: "Rohit Sharma", role: "Head of Ops", company: "MarketNest", rating: 5 },
          { quote: "Escrow fund segregation used to be a headache. Now it's just clean, auditable data.", author: "Ananya Rao", role: "Compliance Lead", company: "EscrowPay", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "What is a virtual account?", answer: "A virtual account is a unique, dedicated account number you assign to a customer, vendor, or invoice. Any transfer into it is instantly attributed to that payer for automatic reconciliation." },
          { question: "Which transfer modes are supported?", answer: "Virtual accounts accept NEFT, RTGS, IMPS, and UPI transfers, all crediting into your master account with full payer-level tracking." },
          { question: "How does auto-reconciliation work?", answer: "Because each payer uses a unique virtual account number, incoming funds map automatically to the correct invoice or customer ledger without manual matching." },
          { question: "Are virtual accounts suitable for marketplaces and escrow?", answer: "Yes. You can segregate funds per seller or transaction and maintain fully auditable, account-level trails ideal for marketplaces and escrow flows." },
          { question: "How many virtual accounts can I create?", answer: "There is no practical limit — you can issue thousands of virtual accounts programmatically via API as your customer base grows." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Automate Collections with Virtual Accounts"
        description="Give every payer their own account number and let reconciliation take care of itself with Digiway."
        primaryButton={{ text: "Get Started Free", href: "#" }}
        secondaryButton={{ text: "Talk to Sales", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
