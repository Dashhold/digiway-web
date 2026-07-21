"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import BenefitsSection from "@/components/page-sections/BenefitsSection";
import StepsSection from "@/components/page-sections/StepsSection";
import FAQAccordion from "@/components/page-sections/FAQAccordion";
import CTABanner from "@/components/page-sections/CTABanner";
import { Gift, Users, DollarSign, Share2 } from "lucide-react";

export default function ReferralProgramPage() {
  return (
    <main>
      <Header />
      <PageHero title="Refer & Earn Together" description="Love Digiway? Share it with your network and both you and your referral earn rewards. It's our way of saying thanks for spreading the word." backgroundVariant="emerald" badge={{ text: "Referral Program", variant: "success" }} ctaButtons={{ primary: { text: "Get Your Referral Link", href: "#" }, secondary: { text: "How It Works", href: "#how" } }} />
      <BenefitsSection title="Double Rewards" benefits={[
        { icon: Gift, title: "You Get ₹2,000", description: "Earn ₹2,000 cashback for every business that signs up through your referral and processes their first ₹10,000 in transactions." },
        { icon: Users, title: "They Get ₹1,000", description: "Your referral gets ₹1,000 cashback on their first month's subscription fee—a win-win for everyone." },
        { icon: DollarSign, title: "Unlimited Referrals", description: "There's no cap on how many people you can refer. The more you share, the more you earn." },
        { icon: Share2, title: "Easy Sharing", description: "Share via WhatsApp, email, or social media with one click. We provide pre-written messages and graphics." },
      ]} layout="grid" backgroundVariant="light-gray" />
      <section id="how" className="py-16 md:py-20 bg-white">
        <div className="max-w-[800px] mx-auto px-4 md:px-6 lg:px-10">
          <StepsSection title="How the Referral Program Works" steps={[
            { title: "Get Your Link", description: "Log in to your Digiway dashboard and copy your unique referral link from the Referrals section." },
            { title: "Share with Friends", description: "Send your link to businesses that could benefit from Digiway's payment platform via any channel." },
            { title: "They Sign Up", description: "When your referral clicks the link and creates a Digiway account, they're automatically linked to you." },
            { title: "Both Earn Rewards", description: "Once they process their first ₹10,000, both of you receive cashback directly in your Digiway wallets." },
          ]} backgroundVariant="white" />
        </div>
      </section>
      <FAQAccordion items={[
        { question: "Who can participate in the referral program?", answer: "Any existing Digiway customer with an active account can participate. There are no minimum transaction requirements or account age restrictions." },
        { question: "How is the cashback paid?", answer: "Cashback is credited directly to your Digiway wallet within 7 business days of your referral meeting the qualification criteria. You can withdraw it to your bank account anytime." },
        { question: "Is there a limit on referrals?", answer: "No, there is no limit. You can refer as many businesses as you want and earn rewards for each qualified referral." },
        { question: "What counts as a qualified referral?", answer: "A qualified referral is when the referred business signs up through your link, completes KYC verification, and processes at least ₹10,000 in transactions within 60 days." },
      ]} backgroundVariant="light-gray" />
      <CTABanner heading="Start Referring Today" description="Share Digiway with your network and earn rewards for every successful referral." primaryButton={{ text: "Get Your Referral Link", href: "#" }} backgroundVariant="emerald" />
      <Footer />
    </main>
  );
}
