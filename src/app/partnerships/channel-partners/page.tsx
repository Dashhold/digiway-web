"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import BenefitsSection from "@/components/page-sections/BenefitsSection";
import StepsSection from "@/components/page-sections/StepsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { Handshake, TrendingUp, Users, Award, DollarSign, BarChart3 } from "lucide-react";

export default function ChannelPartnersPage() {
  return (
    <main>
      <Header />
      <PageHero title="Become a Channel Partner" description="Expand your service offerings and earn recurring revenue by reselling Digiway's payment platform. Get full training, marketing support, and competitive commissions." backgroundVariant="emerald" badge={{ text: "Partnership", variant: "success" }} ctaButtons={{ primary: { text: "Apply Now", href: "#" }, secondary: { text: "Partner Portal", href: "#" } }} />
      <FeatureGrid title="Channel Partner Benefits" subtitle="Everything you need to succeed as a Digiway partner" features={[
        { icon: DollarSign, title: "Competitive Commissions", description: "Earn up to 30% recurring commission on every customer you bring to Digiway, with tiered incentives for high performers." },
        { icon: TrendingUp, title: "Recurring Revenue", description: "Build a predictable, growing revenue stream with commissions on monthly subscription fees and transaction volumes." },
        { icon: Users, title: "Dedicated Support", description: "Get a dedicated partner manager, priority technical support, and 24/7 access to our partner helpdesk." },
        { icon: Award, title: "Partner Certifications", description: "Become a certified Digiway partner with training programs, badges, and co-branded marketing materials." },
        { icon: Handshake, title: "Co-Marketing", description: "Joint webinars, events, case studies, and demand generation campaigns to help you close deals faster." },
        { icon: BarChart3, title: "Partner Dashboard", description: "Real-time tracking of referrals, commissions, pipeline, and customer health through your partner portal." },
      ]} columns={3} backgroundVariant="light-gray" />
      <BenefitsSection title="Partner Tiers" benefits={[
        { title: "Silver Partner", description: "Get started with basic commissions, training access, and co-branded collateral. Ideal for agencies exploring payment solutions." },
        { title: "Gold Partner", description: "Higher commission rates, dedicated partner manager, priority support, and quarterly business reviews with our team." },
        { title: "Platinum Partner", description: "Maximum commissions, executive sponsorship, custom integrations, and exclusive access to beta features and roadmaps." },
      ]} layout="grid" backgroundVariant="white" />
      <StepsSection title="How to Become a Channel Partner" steps={[
        { title: "Apply Online", description: "Fill out the partner application form with your company details, target market, and business plan for promoting Digiway." },
        { title: "Review & Approval", description: "Our partnerships team reviews your application within 5 business days and schedules an onboarding call." },
        { title: "Training & Certification", description: "Complete our partner training program covering product knowledge, sales methodology, and technical integration." },
        { title: "Start Selling", description: "Access your partner portal, co-branded materials, and start earning commissions on every customer you refer." },
      ]} backgroundVariant="light-blue" />
      <CTABanner heading="Ready to Partner with Digiway?" description="Join 500+ channel partners earning recurring revenue with India's fastest-growing payment platform." primaryButton={{ text: "Apply Now", href: "#" }} secondaryButton={{ text: "Talk to Partnerships", href: "/company/contact" }} backgroundVariant="emerald" />
      <Footer />
    </main>
  );
}
