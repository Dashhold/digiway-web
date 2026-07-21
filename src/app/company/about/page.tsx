"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import BenefitsSection from "@/components/page-sections/BenefitsSection";
import TestimonialsSection from "@/components/page-sections/TestimonialsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { Target, Heart, Globe, Users, Lightbulb, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      <Header />
      <PageHero
        title="Building the Future of Payments"
        description="Digiway is on a mission to make digital payments accessible, reliable, and delightful for every business in India. We believe technology should simplify, not complicate."
        backgroundVariant="blue"
        badge={{ text: "Our Story", variant: "info" }}
      />
      <FeatureGrid
        title="Our Core Values"
        subtitle="The principles that guide everything we do"
        features={[
          { icon: Target, title: "Mission-Driven", description: "Every decision we make is guided by our mission to democratize digital payments for businesses of all sizes across India." },
          { icon: Heart, title: "Customer First", description: "We obsess over customer success. Every feature, every support interaction, every pixel is designed with our users in mind." },
          { icon: Lightbulb, title: "Innovation", description: "We push boundaries and challenge the status quo. Our team constantly explores new ways to make payments faster and simpler." },
          { icon: Shield, title: "Trust & Security", description: "Security isn't a feature—it's our foundation. We maintain the highest standards of data protection and compliance." },
          { icon: Users, title: "Collaboration", description: "Great things are built together. We foster a culture of open communication, mutual respect, and shared ownership." },
          { icon: Globe, title: "Inclusive Growth", description: "We build for India's diversity—multiple languages, varied business models, and businesses at every stage of growth." },
        ]}
        columns={3}
        backgroundVariant="light-gray"
      />
      <BenefitsSection
        title="Digiway by the Numbers"
        benefits={[
          { title: "50,000+ Businesses", description: "From startups to enterprises, over 50,000 businesses trust Digiway for their payment infrastructure." },
          { title: "₹15,000 Cr+ Processed", description: "Over ₹15,000 crore in transactions processed through our platform with 99.99% uptime." },
          { title: "200+ Team Members", description: "A talented team of engineers, designers, and payment experts working across India." },
          { title: "4.8/5 Customer Rating", description: "Consistently rated as one of the best payment platforms by our customers on G2 and Capterra." },
        ]}
        layout="grid"
        backgroundVariant="white"
      />
      <TestimonialsSection
        title="What Our Team Says"
        testimonials={[
          { quote: "Working at Digiway means solving real problems that impact millions of businesses. The pace of innovation here is incredible.", author: "Ananya Reddy", role: "Engineering Lead", company: "Digiway", rating: 5 },
          { quote: "The culture here empowers you to take ownership and make an impact. I've grown more in 2 years than in my entire career.", author: "Karthik Menon", role: "Product Manager", company: "Digiway", rating: 5 },
          { quote: "Our customers are at the heart of every decision. It's rewarding to see the direct impact of our work on their success.", author: "Sneha Gupta", role: "Customer Success", company: "Digiway", rating: 5 },
        ]}
        backgroundVariant="light-blue"
      />
      <CTABanner
        heading="Join Us on Our Mission"
        description="We're always looking for talented people who share our passion for building the future of payments."
        primaryButton={{ text: "View Open Positions", href: "/company/careers" }}
        secondaryButton={{ text: "Learn More", href: "#" }}
        backgroundVariant="gradient"
      />
      <Footer />
    </main>
  );
}
