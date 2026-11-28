import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MoMo Tracker - Expense tracking for MTN MoMo in Rwanda",
    template: "%s | MoMo Tracker",
  },
  description:
    "MoMo Tracker automatically reads your MTN Mobile Money SMS on Android and turns every transaction into a clear, categorized expense record. Built in Rwanda. Join the waitlist for early access.",
  keywords: [
    "MTN Mobile Money expense tracker",
    "MoMo spending tracker Rwanda",
    "mobile money expense tracking app",
    "MTN MoMo Rwanda",
    "personal finance app Rwanda",
    "automatic expense tracker Android",
    "mobile money budgeting",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MoMo Tracker",
    title: "MoMo Tracker - Know where every franc of your Mobile Money goes",
    description:
      "Automatic expense tracking for MTN MoMo users in Rwanda. Your transactions, captured and categorized the moment MTN sends the SMS.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "MoMo Tracker expense tracking app" }],
    locale: "en_RW",
  },
  twitter: {
    card: "summary_large_image",
    title: "MoMo Tracker - Expense tracking for MTN MoMo",
    description:
      "Automatic expense tracking for MTN Mobile Money users in Rwanda. Join the waitlist.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
