"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Download } from "lucide-react";

/* ------------------------------------------------------------------ *
 * Reusable UI mockup cards inspired by product dashboard references.
 * All charts are inline SVG — no external charting dependency.
 * Brand tokens: navy #0B2A78, green #10B981.
 * ------------------------------------------------------------------ */

const cardBase =
  "bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(11,42,120,0.08)]";

/* ---------------------------- Line Chart --------------------------- */

interface LineChartCardProps {
  title?: string;
  subtitle?: string;
  legend?: string;
  points?: number[];
  labels?: string[];
  footerLabel?: string;
  tabs?: string[];
  activeTab?: number;
}

function buildLinePath(points: number[], width: number, height: number, pad = 6) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const stepX = (width - pad * 2) / (points.length - 1);
  const coords = points.map((p, i) => {
    const x = pad + i * stepX;
    const y = pad + (height - pad * 2) * (1 - (p - min) / range);
    return [x, y] as const;
  });
  // Smooth-ish path using quadratic midpoints
  let d = `M ${coords[0][0]},${coords[0][1]}`;
  for (let i = 1; i < coords.length; i++) {
    const [px, py] = coords[i - 1];
    const [x, y] = coords[i];
    const cx = (px + x) / 2;
    d += ` Q ${px},${py} ${cx},${(py + y) / 2} T ${x},${y}`;
  }
  return { d, coords };
}

export function LineChartCard({
  title = "Payment Trends",
  subtitle = "Transaction volume vs settlement speed",
  legend = "Financial Monitoring",
  points = [20, 28, 42, 68, 88, 82, 70, 66],
  labels = ["08 AM", "10 AM", "12 PM", "02 PM", "04 PM", "06 PM", "08 PM"],
  footerLabel = "Last 30 Days",
  tabs = ["Day", "Week", "Month"],
  activeTab = 1,
}: LineChartCardProps) {
  const W = 320;
  const H = 150;
  const { d, coords } = buildLinePath(points, W, H);
  const areaPath = `${d} L ${coords[coords.length - 1][0]},${H} L ${coords[0][0]},${H} Z`;
  const peak = coords[4] ?? coords[coords.length - 1];

  return (
    <div className={`${cardBase} p-5 md:p-6 w-full`}>
      <div className="flex items-start justify-between mb-1">
        <div>
          <h4 className="text-[15px] font-bold text-[#111827]">{title}</h4>
          <p className="text-[11.5px] text-gray-400 mt-0.5 max-w-[190px] leading-snug">{subtitle}</p>
        </div>
        <div className="flex items-center gap-0.5 bg-gray-50 rounded-lg p-0.5">
          {tabs.map((t, i) => (
            <span
              key={t}
              className={`text-[10.5px] font-semibold px-2 py-1 rounded-md ${
                i === activeTab ? "bg-white text-[#0B2A78] shadow-sm" : "text-gray-400"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-4 rounded-xl bg-gradient-to-b from-[#10B981]/[0.04] to-transparent p-3">
        <div className="flex justify-end mb-1">
          <span className="inline-flex items-center gap-1.5 bg-white rounded-full px-2.5 py-1 shadow-sm text-[10.5px] font-semibold text-[#111827]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            {legend}
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[130px]" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#lineFill)" />
          <path d={d} fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={peak[0]} cy={peak[1]} r="4.5" fill="#10B981" stroke="#fff" strokeWidth="2" />
        </svg>
        <div className="flex justify-between mt-1 px-1">
          {labels.map((l) => (
            <span key={l} className="text-[8.5px] text-gray-300 font-medium">{l}</span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <button className="inline-flex items-center gap-1.5 bg-[#10B981] text-white text-[11.5px] font-semibold px-3.5 py-2 rounded-full hover:bg-[#059669] transition-colors">
          <Download className="w-3.5 h-3.5" /> Export Report
        </button>
        <span className="inline-flex items-center gap-1 text-[10.5px] text-gray-400">
          <Clock className="w-3 h-3" /> {footerLabel}
        </span>
      </div>
    </div>
  );
}

/* ---------------------------- Bar Chart ---------------------------- */

interface BarChartCardProps {
  title?: string;
  period?: string;
  amount?: string;
  delta?: string;
  bars?: number[];
  labels?: string[];
}

export function BarChartCard({
  title = "Cash Flow",
  period = "This Week",
  amount = "₹42,80,000",
  delta = "18%",
  bars = [55, 78, 45, 92, 70, 100, 62],
  labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
}: BarChartCardProps) {
  return (
    <div className={`${cardBase} p-5 md:p-6 w-full max-w-[360px]`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[13px] font-bold text-[#111827]">{title}</span>
        <span className="text-[11.5px] font-semibold text-[#10B981]">{period}</span>
      </div>
      <div className="flex items-end gap-2 mb-5">
        <span className="text-[24px] md:text-[26px] font-[800] text-[#111827] leading-none">{amount}</span>
        <span className="inline-flex items-center text-[12px] font-semibold text-[#10B981] mb-0.5">
          <ArrowUpRight className="w-3.5 h-3.5" /> {delta}
        </span>
      </div>
      <div className="flex items-end justify-between gap-2 h-[110px]">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#10B981] to-[#34d399]"
          />
        ))}
      </div>
      <div className="flex justify-between mt-2">
        {labels.map((l) => (
          <span key={l} className="text-[9.5px] text-gray-300 font-medium flex-1 text-center">{l}</span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------- Status List ---------------------------- */

interface StatusRow {
  title: string;
  meta: string;
  status: "Done" | "Running" | "Queued" | "Failed";
}

interface StatusListCardProps {
  title?: string;
  badge?: string;
  rows?: StatusRow[];
  footerLabel?: string;
  footerValue?: string;
}

const statusStyles: Record<StatusRow["status"], string> = {
  Done: "bg-[#dcfce7] text-[#059669]",
  Running: "bg-[#fef3c7] text-[#d97706]",
  Queued: "bg-[#e0e7ff] text-[#4f46e5]",
  Failed: "bg-[#fee2e2] text-[#dc2626]",
};

export function StatusListCard({
  title = "Automated Batch",
  badge = "Today",
  rows = [
    { title: "Salary Disbursement", meta: "1,240 transfers", status: "Done" },
    { title: "Vendor Payments", meta: "320 transfers", status: "Done" },
    { title: "Commission Payouts", meta: "85 / 200", status: "Running" },
  ],
  footerLabel = "Time saved",
  footerValue = "~14 hours / week",
}: StatusListCardProps) {
  return (
    <div className={`${cardBase} p-5 md:p-6 w-full max-w-[380px]`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-[14px] font-bold text-[#111827]">{title}</span>
        <span className="text-[10.5px] font-semibold text-[#059669] bg-[#dcfce7] px-2.5 py-1 rounded-full">{badge}</span>
      </div>
      <div className="space-y-2.5">
        {rows.map((row, i) => (
          <motion.div
            key={row.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
            className="flex items-center justify-between bg-[#f9fafb] rounded-xl px-4 py-3"
          >
            <div>
              <div className="text-[13px] font-semibold text-[#111827]">{row.title}</div>
              <div className="text-[11px] text-gray-400 mt-0.5">{row.meta}</div>
            </div>
            <span className={`text-[10.5px] font-semibold px-2.5 py-1 rounded-full ${statusStyles[row.status]}`}>
              {row.status}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <span className="text-[11.5px] text-gray-400">{footerLabel}</span>
        <span className="text-[12.5px] font-bold text-[#10B981]">{footerValue}</span>
      </div>
    </div>
  );
}

/* --------------------------- Stat Cards ---------------------------- */

interface StatItem {
  label: string;
  value: string;
  delta?: string;
  icon?: any;
}

export function StatCardsRow({ stats }: { stats: StatItem[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
      {stats.map((s, i) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className={`${cardBase} p-4`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-gray-400 font-medium">{s.label}</span>
              {Icon && (
                <span className="w-6 h-6 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2.4} />
                </span>
              )}
            </div>
            <div className="text-[19px] font-[800] text-[#111827] leading-none">{s.value}</div>
            {s.delta && (
              <div className="inline-flex items-center text-[11px] font-semibold text-[#10B981] mt-1.5">
                <ArrowUpRight className="w-3 h-3" /> {s.delta}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
