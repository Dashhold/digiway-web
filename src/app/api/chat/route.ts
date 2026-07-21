import { NextRequest, NextResponse } from "next/server";

/* -------------------------------------------------------------------- *
 * Chat API route for the floating homepage assistant.
 *
 * If an OPENAI_API_KEY (or compatible) is configured in the environment,
 * requests are answered by a real LLM using an OpenAI-compatible
 * Chat Completions endpoint. Without a key, the route falls back to a
 * lightweight rule-based responder built on Digiway's own product
 * knowledge, so the widget works out of the box in any environment.
 *
 * No secrets are ever sent to the client — this file only runs on the
 * server (Next.js Route Handler).
 * -------------------------------------------------------------------- */

export const runtime = "nodejs";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY = 12;

const SYSTEM_PROMPT = `You are "Digi", the friendly virtual assistant for Digiway — an Indian fintech platform offering bulk payouts, vendor payments, salary disbursements, bill payments, tax payments, invoicing, rental payments, a payment gateway, payment links, UPI collections, QR payments, virtual accounts, and recurring payments/mandates.

Guidelines:
- Be concise, warm, and helpful. Prefer short paragraphs or bullet points.
- Only answer questions about Digiway's products, payments, fintech concepts, or general help using the platform.
- If asked about pricing, say pricing is customized per business and recommend contacting sales or the "Talk to Sales" button.
- If you don't know something specific to Digiway's internal systems, say so honestly and suggest contacting support.
- Never invent account-specific data (balances, transaction IDs, KYC status).
- Keep responses under 120 words unless the user asks for detail.`;

/* --------------------------- Rule-based fallback --------------------------- */

const KNOWLEDGE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["bulk payout", "mass payment", "bulk payment"],
    answer:
      "Bulk Payouts let you send mass payments to vendors, employees, or customers in one click via UPI, IMPS, NEFT, or RTGS. Learn more on our Bulk Payouts page.",
  },
  {
    keywords: ["vendor payment", "supplier"],
    answer:
      "Vendor Payments automate supplier settlements with invoice matching and approval workflows, so vendors get paid instantly and accurately.",
  },
  {
    keywords: ["salary", "payroll", "disburse"],
    answer:
      "Salary Disbursements let you run payroll for your whole team on schedule, with PF/ESI/TDS handled and instant transfers via IMPS/UPI/NEFT.",
  },
  {
    keywords: ["bill payment", "utility", "recharge", "fastag"],
    answer:
      "Bill Payments cover utility bills, recharges, FASTag, telecom, and GST payments with auto-fetch and scheduled payments.",
  },
  {
    keywords: ["tax", "gst", "tds"],
    answer:
      "Our Tax Payments solution helps you pay and track GST, TDS, and advance tax with auto-calculated challans and deadline reminders.",
  },
  {
    keywords: ["invoice", "invoicing"],
    answer:
      "Invoicing lets you create GST-ready branded invoices, send them by email or WhatsApp with a built-in payment link, and track paid vs pending in real time.",
  },
  {
    keywords: ["rent", "rental"],
    answer:
      "Rental Payments let you pay rent on time (even via credit card), set up auto-pay, and never miss a deadline — with rewards on every payment.",
  },
  {
    keywords: ["gateway", "checkout", "accept payment"],
    answer:
      "Our Payment Gateway lets you accept cards, UPI, net banking, wallets, and BNPL through one integration, with instant settlement options and 99.9% uptime.",
  },
  {
    keywords: ["payment link"],
    answer:
      "Payment Links let you create a shareable link in seconds — no code needed. Share it via WhatsApp, SMS, or email and get paid instantly.",
  },
  {
    keywords: ["upi collect", "upi collection"],
    answer:
      "UPI Collections let you send real-time UPI collect requests and get paid instantly, with UPI Autopay support for recurring collections.",
  },
  {
    keywords: ["qr code", "qr payment"],
    answer:
      "QR Code Payments let you collect in-store or online with dynamic or static QR codes — no POS hardware required.",
  },
  {
    keywords: ["virtual account"],
    answer:
      "Virtual Accounts give every customer a dedicated account number so incoming payments reconcile automatically — great for marketplaces and escrow.",
  },
  {
    keywords: ["recurring", "subscription", "emi", "mandate", "autopay"],
    answer:
      "Recurring Payments automate subscriptions and EMIs using UPI Autopay, e-NACH, and card mandates, with smart retries to reduce failed collections.",
  },
  {
    keywords: ["price", "pricing", "cost", "fee"],
    answer:
      "Pricing is customized based on your business volume and needs. I'd recommend using the \"Talk to Sales\" button on any product page to get a tailored quote.",
  },
  {
    keywords: ["contact", "support", "help", "human", "talk to someone"],
    answer:
      "You can reach our team via the Contact page under Company, or click \"Talk to Sales\" on any product page. I'm also happy to keep helping here!",
  },
  {
    keywords: ["partner", "affiliate", "reseller"],
    answer:
      "Digiway offers Channel Partner, Integration Partner, Affiliate, and Referral programs. Check the Partnerships menu for details on each.",
  },
  {
    keywords: ["developer", "api", "sdk", "integration"],
    answer:
      "Developers can find API docs, SDKs, a sandbox environment, and system status under the Developers menu to integrate Digiway quickly.",
  },
];

function getFallbackAnswer(message: string): string {
  const lower = message.toLowerCase();

  for (const entry of KNOWLEDGE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }

  if (/\b(hi|hello|hey|namaste)\b/.test(lower)) {
    return "Hi there! I'm Digi, Digiway's assistant. Ask me about payouts, collections, invoicing, or any of our payment solutions.";
  }

  if (/\b(thank|thanks)\b/.test(lower)) {
    return "You're welcome! Let me know if there's anything else about Digiway I can help with.";
  }

  return "I can help with questions about Digiway's payment solutions — bulk payouts, vendor payments, salary disbursements, bill & tax payments, invoicing, rental payments, payment gateway, payment links, UPI collections, QR payments, virtual accounts, and recurring payments. Could you tell me a bit more about what you're looking for?";
}

/* ------------------------------ LLM call ------------------------------ */

async function callLLM(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.4,
        max_tokens: 350,
      }),
      // Keep the upstream call bounded so the widget never hangs.
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    const content: string | undefined = data?.choices?.[0]?.message?.content;
    return content?.trim() || null;
  } catch {
    return null;
  }
}

/* ------------------------------- Handler ------------------------------- */

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { message, history } = (body as { message?: unknown; history?: unknown }) || {};

  if (typeof message !== "string" || !message.trim()) {
    return NextResponse.json({ error: "A non-empty 'message' string is required." }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const safeHistory: ChatMessage[] = Array.isArray(history)
    ? history
        .filter(
          (m): m is ChatMessage =>
            m &&
            typeof m === "object" &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string" &&
            m.content.length <= MAX_MESSAGE_LENGTH
        )
        .slice(-MAX_HISTORY)
    : [];

  const messages: ChatMessage[] = [...safeHistory, { role: "user", content: message.trim() }];

  const llmReply = await callLLM(messages);
  const reply = llmReply ?? getFallbackAnswer(message);

  return NextResponse.json({ reply, source: llmReply ? "llm" : "fallback" });
}
