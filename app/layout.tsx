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
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://vikas-bhagat.vercel.app"
  ),
  title: {
    default: "Vikas Bhagat — Finance × Data × Technology",
    template: "%s | Vikas Bhagat",
  },
  description:
    "PGDM Finance student with a BCA background — turning data into insights and insights into better business decisions. Projects in AI stock analysis, Power BI and Tableau.",
  keywords: [
    "Vikas Bhagat",
    "Finance",
    "Data Analytics",
    "Business Analysis",
    "Power BI",
    "Tableau",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Vikas Bhagat" }],
  openGraph: {
    type: "website",
    title: "Vikas Bhagat — Finance × Data × Technology",
    description:
      "Premium interactive portfolio of a PGDM Finance student blending finance, data analytics and technology.",
    siteName: "Vikas Bhagat Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikas Bhagat — Finance × Data × Technology",
    description:
      "Turning Data into Insights and Insights into Better Business Decisions.",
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
