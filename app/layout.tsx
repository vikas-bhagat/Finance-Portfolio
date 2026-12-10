import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://finance-portfolio-hazel.vercel.app"
  ),
  title: {
    default: "Vikas Bhagat  -  Finance & Financial Analysis",
    template: "%s | Vikas Bhagat",
  },
  description:
    "PGDM Finance student at Kohinoor Management School, Mumbai, with a BCA background and three internships across financial analysis and data operations. Financial statement analysis, valuation, modelling and data analytics.",
  keywords: [
    "Vikas Bhagat",
    "Finance",
    "Financial Analysis",
    "Financial Modelling",
    "Company Valuation",
    "DCF Valuation",
    "Equity Research",
    "Financial Statement Analysis",
    "Power BI",
    "MS Excel",
    "Data Analytics",
    "PGDM Finance",
    "Mumbai",
  ],
  authors: [{ name: "Vikas Bhagat" }],
  openGraph: {
    type: "website",
    title: "Vikas Bhagat  -  Finance & Financial Analysis",
    description:
      "Finance portfolio of a PGDM Finance student focused on financial analysis, valuation and data analytics.",
    siteName: "Vikas Bhagat Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikas Bhagat  -  Finance & Financial Analysis",
    description:
      "Financial analysis, valuation and modelling  -  with data analytics as a supporting strength.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${mono.variable}`}>
      <body className="noise bg-base-950 font-sans text-slate-200 antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
