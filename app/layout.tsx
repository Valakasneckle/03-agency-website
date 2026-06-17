import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VectorForge Studio — AI-Powered Software Development Agency",
    template: "%s | VectorForge Studio",
  },
  description:
    "We build AI-powered web products that scale. Specializing in AI SaaS, marketplace platforms, CRM systems, and full-stack web applications.",
  keywords: [
    "software development agency",
    "AI SaaS development",
    "Next.js agency",
    "full-stack development",
    "marketplace development",
    "CRM development",
  ],
  authors: [{ name: "VectorForge Studio" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://agency-website-tan-omega.vercel.app/",
    siteName: "VectorForge Studio",
    title: "VectorForge Studio — AI-Powered Software Development Agency",
    description:
      "We build AI-powered web products that scale. Specializing in AI SaaS, marketplace platforms, CRM systems, and full-stack web applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VectorForge Studio",
    description: "We build AI-powered web products that scale.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-zinc-950 text-zinc-100 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
