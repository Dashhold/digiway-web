"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/page-sections/PageHero";
import CTABanner from "@/components/page-sections/CTABanner";
import { CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react";

const services = [
  { name: "Payment API", status: "operational", uptime: "99.99%" },
  { name: "Payout API", status: "operational", uptime: "99.98%" },
  { name: "Webhook Delivery", status: "operational", uptime: "99.95%" },
  { name: "Dashboard", status: "operational", uptime: "99.99%" },
  { name: "UPI Payments", status: "operational", uptime: "99.97%" },
  { name: "NEFT/RTGS", status: "operational", uptime: "99.90%" },
  { name: "Payment Links", status: "operational", uptime: "99.99%" },
  { name: "Bulk Processing", status: "degraded", uptime: "99.50%" },
];

const incidents = [
  { date: "Dec 10, 2025", title: "Bulk Processing - Increased Latency", status: "monitoring", description: "Some bulk payout jobs experiencing 2-3x normal processing time. Team is investigating." },
  { date: "Dec 5, 2025", title: "UPI Payments - Intermittent Failures", status: "resolved", description: "Intermittent UPI payment failures between 2:00 PM and 3:30 PM IST due to NPCI gateway issue. Resolved." },
  { date: "Nov 28, 2025", title: "Scheduled Maintenance - Dashboard", status: "resolved", description: "Planned dashboard maintenance completed successfully. New analytics features deployed." },
];

const statusConfig: Record<string, { icon: typeof CheckCircle; label: string; color: string; bgColor: string }> = {
  operational: { icon: CheckCircle, label: "Operational", color: "text-emerald-600", bgColor: "bg-emerald-50" },
  degraded: { icon: AlertTriangle, label: "Degraded Performance", color: "text-amber-600", bgColor: "bg-amber-50" },
  monitoring: { icon: Clock, label: "Monitoring", color: "text-blue-600", bgColor: "bg-blue-50" },
  resolved: { icon: CheckCircle, label: "Resolved", color: "text-emerald-600", bgColor: "bg-emerald-50" },
  outage: { icon: XCircle, label: "Outage", color: "text-red-600", bgColor: "bg-red-50" },
};

export default function StatusPage() {
  return (
    <main>
      <Header />
      <PageHero title="System Status" description="Real-time status of all Digiway services. We monitor our platform 24/7 to ensure maximum uptime and reliability." backgroundVariant="blue" badge={{ text: "Developers", variant: "info" }} />
      <section className="py-16 md:py-20 bg-[#f9fafb]">
        <div className="max-w-[900px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 mb-4">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span className="text-[14px] font-semibold text-emerald-700">All Systems Operational</span>
            </div>
            <p className="text-[14px] text-[#6B7280]">Last updated: 5 minutes ago · 99.97% uptime over last 30 days</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-10">
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-[18px] font-bold text-[#111827]">Service Status</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {services.map((service, index) => {
                const config = statusConfig[service.status];
                const StatusIcon = config.icon;
                return (
                  <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <StatusIcon className={`w-5 h-5 ${config.color}`} />
                      <span className="text-[14px] font-medium text-[#111827]">{service.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] text-[#6B7280]">{service.uptime} uptime</span>
                      <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${config.bgColor} ${config.color}`}>{config.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-[20px] font-bold text-[#111827] mb-6">Recent Incidents</h2>
            <div className="space-y-4">
              {incidents.map((incident, index) => {
                const config = statusConfig[incident.status];
                const StatusIcon = config.icon;
                return (
                  <div key={index} className="bg-white p-5 rounded-2xl shadow-sm">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-[15px] font-semibold text-[#111827]">{incident.title}</h3>
                      <span className={`inline-flex items-center gap-1 text-[12px] font-semibold px-2.5 py-1 rounded-full ${config.bgColor} ${config.color} whitespace-nowrap`}>
                        <StatusIcon className="w-3.5 h-3.5" /> {config.label}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#6B7280] mb-2">{incident.description}</p>
                    <span className="text-[12px] text-[#9CA3AF]">{incident.date}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <CTABanner heading="Get Status Notifications" description="Subscribe to receive real-time alerts about service disruptions and maintenance windows." primaryButton={{ text: "Subscribe to Alerts", href: "#" }} secondaryButton={{ text: "API Status Endpoint", href: "/developers/api-docs" }} backgroundVariant="gradient" />
      <Footer />
    </main>
  );
}
