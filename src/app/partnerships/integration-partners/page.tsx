"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import BenefitsSection from "@/components/page-sections/BenefitsSection";
import StepsSection from "@/components/page-sections/StepsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { Code, Puzzle, Zap, Shield, Building2, ArrowRight } from "lucide-react";

export default function IntegrationPartnersPage() {
  return (
    <main>
      <Header />
      <PageHero title="Build with Digiway" description="Integrate payment capabilities into your platform and create new value for your users. Whether you are a SaaS platform, ERP provider, or marketplace—Digiway APIs make it seamless." backgroundVariant="blue" badge={{ text: "Partnership", variant: "success" }} ctaButtons={{ primary: { text: "Start Integration", href: "#" }, secondary: { text: "View API Docs", href: "/developers/api-docs" } }} />
      <FeatureGrid title="Integration Partner Benefits" subtitle="Why leading platforms choose Digiway" features={[
        { icon: Code, title: "Powerful APIs", description: "RESTful APIs with comprehensive documentation, SDKs in 8+ languages, and sandbox environments for testing." },
        { icon: Puzzle, title: "Pre-built Connectors", description: "Ready-made connectors for Shopify, WooCommerce, Tally, SAP, Zoho, and 50+ popular platforms." },
        { icon: Zap, title: "Quick Onboarding", description: "Go live in as little as 48 hours with our streamlined integration process and dedicated support." },
        { icon: Shield, title: "Shared Compliance", description: "We handle PCI DSS, RBI compliance, and data security so you can focus on building your product." },
        { icon: Building2, title: "White-Label Options", description: "Offer payment capabilities under your own brand with our white-label solutions for enterprise partners." },
        { icon: ArrowRight, title: "Revenue Share", description: "Earn revenue share on every transaction processed through your integration with transparent pricing." },
      ]} columns={3} backgroundVariant="light-gray" />
      <BenefitsSection title="Platform Integration Types" benefits={[
        { title: "SaaS Platforms", description: "Embed payment collection and disbursement capabilities directly into your SaaS product for your users." },
        { title: "ERP & Accounting", description: "Build native payment modules for ERP and accounting software with automated reconciliation." },
        { title: "Marketplaces", description: "Enable split payments, escrow, and multi-vendor settlements for marketplace platforms." },
        { title: "CRM Systems", description: "Add payment links, invoice collection, and subscription management to CRM workflows." },
      ]} layout="grid" backgroundVariant="white" />
      <StepsSection title="Integration Process" steps={[
        { title: "Sign Up & Sandbox Access", description: "Register as an integration partner and get instant access to our sandbox environment with test API keys." },
        { title: "Build & Test", description: "Use our SDKs and documentation to integrate. Our developer support team is available on Slack and Discord." },
        { title: "Certification & Go Live", description: "Complete integration certification and move to production with live API keys and real transactions." },
        { title: "Scale & Earn", description: "Grow your integration usage and earn revenue share as more customers process payments through your platform." },
      ]} backgroundVariant="light-blue" />
      <CTABanner heading="Ready to Integrate?" description="Join 200+ platforms that have built payment capabilities with Digiway APIs." primaryButton={{ text: "Get API Keys", href: "#" }} secondaryButton={{ text: "Talk to Us", href: "/company/contact" }} backgroundVariant="gradient" />
      <Footer />
    </main>
  );
}
