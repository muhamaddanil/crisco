import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Crisco Gateway | Modern Payment Infrastructure",
  description:
    "The modern standard for online payments. Accept funds, send payouts, and manage your financial operations with absolute confidence.",
  keywords: [
    "payment gateway",
    "online payments",
    "payment processing",
    "fintech",
    "Crisco",
  ],
  authors: [{ name: "Crisco Gateway" }],
  openGraph: {
    title: "Crisco Gateway | Modern Payment Infrastructure",
    description:
      "Upgrade your checkout experience effortlessly. The modern standard for online payments.",
    type: "website",
    siteName: "Crisco Gateway",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crisco Gateway | Modern Payment Infrastructure",
    description:
      "Upgrade your checkout experience effortlessly. The modern standard for online payments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-dm-sans)]">
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
