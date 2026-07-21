"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import BenefitsSection from "@/components/page-sections/BenefitsSection";
import StepsSection from "@/components/page-sections/StepsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { Link, DollarSign, BarChart3, Share2, Gift, Users } from "lucide-react";

export default function AffiliatesPage() {
  return (
    <main>
      <Header />
      <PageHero title="Earn with Every Referral" description="Join Digiway's affiliate program and earn generous commissions by referring businesses to our payment platform. No caps, no limits—just unlimited earning potential." backgroundVariant="emerald" badge={{ text: "Affiliate Program", variant: "success" }} ctaButtons={{ primary: { text: "Join as Affiliate", href: "#" }, secondary: { text: "See Commission Rates", href: "#" } }} />
      <FeatureGrid title="Why Join Our Affiliate Program" subtitle="Simple, transparent, and rewarding" features={[
        { icon: DollarSign, title: "High Commissions", description: "Earn up to ₹5,000 per qualified referral plus 15% recurring commission on customer subscription fees for 12 months." },
        { icon: Link, title: "Easy Tracking", description: "Unique referral links and cookies track your referrals for 90 days. See real-time clicks, signups, and conversions." },
        { icon: BarChart3, title: "Real-time Dashboard", description: "Monitor your performance, commissions, and payout history through your personalized affiliate dashboard." },
        { icon: Share2, title: "Marketing Assets", description: "Access banners, email templates, social media content, and landing pages optimized for conversion." },
        { icon: Gift, title: "Bonus Rewards", description: "Monthly bonuses for top performers, milestone rewards, and exclusive access to Digiway events and launches." },
        { icon: Users, title: "No Earning Caps", description: "Refer as many businesses as you want. There are no limits on how much you can earn through our program." },
      ]} columns={3} backgroundVariant="light-gray" />
      <BenefitsSection title="Commission Structure" benefits={[
        { title: "Starter: ₹2,000 per referral", description: "Earn ₹2,000 for each qualified business that signs up and processes their first transaction through your link." },
        { title: "Growth: ₹3,500 + 10% recurring", description: "After 10 referrals, unlock higher per-referral payouts plus 10% recurring commission for 12 months." },
        { title: "Elite: ₹5,000 + 15% recurring", description: "After 25 referrals, enjoy maximum per-referral payouts plus 15% recurring commission for 12 months." },
      ]} layout="grid" backgroundVariant="white" />
      <StepsSection title="How the Affiliate Program Works" steps={[
        { title: "Sign Up", description: "Register for the affiliate program and get your unique referral link and access to marketing assets." },
        { title: "Share & Promote", description: "Share your referral link via blog posts, social media, email newsletters, or word of mouth." },
        { title: "Track Conversions", description: "When someone signs up through your link, you can track their progress in your affiliate dashboard." },
        { title: "Get Paid", description: "Earn commissions on qualified referrals. Payouts are processed monthly via bank transfer or UPI." },
      ]} backgroundVariant="light-blue" />
      <CTABanner heading="Start Earning Today" description="Join 1,000+ affiliates already earning with Digiway's referral program." primaryButton={{ text: "Join Affiliate Program", href: "#" }} secondaryButton={{ text: "FAQ", href: "#" }} backgroundVariant="emerald" />
      <Footer />
    </main>
  );
}
