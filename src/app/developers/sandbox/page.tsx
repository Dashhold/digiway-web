"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import FeatureGrid from "@/components/page-sections/FeatureGrid";
import StepsSection from "@/components/page-sections/StepsSection";
import CTABanner from "@/components/page-sections/CTABanner";
import { FlaskConical, Key, RefreshCw, CheckCircle, Bug, Database, Copy, Check } from "lucide-react";
import { useState } from "react";

const testCards = [
  { number: "4111 1111 1111 1111", network: "Visa", result: "Success", color: "emerald" },
  { number: "5241 5241 5241 5241", network: "Mastercard", result: "Success", color: "emerald" },
  { number: "4111 1111 1111 1112", network: "Visa", result: "Failure", color: "red" },
  { number: "4111 1111 1111 1113", network: "Visa", result: "Pending", color: "amber" },
  { number: "4111 1111 1111 1115", network: "Visa", result: "Timeout", color: "red" },
];

const sandboxCodeExamples = [
  {
    lang: "javascript",
    label: "Node.js",
    code: `// Use test key (starts with dg_test_)
const digiway = require('digiway')('dg_test_xxxxxxxxxxxx');

// Create a test payment
const payment = await digiway.payments.create({
  amount: 50000,          // ₹500.00 in paise
  currency: 'INR',
  method: 'card',
  'card[number]': '4111111111111111',  // Test Visa card
  'card[expiry_month]': '12',
  'card[expiry_year]': '2028',
  'card[cvv]': '123',
});

console.log(payment.status);  // "captured" (test mode)`,
  },
  {
    lang: "python",
    label: "Python",
    code: `# Use test key (starts with dg_test_)
import digiway

client = digiway.Client(auth="dg_test_xxxxxxxxxxxx")

# Create a test payment
payment = client.payment.create({
    "amount": 50000,          # ₹500.00 in paise
    "currency": "INR",
    "method": "card",
    "card[number]": "4111111111111111",  # Test Visa card
    "card[expiry_month]": "12",
    "card[expiry_year]": "2028",
    "card[cvv]": "123",
})

print(payment["status"])  # "captured" (test mode)`,
  },
  {
    lang: "curl",
    label: "cURL",
    code: `# Use test key (starts with dg_test_)
curl -X POST https://api.digiway.in/v1/payments \\
  -H "Authorization: Bearer dg_test_xxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 50000,
    "currency": "INR",
    "method": "card",
    "card[number]": "4111111111111111",
    "card[expiry_month]": "12",
    "card[expiry_year]": "2028",
    "card[cvv]": "123"
  }'

# Response: { "id": "pay_test_abc123", "status": "captured" }`,
  },
];

const webhookExample = `// Webhook payload (sent to your endpoint)
{
  "event": "payment.captured",
  "payload": {
    "payment": {
      "id": "pay_test_abc123",
      "amount": 50000,
      "currency": "INR",
      "status": "captured",
      "method": "card",
      "created_at": 1720483200
    }
  },
  "created_at": 1720483200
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

export default function SandboxPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main>
      <Header />
      <PageHero
        title="Test with Confidence"
        description="Use our sandbox environment to test every aspect of your integration before going live. Simulated bank responses, configurable scenarios, and zero-risk testing."
        backgroundVariant="blue"
        badge={{ text: "Developers", variant: "info" }}
        ctaButtons={{ primary: { text: "Get Sandbox Keys", href: "#" }, secondary: { text: "API Docs", href: "/developers/api-docs" } }}
      />

      <FeatureGrid
        title="Sandbox Features"
        subtitle="Everything you need to test thoroughly"
        features={[
          { icon: Key, title: "Test API Keys", description: "Instant access to test API keys with no KYC required. Start testing your integration in minutes." },
          { icon: Database, title: "Simulated Banks", description: "Realistic bank response simulation including success, failure, timeout, and pending scenarios." },
          { icon: RefreshCw, title: "Configurable Scenarios", description: "Control test outcomes by configuring payment success rates, settlement delays, and error codes." },
          { icon: CheckCircle, title: "Full API Parity", description: "Sandbox mirrors production APIs exactly. Code that works in sandbox works in production." },
          { icon: Bug, title: "Debug Tools", description: "Request logs, response inspector, and webhook delivery tracking to debug integration issues." },
          { icon: FlaskConical, title: "Reset & Seed Data", description: "Reset your sandbox to a clean state or seed it with test data for automated testing pipelines." },
        ]}
        columns={3}
        backgroundVariant="light-gray"
      />

      {/* Test Card Numbers */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-10">
            <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">
              Test Card Numbers
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#6B7280] max-w-[600px] mx-auto">
              Use these test cards to simulate different payment scenarios in sandbox mode.
            </p>
          </div>

          <div className="space-y-3">
            {testCards.map((card, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-[#f9fafb] rounded-xl border border-gray-100 hover:border-[#10B981]/20 hover:shadow-sm transition-all group">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`w-10 h-7 rounded-md flex items-center justify-center text-[10px] font-bold text-white ${
                    card.network === "Visa" ? "bg-blue-600" : "bg-orange-500"
                  }`}>
                    {card.network === "Visa" ? "VISA" : "MC"}
                  </div>
                  <code className="text-[14px] font-mono text-[#111827] group-hover:text-[#10B981] transition-colors tracking-wider">{card.number}</code>
                </div>
                <span className={`text-[12px] font-bold px-3 py-1.5 rounded-lg ${
                  card.color === "emerald" ? "bg-emerald-100 text-emerald-700" :
                  card.color === "amber" ? "bg-amber-100 text-amber-700" :
                  "bg-red-100 text-red-700"
                }`}>
                  {card.result}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-[#9CA3AF] text-center">Any future expiry date and any 3-digit CVV will work with these test cards.</p>
        </div>
      </section>

      {/* Sandbox Code Examples */}
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-10">
            <h2 className="text-[28px] md:text-[36px] font-[800] text-[#0B2A78] tracking-tight mb-3">
              Test a Payment
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#6B7280] max-w-[600px] mx-auto">
              Use test API keys (starting with <code className="px-1.5 py-0.5 bg-gray-200 rounded text-[13px] font-mono">dg_test_</code>) to simulate payments.
            </p>
          </div>

          <div className="flex gap-1 mb-4 bg-[#e2e8f0] rounded-xl p-1 inline-flex">
            {sandboxCodeExamples.map((example, index) => (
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

          <CodeBlock code={sandboxCodeExamples[activeTab].code} language={sandboxCodeExamples[activeTab].lang} />

          {/* Webhook example */}
          <div className="mt-8">
            <h3 className="text-[16px] font-bold text-[#111827] mb-3">Webhook Payload</h3>
            <p className="text-[14px] text-[#6B7280] mb-3">When a test payment succeeds, this webhook is sent to your endpoint:</p>
            <CodeBlock code={webhookExample} language="json" />
          </div>
        </div>
      </section>

      <StepsSection
        title="Getting Started with Sandbox"
        steps={[
          { title: "Create Account", description: "Sign up for a free Digiway account. Sandbox access is available immediately—no credit card or KYC needed." },
          { title: "Generate Test Keys", description: "Navigate to the API Keys section in your dashboard and generate your test mode key and secret." },
          { title: "Start Testing", description: "Use test keys with any SDK or direct API calls. Refer to our test card numbers and bank simulation guide." },
        ]}
        backgroundVariant="light-blue"
      />

      <CTABanner
        heading="Ready to Test?"
        description="Get instant access to our sandbox environment and start building."
        primaryButton={{ text: "Get Sandbox Keys", href: "#" }}
        secondaryButton={{ text: "View Test Data Guide", href: "#" }}
        backgroundVariant="gradient"
      />
      <Footer />
    </main>
  );
}