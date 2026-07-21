"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import CTABanner from "@/components/page-sections/CTABanner";
import { ArrowRight, Download, Star } from "lucide-react";

const sdks = [
  { name: "Node.js", package: "npm install @digiway/sdk", version: "4.2.1", downloads: "125K+", language: "JavaScript/TypeScript" },
  { name: "Python", package: "pip install digiway", version: "3.8.0", downloads: "98K+", language: "Python" },
  { name: "Java", package: "Maven/Gradle", version: "2.5.3", downloads: "76K+", language: "Java" },
  { name: "PHP", package: "composer require digiway/sdk", version: "3.1.0", downloads: "89K+", language: "PHP" },
  { name: "Go", package: "go get github.com/digiway/sdk", version: "1.4.2", downloads: "34K+", language: "Go" },
  { name: "Ruby", package: "gem install digiway", version: "2.0.1", downloads: "22K+", language: "Ruby" },
  { name: ".NET", package: "NuGet: Digiway.SDK", version: "3.0.0", downloads: "45K+", language: "C#" },
  { name: "React", package: "npm install @digiway/react", version: "1.6.0", downloads: "67K+", language: "JavaScript/TypeScript" },
];

export default function SdksPage() {
  return (
    <main>
      <Header />
      <PageHero title="SDKs & Client Libraries" description="Official SDKs in 8+ languages with auto-generated types, retry logic, and idiomatic interfaces. Install, configure, and start building in minutes." backgroundVariant="blue" badge={{ text: "Developers", variant: "info" }} ctaButtons={{ primary: { text: "View on GitHub", href: "#" }, secondary: { text: "API Docs", href: "/developers/api-docs" } }} />
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sdks.map((sdk, index) => (
              <div key={index} className="p-5 bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[18px] font-bold text-[#111827]">{sdk.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-semibold px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#10B981]">v{sdk.version}</span>
                    <span className="inline-flex items-center gap-1 text-[12px] text-[#6B7280]">
                      <Star className="w-3 h-3 text-amber-400" /> {sdk.downloads}
                    </span>
                  </div>
                </div>
                <p className="text-[12px] text-[#6B7280] mb-2">{sdk.language}</p>
                <code className="block text-[13px] font-mono bg-[#f9fafb] p-3 rounded-lg text-[#0B2A78] overflow-x-auto">{sdk.package}</code>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner heading="Need Help with Integration?" description="Our developer support team and community are here to help you get started." primaryButton={{ text: "Join Community", href: "#" }} secondaryButton={{ text: "View Docs", href: "/developers/api-docs" }} backgroundVariant="gradient" />
      <Footer />
    </main>
  );
}
