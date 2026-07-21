"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

const cardBase =
  "bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(11,42,120,0.08)]";

/* ---------------------- Payment Methods Grid ----------------------- */

interface MethodItem {
  icon: any;
  title: string;
  subtitle: string;
  highlight?: boolean;
}

export function PaymentMethodsGrid({ methods }: { methods: MethodItem[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
      {methods.map((m, i) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className={`rounded-2xl border p-4 transition-all duration-300 ${
              m.highlight
                ? "bg-[#0B2A78] border-[#0B2A78]"
                : "bg-white border-gray-100 shadow-[0_4px_20px_rgba(11,42,120,0.05)] hover:shadow-[0_8px_30px_rgba(11,42,120,0.1)]"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                m.highlight ? "bg-white/15" : "bg-[#10B981]/10"
              }`}
            >
              <Icon className={`w-5 h-5 ${m.highlight ? "text-white" : "text-[#10B981]"}`} strokeWidth={2.2} />
            </div>
            <div className={`text-[13.5px] font-bold ${m.highlight ? "text-white" : "text-[#111827]"}`}>
              {m.title}
            </div>
            <div className={`text-[11px] mt-0.5 ${m.highlight ? "text-white/60" : "text-gray-400"}`}>
              {m.subtitle}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ----------------------- Payment Summary Card ---------------------- */

interface SummaryRow {
  label: string;
  value: string;
}

interface PaymentSummaryCardProps {
  contact?: SummaryRow[];
  details?: SummaryRow[];
  brand?: string;
  total?: string;
  methods?: string[];
  activeMethod?: number;
}

export function PaymentSummaryCard({
  contact = [
    { label: "Mobile", value: "+91 98765 43210" },
    { label: "Email", value: "anisha@gmail.com" },
  ],
  details = [
    { label: "Amount", value: "₹18,500.00" },
    { label: "Convenience Fee", value: "₹92.50" },
    { label: "GST on Fee", value: "₹16.65" },
  ],
  brand = "Digiway",
  total = "₹18,609",
  methods = ["Credit Cards", "Net Banking", "BNPL"],
  activeMethod = 0,
}: PaymentSummaryCardProps) {
  return (
    <div className={`${cardBase} p-5 w-full max-w-[320px] relative`}>
      <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-3">
        <ChevronLeft className="w-3.5 h-3.5" /> Cancel Transaction
      </div>
      <h4 className="text-[15px] font-bold text-[#111827] mb-4">Payment Summary</h4>

      <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-2">Contact Details</div>
      <div className="space-y-1.5 mb-4">
        {contact.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-[11.5px]">
            <span className="text-gray-400">{r.label}</span>
            <span className="text-[#111827] font-medium">{r.value}</span>
          </div>
        ))}
      </div>

      <div className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wider mb-2">Payment Details</div>
      <div className="space-y-1.5 mb-4">
        {details.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-[11.5px]">
            <span className="text-gray-400">{r.label}</span>
            <span className="text-[#111827] font-semibold">{r.value}</span>
          </div>
        ))}
      </div>

      {/* Floating gateway bar */}
      <div className="rounded-xl bg-white shadow-[0_10px_30px_rgba(11,42,120,0.15)] border border-gray-100 p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#10B981] text-white flex items-center justify-center text-[13px] font-bold">₹</span>
            <div>
              <div className="text-[12px] font-bold text-[#111827] leading-none">{brand}</div>
              <div className="text-[9px] text-[#10B981] mt-0.5">Trusted Payment Gateway</div>
            </div>
          </div>
          <span className="text-[14px] font-[800] text-[#111827]">{total}</span>
        </div>
        <div className="text-[9.5px] text-gray-400 mb-1.5">Select Payment Method</div>
        <div className="flex gap-1.5">
          {methods.map((m, i) => (
            <span
              key={m}
              className={`flex-1 text-center text-[9.5px] font-semibold py-1.5 rounded-lg border ${
                i === activeMethod
                  ? "border-[#10B981] text-[#10B981] bg-[#10B981]/5"
                  : "border-gray-200 text-gray-400"
              }`}
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
