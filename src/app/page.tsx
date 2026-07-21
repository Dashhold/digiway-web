import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import PartnersSection from "@/components/PartnersSection";
import SolutionsSection from "@/components/SolutionsSection";
import StatsSection from "@/components/StatsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import NewsSection from "@/components/NewsSection";
import FAQAppSection from "@/components/FAQAppSection";
import Footer from "@/components/Footer";
import AIChatWidget from "@/components/AIChatWidget";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <TrustedBySection />
      <PartnersSection />
      <SolutionsSection />
      <StatsSection />
      <WhyChooseSection />
      <NewsSection />
      <FAQAppSection />
      <Footer />
      <AIChatWidget />
    </main>
  );
}