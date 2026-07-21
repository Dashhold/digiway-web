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
  Zap, Headphones, Home, CreditCard, Bell, CalendarClock,
  Repeat, TrendingUp, ShieldCheck, Award,
} from "lucide-react";

export default function RentalPaymentsPage() {
  return (
    <main>
      <Header />

      <PageHero
        title="Pay Rent On Time with"
        titleHighlight="Effortless Rental Payments"
        description="Pay your monthly rent by credit card, set up auto-pay, and never miss a due date again. Earn rewards on every payment while your landlord gets the money directly in their bank account."
        backgroundVariant="dark"
        layout="centered"
        badge={{ text: "Rent Paid, Rewards Earned", variant: "success" }}
        stats={[
          { icon: CreditCard, label: "Pay Rent via Card" },
          { icon: CalendarClock, label: "Auto-Pay Scheduling" },
          { icon: Bell, label: "Smart Rent Reminders" },
          { icon: Headphones, label: "24/7 Support" },
        ]}
        ctaButtons={{ primary: { text: "Pay Your Rent Now", href: "#" } }}
      />

      <FeatureShowcase
        title="Rent Day, Made Simple"
        subtitle="Everything you need to pay rent on time, earn rewards, and keep a clean payment record — without the monthly hassle."
        features={[
          { icon: CreditCard, title: "Pay by Credit Card", description: "Use your credit card to pay rent even when your landlord only accepts bank transfers.", bullets: ["Card to bank transfer", "Free up monthly cash flow"] },
          { icon: Repeat, title: "Auto-Pay Scheduling", description: "Set it once and your rent goes out on the same date every month, automatically.", bullets: ["Set-and-forget auto-pay", "Cancel anytime"] },
          { icon: Bell, title: "Smart Reminders", description: "Get nudged before your due date so a late fee never catches you off guard.", bullets: ["Due-date reminders", "Missed-payment alerts"] },
          { icon: Award, title: "Earn Rewards", description: "Turn your biggest monthly expense into credit card points and cashback rewards.", bullets: ["Card points on rent", "Cashback offers"] },
        ]}
        chart={{
          title: "Rent Payment History",
          subtitle: "On-time payments across the year",
          legend: "Payment Tracking",
          points: [40, 55, 50, 68, 72, 80, 76, 90],
          footerLabel: "Last 12 Months",
        }}
        backgroundVariant="white"
      />

      <ShowcaseRow
        icon={TrendingUp}
        eyebrow="Rent Overview"
        heading="See Your Rent History at a Glance"
        body="Track every rent payment month over month. Know exactly what you've paid, what's coming up, and keep a clean record you can share with your landlord anytime."
        bullets={[
          "Month-wise rent payment history",
          "Clear record of on-time payments",
          "Downloadable rent receipts",
        ]}
        mockup={
          <BarChartCard
            title="Rent Paid"
            period="This Year"
            amount="₹2,70,000"
            delta="On track"
            bars={[80, 80, 80, 90, 80, 90, 80]}
            labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]}
          />
        }
        mockupPosition="left"
        backgroundVariant="light-gray"
      />

      <ShowcaseRow
        icon={CalendarClock}
        eyebrow="Auto-Pay Status"
        heading="Track Every Rent Payment in Real Time"
        body="Set up auto-pay and let Digiway handle the rest. Watch each month's rent move from scheduled to paid, with reminders and confirmations keeping you fully in the loop."
        bullets={[
          "Real-time status for every payment",
          "Reminders before each due date",
          "Instant confirmation once rent is paid",
        ]}
        mockup={
          <StatusListCard
            title="Rent Schedule"
            badge="This Month"
            rows={[
              { title: "May Rent · 2BHK Koramangala", meta: "₹45,000", status: "Done" },
              { title: "June Rent · Auto-Pay", meta: "₹45,000 · scheduled", status: "Queued" },
              { title: "Maintenance Fee", meta: "₹3,500", status: "Running" },
            ]}
            footerLabel="Next auto-pay"
            footerValue="01 Jun · ₹45,000"
          />
        }
        mockupPosition="right"
        backgroundVariant="white"
      />

      <section className="py-14 md:py-16 bg-[#f0f9ff]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <StatCardsRow
            stats={[
              { label: "Rent Paid YTD", value: "₹2,70,000", delta: "6 months on time", icon: Home },
              { label: "Rewards Earned", value: "₹5,400", delta: "2% cashback", icon: Award },
              { label: "On-Time Rate", value: "100%", delta: "No late fees", icon: ShieldCheck },
            ]}
          />
        </div>
      </section>

      <StepsSection
        title="Pay Rent in Three Steps"
        subtitle="Set it up once and never worry about rent day again"
        steps={[
          { title: "Add Your Rental", description: "Enter your rent amount and your landlord's bank details in a secure one-time setup." },
          { title: "Choose How to Pay", description: "Pay by credit card or bank account, and switch on auto-pay if you'd like it hands-free." },
          { title: "Relax & Earn", description: "Rent reaches your landlord's account on time while you earn rewards on every payment." },
        ]}
        backgroundVariant="white"
      />

      <TestimonialsSection
        testimonials={[
          { quote: "Paying rent on my credit card gives me an extra month of cash flow and reward points too.", author: "Aditya Menon", role: "Product Designer", company: "Bengaluru", rating: 5 },
          { quote: "Auto-pay means I've never paid a late fee since I switched. Rent just takes care of itself.", author: "Kavya Reddy", role: "Marketing Manager", company: "Hyderabad", rating: 5 },
          { quote: "My landlord gets rent directly in his account and I get cashback. Everyone's happy.", author: "Rohan Gupta", role: "Software Engineer", company: "Pune", rating: 5 },
        ]}
        backgroundVariant="light-gray"
      />

      <FAQAccordion
        items={[
          { question: "Can I pay rent with a credit card?", answer: "Yes. You can pay rent using your credit card even if your landlord only accepts bank transfers — Digiway settles the amount directly into their bank account." },
          { question: "How does auto-pay work?", answer: "Set your rent amount and due date once, and Digiway automatically transfers your rent on the same date every month. You can pause or cancel anytime." },
          { question: "Will my landlord need a Digiway account?", answer: "No. Your landlord simply receives the rent in their existing bank account — no app or sign-up required on their end." },
          { question: "Do I earn rewards on rent payments?", answer: "Yes. When you pay by credit card, you earn your card's regular points and cashback on what is usually your largest monthly expense." },
          { question: "What if I forget my due date?", answer: "Digiway sends smart reminders before every due date and alerts you about any missed payment, so you can avoid late fees." },
        ]}
        backgroundVariant="white"
      />

      <CTABanner
        heading="Pay Rent On Time, Every Time"
        description="Join thousands of renters paying on time and earning rewards with Digiway rental payments."
        primaryButton={{ text: "Pay Rent Now", href: "#" }}
        secondaryButton={{ text: "See How It Works", href: "#" }}
        backgroundVariant="gradient"
      />

      <Footer />
    </main>
  );
}
