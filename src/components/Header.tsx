"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Building2,
  Newspaper,
  Mail,
  BookOpen,
  HelpCircle,
  Code2,
  Box,
  FlaskConical,
  Activity,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import MegaMenu from "./megamenu/MegaMenu";
import PartnershipsDropdown from "./megamenu/PartnershipsDropdown";
import { partnershipsData } from "./megamenu/menuData";

interface DropdownItem {
  icon: any;
  title: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
  hasPartnershipsDropdown?: boolean;
  items?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Payments",
    hasMegaMenu: true,
  },
  {
    label: "Company",
    hasDropdown: true,
    items: [
      { icon: Building2, title: "About Us", description: "Our mission & values", href: "/company/about" },
      { icon: Newspaper, title: "Press", description: "News & media resources", href: "/company/press" },
      { icon: Mail, title: "Contact", description: "Get in touch with us", href: "/company/contact" },
    ],
  },
  {
    label: "Partnerships",
    hasPartnershipsDropdown: true,
  },
  {
    label: "Resources",
    hasDropdown: true,
    items: [
      { icon: BookOpen, title: "Blog", description: "Insights & articles", href: "/resources/blog" },
      { icon: HelpCircle, title: "Help Center", description: "Support & guides", href: "/resources/help-center" },
    ],
  },
  {
    label: "Developers",
    hasDropdown: true,
    items: [
      { icon: Code2, title: "API Documentation", description: "Complete API reference", href: "/developers/api-docs" },
      { icon: FlaskConical, title: "Sandbox", description: "Test your integration", href: "/developers/sandbox" },
      { icon: Box, title: "SDKs & Libraries", description: "Official client libraries", href: "/developers/sdks" },
      { icon: Activity, title: "System Status", description: "Real-time service status", href: "/developers/status" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const navRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

  const isNavItemActive = (label: string) => {
    const routes: Record<string, string[]> = {
      Payments: ["/payments"],
      Company: ["/company"],
      Partnerships: ["/partnerships"],
      Resources: ["/resources"],
      Developers: ["/developers"],
    };
    const matchPaths = routes[label] || [];
    return matchPaths.some((path) => pathname?.startsWith(path));
  };

  // Cancel any pending close so the menu stays open while the pointer
  // travels between the trigger and the panel (fixes menus disappearing
  // before a user can click an item).
  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  // Schedule closing after a short delay so brief gaps between the trigger
  // and the panel don't immediately dismiss the menu.
  const scheduleClose = () => {
    cancelClose();
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
      setOpenDropdown(null);
    }, 250);
  };

  const openMegaMenu = () => {
    cancelClose();
    setMegaMenuOpen(true);
    setOpenDropdown(null);
  };

  const openDropdownItem = (label: string) => {
    cancelClose();
    setOpenDropdown(label);
    setMegaMenuOpen(false);
  };

  const handleMegaMenuEnter = () => openMegaMenu();
  const handleMegaMenuLeave = () => scheduleClose();
  const handleDropdownEnter = (label: string) => openDropdownItem(label);
  const handleDropdownLeave = () => scheduleClose();

  // Clicking a nav item toggles its menu open/closed, independent of hover,
  // so tapping (touch) or clicking with a mouse both work reliably.
  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (!item.hasMegaMenu && !item.hasDropdown && !item.hasPartnershipsDropdown) return;
    e.preventDefault();
    cancelClose();
    if (item.hasMegaMenu) {
      setMegaMenuOpen((prev) => !prev);
      setOpenDropdown(null);
    } else {
      setOpenDropdown((prev) => (prev === item.label ? null : item.label));
      setMegaMenuOpen(false);
    }
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileOpenDropdown(mobileOpenDropdown === label ? null : label);
  };

  const handleKeyDown = (e: React.KeyboardEvent, item: NavItem) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (item.hasMegaMenu) { cancelClose(); setMegaMenuOpen(!megaMenuOpen); setOpenDropdown(null); }
      else if (item.hasDropdown || item.hasPartnershipsDropdown) { cancelClose(); setOpenDropdown(openDropdown === item.label ? null : item.label); setMegaMenuOpen(false); }
    } else if (e.key === "Escape") { e.preventDefault(); setMegaMenuOpen(false); setOpenDropdown(null); }
  };

  useEffect(() => {
    const handleEscapeKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMegaMenuOpen(false); setOpenDropdown(null); } };
    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [megaMenuOpen, openDropdown]);

  // Close any open menu when clicking outside the header.
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    return () => { cancelClose(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMegaMenuOpen(false);
    setMobileOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-xl border-b border-[#e8ecf4]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-10">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <a href="/" className="flex items-center flex-shrink-0">
              <Image src="/main-logo.png" alt="Digiway" width={110} height={110} className="rounded-xl -my-3" />
            </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            <ul className="flex items-center gap-0.5 list-none m-0 p-0">
              {navItems.map((item, idx) => (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.hasMegaMenu) handleMegaMenuEnter();
                    else if (item.hasDropdown || item.hasPartnershipsDropdown) handleDropdownEnter(item.label);
                  }}
                  onMouseLeave={() => {
                    if (item.hasMegaMenu) handleMegaMenuLeave();
                    else if (item.hasDropdown || item.hasPartnershipsDropdown) handleDropdownLeave();
                  }}
                >
                  <button
                    ref={(el) => { navRefs.current[idx] = el; }}
                    className={`flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 ${
                      isNavItemActive(item.label) ? "text-[#10b981] bg-[#f0fdf4]" : "text-[#4a4a6a] hover:text-[#1a1a2e] hover:bg-[#f0f5ff]"
                    }`}
                    onClick={(e) => handleNavClick(e, item)}
                    onKeyDown={(e) => handleKeyDown(e, item)}
                    aria-expanded={item.hasMegaMenu ? megaMenuOpen : (item.hasDropdown || item.hasPartnershipsDropdown) ? openDropdown === item.label : undefined}
                    aria-haspopup={item.hasMegaMenu || item.hasDropdown || item.hasPartnershipsDropdown ? "true" : undefined}
                    aria-label={`${item.label} menu`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.label || megaMenuOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>

                  {/* Mega Menu (Payments) */}
                  {item.hasMegaMenu && megaMenuOpen && (
                    <AnimatePresence>
                      <div onMouseEnter={handleMegaMenuEnter} onMouseLeave={handleMegaMenuLeave} className="absolute top-full left-0 mt-2 z-50">
                        <MegaMenu isOpen={megaMenuOpen} onEscape={() => { setMegaMenuOpen(false); navRefs.current[0]?.focus(); }} />
                      </div>
                    </AnimatePresence>
                  )}

                  {/* Partnerships Dropdown */}
                  {item.hasPartnershipsDropdown && openDropdown === item.label && (
                    <div onMouseEnter={() => handleDropdownEnter(item.label)} onMouseLeave={handleDropdownLeave}>
                      <PartnershipsDropdown items={partnershipsData} isOpen={openDropdown === item.label} />
                    </div>
                  )}

                  {/* Regular Dropdown */}
                  {item.hasDropdown && openDropdown === item.label && (
                    <AnimatePresence>
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05),0_20px_50px_-12px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.03)] overflow-hidden w-[340px] z-50"
                        onMouseEnter={() => handleDropdownEnter(item.label)}
                        onMouseLeave={handleDropdownLeave}
                        role="menu"
                        aria-label={`${item.label} submenu`}
                      >
                        <div className="px-5 pt-4 pb-2">
                          <h3 className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider">{item.label}</h3>
                        </div>
                        <ul className="px-3 pb-2 list-none m-0">
                          {item.items?.map((subItem, index) => {
                            const Icon = subItem.icon;
                            return (
                              <li key={subItem.title}>
                                <motion.a
                                  href={subItem.href}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.15, delay: index * 0.03 }}
                                  className="group flex items-center gap-3.5 px-3 py-2.5 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50/80 hover:to-transparent transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-emerald-50/80"
                                  onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); setOpenDropdown(null); navRefs.current[idx]?.focus(); } }}
                                  tabIndex={0}
                                  role="menuitem"
                                >
                                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center transition-all duration-200 group-hover:from-emerald-100 group-hover:to-emerald-50 group-hover:shadow-sm">
                                    <Icon className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors duration-200" strokeWidth={2} aria-hidden="true" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-[13.5px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-200 leading-tight mb-0.5">{subItem.title}</div>
                                    <div className="text-[11.5px] text-gray-500 leading-snug group-hover:text-gray-600 transition-colors">{subItem.description}</div>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
                                </motion.a>
                              </li>
                            );
                          })}
                        </ul>
                        <div className="border-t border-gray-100 px-5 py-3">
                          <a href="#" className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600 hover:text-emerald-700 transition-colors group">
                            View all {item.label.toLowerCase()} <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </a>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="#" className="px-6 py-2.5 text-[13px] font-semibold text-[#1e3a8a] bg-white border-2 border-[#cbd5e1] rounded-xl hover:border-[#94a3b8] transition-colors">
              Login
            </a>
            <button className="px-6 py-2.5 text-[13px] font-semibold text-white bg-[#1e3a8a] rounded-xl hover:bg-[#1e40af] transition-colors shadow-md">
              Sign Up
            </button>
          </div>

          {/* Mobile Right Side: Hamburger Only */}
          <div className="flex lg:hidden items-center">
            <button 
              className="p-2 text-[#4a4a6a] hover:bg-gray-100 rounded-lg transition-colors" 
              onClick={() => setMobileOpen(!mobileOpen)} 
              aria-label="Toggle menu" 
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Full Screen Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 top-14 z-[999] bg-white overflow-y-auto"
          style={{ 
            position: 'fixed',
            top: '56px',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'white',
            zIndex: 999
          }}
        >
          <div className="min-h-full flex flex-col pb-safe">
            {/* Scrollable Navigation Area */}
            <div className="flex-1 overflow-y-auto px-4 py-6">
              <div className="space-y-2">
                {/* Navigation Items */}
                {navItems.map((item) => (
                  <div key={item.label} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                    <button
                      onClick={() => toggleMobileDropdown(item.label)}
                      className={`w-full flex items-center justify-between px-4 py-3.5 text-base font-semibold rounded-xl transition-all duration-200 ${
                        isNavItemActive(item.label) 
                          ? "text-emerald-600 bg-emerald-50" 
                          : "text-gray-900 bg-gray-50 hover:bg-gray-100 active:bg-gray-200"
                      }`}
                      aria-expanded={mobileOpenDropdown === item.label}
                    >
                      <span className="font-semibold">{item.label}</span>
                      <ChevronDown 
                        className={`w-5 h-5 transition-transform duration-300 ${
                          mobileOpenDropdown === item.label ? "rotate-180 text-emerald-600" : "text-gray-400"
                        }`} 
                      />
                    </button>

                    {mobileOpenDropdown === item.label && (
                      <div className="mt-2 space-y-1 animate-in slide-in-from-top-2 duration-200">
                        {/* Partnerships Mobile */}
                        {item.hasPartnershipsDropdown && (
                          <>
                            {partnershipsData.map((partnership) => {
                              const Icon = partnership.icon;
                              return (
                                <a 
                                  key={partnership.title} 
                                  href={partnership.href} 
                                  className="flex items-start gap-3 px-4 py-3 rounded-lg hover:bg-emerald-50 active:bg-emerald-100 transition-all duration-200"
                                >
                                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-emerald-600" strokeWidth={2.5} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-gray-900 leading-tight mb-0.5">{partnership.title}</div>
                                    <div className="text-xs text-gray-500 leading-snug">{partnership.description}</div>
                                  </div>
                                </a>
                              );
                            })}
                          </>
                        )}

                        {/* Regular Dropdown Mobile */}
                        {item.hasDropdown && item.items && (
                          <>
                            {item.items.map((subItem) => {
                              const Icon = subItem.icon;
                              return (
                                <a 
                                  key={subItem.title} 
                                  href={subItem.href} 
                                  className="flex items-start gap-3 px-4 py-3 rounded-lg hover:bg-emerald-50 active:bg-emerald-100 transition-all duration-200"
                                >
                                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center">
                                    <Icon className="w-5 h-5 text-emerald-600" strokeWidth={2.5} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-gray-900 leading-tight mb-0.5">{subItem.title}</div>
                                    <div className="text-xs text-gray-500 leading-snug">{subItem.description}</div>
                                  </div>
                                </a>
                              );
                            })}
                          </>
                        )}

                        {/* Mega Menu Mobile (Payments) */}
                        {item.hasMegaMenu && (
                          <div className="space-y-4">
                            <div>
                              <div className="px-2 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Make Payments</div>
                              <div className="grid grid-cols-2 gap-2 px-2">
                                <a href="/payments/bulk-payouts" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Bulk Payouts</span>
                                </a>
                                <a href="/payments/vendor-payments" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Vendor Payments</span>
                                </a>
                                <a href="/payments/bill-payments" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Bill Payments</span>
                                </a>
                                <a href="/payments/salary-disbursements" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Salary Disbursements</span>
                                </a>
                                <a href="/payments/tax-payments" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Tax Payments</span>
                                </a>
                                <a href="/payments/invoicing" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Invoicing</span>
                                </a>
                                <a href="/payments/rental-payments" className="col-span-2 flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Rental Payments</span>
                                </a>
                              </div>
                            </div>
                            <div>
                              <div className="px-2 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Collect Payments</div>
                              <div className="grid grid-cols-2 gap-2 px-2">
                                <a href="/payments/payment-gateway" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Payment Gateway</span>
                                </a>
                                <a href="/payments/payment-links" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Payment Links</span>
                                </a>
                                <a href="/payments/upi-collections" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">UPI Collections</span>
                                </a>
                                <a href="/payments/qr-payments" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">QR Payments</span>
                                </a>
                                <a href="/payments/virtual-accounts" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Virtual Accounts</span>
                                </a>
                                <a href="/payments/recurring-payments" className="flex items-center justify-center px-3 py-3 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-emerald-50 hover:to-emerald-100 active:scale-95 transition-all duration-200 shadow-sm">
                                  <span className="text-sm font-medium text-gray-700 text-center leading-tight">Recurring Payments</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Fixed Bottom Actions */}
            <div className="flex-shrink-0 px-4 py-4 border-t border-gray-200 bg-white/95 backdrop-blur-sm space-y-3 safe-bottom">
              <a 
                href="#" 
                className="block w-full px-5 py-3.5 text-center text-sm font-bold text-[#1e3a8a] bg-white border-2 border-[#1e3a8a] rounded-xl hover:bg-[#1e3a8a] hover:text-white active:scale-98 transition-all duration-200 shadow-sm"
              >
                Login
              </a>
              <button 
                className="w-full px-5 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] rounded-xl hover:from-[#1e40af] hover:to-[#1e3a8a] active:scale-98 transition-all duration-200 shadow-lg"
              >
                Sign Up Free
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}