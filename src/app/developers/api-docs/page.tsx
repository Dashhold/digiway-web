"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import StepsSection from "@/components/page-sections/StepsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { Code, Zap, Shield, Webhook, Terminal, BookOpen, Copy, Check } from "lucide-react";
import { useState } from "react";

const endpoints = [
  { method: "POST", path: "/v1/payments", description: "Create a payment" },
  { method: "GET", path: "/v1/payments/:id", description: "Fetch payment details" },
  { method: "POST", path: "/v1/refunds", description: "Initiate a refund" },
  { method: "POST", path: "/v1/payouts", description: "Create a payout" },
  { method: "GET", path: "/v1/settlements", description: "List settlements" },
  { method: "POST", path: "/v1/payment-links", description: "Create payment link" },
];

const codeExamples = [
  {
    lang: "curl",
    label: "cURL",
    code: `curl -X POST https://api.digiway.in/v1/payments \\
  -H "Authorization: Bearer dg_live_xxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 50000,
    "currency": "INR",
    "receipt": "order_receipt_001",
    "notes": {
      "customer_name": "Rahul Sharma",
      "order_id": "ORD-2026-001"
    }
  }'`,
  },
  {
    lang: "javascript",
    label: "Node.js",
    code: `const digiway = require('digiway')('dg_live_xxxxxxxxxxxx');

const payment = await digiway.payments.create({
  amount: 50000,        // ₹500.00 in paise
  currency: 'INR',
  receipt: 'order_receipt_001',
  notes: {
    customer_name: 'Rahul Sharma',
    order_id: 'ORD-2026-001'
  }
});

console.log(payment.id);          // "pay_1a2b3c4d5e6f"
console.log(payment.status);      // "created"
console.log(payment.amount);      // 50000`,
  },
  {
    lang: "python",
    label: "Python",
    code: `import digiway

client = digiway.Client(auth="dg_live_xxxxxxxxxxxx")

payment = client.payment.create({
    "amount": 50000,        # ₹500.00 in paise
    "currency": "INR",
    "receipt": "order_receipt_001",
    "notes": {
        "customer_name": "Rahul Sharma",
        "order_id": "ORD-2026-001"
    }
})

print(payment["id"])          # "pay_1a2b3c4d5e6f"
print(payment["status"])      # "created"
print(payment["amount"])      # 50000`,
  },
  {
    lang: "java",
    label: "Java",
    code: `import com.digiway.DigiwayClient;
import com.digiway.model.Payment;

DigiwayClient client = new DigiwayClient("dg_live_xxxxxxxxxxxx");

Payment payment = client.payments.create(
    Payment.builder()
        .amount(50000)        // ₹500.00 in paise
        .currency("INR")
        .receipt("order_receipt_001")
        .note("customer_name", "Rahul Sharma")
        .note("order_id", "ORD-2026-001")
        .build()
);

System.out.println(payment.getId());       // "pay_1a2b3c4d5e6f"
System.out.println(payment.getStatus());   // "created"`,
  },
];

const responseExample = `{
  "id": "pay_1a2b3c4d5e6f",
  "entity": "payment",
  "amount": 50000,
  "currency": "INR",
  "status": "created",
  "method": null,
  "receipt": "order_receipt_001",
  "created_at": 1720483200,
  "notes": {
    "customer_name": "Rahul Sharma",
    "order_id": "ORD-2026-001"
  }
}`;

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden bg-[#0d1117] border border-[#30363d]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#161b22] border-b border-[#30363d]">
        <span className="text-[11px] font-semibold text-[#8b949e] uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[#8b949e] hover:text-white rounded-md hover:bg-[#30363d] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto text-[13px] leading-relaxed">
        <code className="text-[#c9d1d9] font-mono">{code}</code>
      </pre>
    </div>
  );
}

export default function ApiDocsPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main>
      <Header />
      <PageHero
        title="API Documentation"
        description="Everything you need to integrate Digiway's payment APIs. RESTful endpoints, SDKs in 8+ languages, and detailed guides to get you going fast."
        backgroundVariant="blue"
        badge={{ text: "Developers", variant: "info" }}
        ctaButtons={{ primary: { text: "Get API Keys", href: "#" }, secondary: { text: "Quick Start Guide", href: "#" } }}
      />

      <FeatureGrid
        title="Developer Experience"
        subtitle="Built by developers, for developers"
        features={[
          { icon: Code, title: "RESTful APIs", description: "Clean, well-documented REST APIs with consistent response formats, pagination, and error handling." },
          { icon: Terminal, title: "SDKs in 8+ Languages", description: "Official SDKs for Node.js, Python, Java, PHP, Go, Ruby, .NET, and more with auto-generated types." },
          { icon: Webhook, title: "Real-time Webhooks", description: "Configurable webhooks for payment events, settlement notifications, and dispute alerts with retry logic." },
          { icon: Zap, title: "Sandbox Environment", description: "Full sandbox with test API keys, simulated bank responses, and pre-configured test scenarios." },
          { icon: Shield, title: "OAuth 2.0 & API Keys", description: "Secure authentication with API keys for server-side and OAuth 2.0 for platform integrations." },
          { icon: BookOpen, title: "OpenAPI Spec", description: "Complete OpenAPI 3.0 specification downloadable for code generation and API testing tools." },
        ]}
        columns={3}
        backgroundVariant="light-gray"
      />

      {/* Code Examples Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-10">
            <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">
              Create a Payment
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#6B7280] max-w-[600px] mx-auto">
              Get started with a single API call. Create payments in your preferred language.
            </p>
          </div>

          {/* Language tabs */}
          <div className="flex gap-1 mb-4 bg-[#f1f5f9] rounded-xl p-1 inline-flex">
            {codeExamples.map((example, index) => (
              <button
                key={example.lang}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 text-[13px] font-semibold rounded-lg transition-all duration-200 ${
                  activeTab === index
                    ? "bg-white text-[#0B2A78] shadow-sm"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {example.label}
              </button>
            ))}
          </div>

          <CodeBlock code={codeExamples[activeTab].code} language={codeExamples[activeTab].lang} />

          {/* Response example */}
          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-[#111827] mb-3">Response</h3>
            <CodeBlock code={responseExample} language="json" />
          </div>
        </div>
      </section>

      {/* Core Endpoints */}
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-10">
          <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-10 text-center">Core Endpoints</h2>
          <div className="space-y-3">
            {endpoints.map((ep, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-xl hover:bg-[#f0f9ff] transition-colors cursor-pointer group shadow-sm hover:shadow-md border border-transparent hover:border-[#10B981]/20">
                <span className={`text-[12px] font-bold px-3 py-1.5 rounded-lg ${ep.method === "GET" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"}`}>
                  {ep.method}
                </span>
                <code className="text-[14px] font-mono text-[#111827] group-hover:text-[#10B981] transition-colors">{ep.path}</code>
                <span className="text-[13px] text-[#6B7280] ml-auto hidden sm:block">{ep.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StepsSection
        title="Quick Start in 3 Steps"
        steps={[
          { title: "Get Your API Keys", description: "Sign up and generate your test API keys from the dashboard. No credit card required for sandbox access." },
          { title: "Make Your First API Call", description: "Use our quick-start guide to create your first payment in under 5 minutes with any of our SDKs." },
          { title: "Go Live", description: "Complete integration testing in sandbox, submit your go-live request, and swap to production API keys." },
        ]}
        backgroundVariant="light-blue"
      />

      <CTABanner
        heading="Start Building Today"
        description="Join 2,000+ developers building on Digiway's payment infrastructure."
        primaryButton={{ text: "Get API Keys", href: "#" }}
        secondaryButton={{ text: "Join Developer Community", href: "#" }}
        backgroundVariant="gradient"
      />
      <Footer />
    </main>
  );
}