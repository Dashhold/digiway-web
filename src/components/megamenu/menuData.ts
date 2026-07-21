import {
  Send,
  Building2,
  FileText,
  Wallet,
  Receipt,
  Home,
  Handshake,
  Network,
  Code2,
  CreditCard,
  Link2,
  Smartphone,
  Landmark,
  QrCode,
  Repeat,
} from "lucide-react";

export interface MenuItem {
  icon: any;
  title: string;
  description: string;
  href: string;
}

export interface MenuColumn {
  title: string;
  items: MenuItem[];
  ctaText: string;
  ctaHref: string;
}

export interface PartnershipDetail {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  icon: any;
  href: string;
}

export interface PartnershipCard {
  icon: any;
  title: string;
  description: string;
  href: string;
  detail: PartnershipDetail;
}

export const megaMenuData: MenuColumn[] = [
  {
    title: "Make Payments",
    ctaText: "Explore All Payments",
    ctaHref: "/payments/bulk-payouts",
    items: [
      {
        icon: Send,
        title: "Bulk Payouts",
        description: "Mass payments in one click",
        href: "/payments/bulk-payouts",
      },
      {
        icon: Building2,
        title: "Vendor Payments",
        description: "Pay vendors instantly",
        href: "/payments/vendor-payments",
      },
      {
        icon: FileText,
        title: "Bill Payments",
        description: "Auto-fetch & pay utility bills",
        href: "/payments/bill-payments",
      },
      {
        icon: Wallet,
        title: "Salary Disbursements",
        description: "Disburse salaries on time",
        href: "/payments/salary-disbursements",
      },
      {
        icon: Receipt,
        title: "Tax Payments",
        description: "Pay & track tax payments",
        href: "/payments/tax-payments",
      },
      {
        icon: FileText,
        title: "Invoicing",
        description: "Digital invoice management",
        href: "/payments/invoicing",
      },
      {
        icon: Home,
        title: "Rental Payments",
        description: "Never miss rent deadlines",
        href: "/payments/rental-payments",
      },
    ],
  },
  {
    title: "Collect Payments",
    ctaText: "Explore All Collections",
    ctaHref: "/payments/payment-gateway",
    items: [
      {
        icon: CreditCard,
        title: "Payment Gateway",
        description: "Accept cards, UPI & wallets",
        href: "/payments/payment-gateway",
      },
      {
        icon: Link2,
        title: "Payment Links",
        description: "Share a link, get paid instantly",
        href: "/payments/payment-links",
      },
      {
        icon: Smartphone,
        title: "UPI Collections",
        description: "Real-time UPI collect requests",
        href: "/payments/upi-collections",
      },
      {
        icon: QrCode,
        title: "QR Code Payments",
        description: "In-store & online QR collections",
        href: "/payments/qr-payments",
      },
      {
        icon: Landmark,
        title: "Virtual Accounts",
        description: "Dedicated accounts for every customer",
        href: "/payments/virtual-accounts",
      },
      {
        icon: Repeat,
        title: "Recurring Payments",
        description: "Automate subscriptions & EMIs",
        href: "/payments/recurring-payments",
      },
    ],
  },
];

export const partnershipsData: PartnershipCard[] = [
  {
    icon: Handshake,
    title: "Channel Partners",
    description: "Resell Digiway & earn commissions",
    href: "/partnerships/channel-partners",
    detail: {
      title: "Channel Partners",
      subtitle: "Grow your revenue with Digiway",
      description:
        "Become a channel partner and earn recurring commissions by reselling Digiway's payment platform. Get full training, marketing support, and competitive commissions.",
      buttonText: "Become a Partner",
      icon: Handshake,
      href: "/partnerships/channel-partners",
    },
  },
  {
    icon: Code2,
    title: "Integration Partners",
    description: "Build payment capabilities",
    href: "/partnerships/integration-partners",
    detail: {
      title: "Integration Partners",
      subtitle: "Embed payments in your platform",
      description:
        "Integrate Digiway's payment APIs into your SaaS, ERP, or marketplace. Pre-built connectors, white-label options, and revenue sharing for every transaction.",
      buttonText: "Start Integration",
      icon: Code2,
      href: "/partnerships/integration-partners",
    },
  },
  {
    icon: Network,
    title: "Affiliates",
    description: "Earn with every referral",
    href: "/partnerships/affiliates",
    detail: {
      title: "Affiliate Program",
      subtitle: "Earn commissions for referrals",
      description:
        "Join Digiway's affiliate program and earn generous commissions by referring businesses. No caps, no limits—just unlimited earning potential with real-time tracking.",
      buttonText: "Join as Affiliate",
      icon: Network,
      href: "/partnerships/affiliates",
    },
  },
  {
    icon: Building2,
    title: "Referral Program",
    description: "Refer & earn together",
    href: "/partnerships/referral-program",
    detail: {
      title: "Referral Program",
      subtitle: "Both you and your referral earn",
      description:
        "Love Digiway? Share it with your network and both you and your referral earn rewards. Simple, transparent, and rewarding for everyone.",
      buttonText: "Get Referral Link",
      icon: Building2,
      href: "/partnerships/referral-program",
    },
  },
];