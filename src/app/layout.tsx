import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digiway - India's Complete Financial Platform for Businesses",
  description:
    "Accept payments, make payouts, get credit, and manage your entire financial stack — all from one powerful platform built for modern Indian businesses.",
  keywords: [
    "fintech",
    "payments",
    "UPI",
    "payment gateway",
    "India",
    "business banking",
    "digital payments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}