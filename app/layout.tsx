import SmoothScroll from "@/components/SmoothScroll";
import ScrollHideController from "@/components/ScrollHideController";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Bricolage_Grotesque } from "next/font/google";
import Footer from "@/components/Footer";
import TopBar from "@/components/TopBar";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const brand = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
});
const fontClasses = `${jakarta.className} ${jakarta.variable} ${mono.variable} ${brand.variable}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "StockStory \u2014 Movement & Reason Analyzer",
  description:
    "Track how Indian and US stocks moved today and read the news that explains why. Charts, daily changes and bullish or bearish headlines in one place.",
  openGraph: {
    title: "StockStory \u2014 Movement & Reason Analyzer",
    description:
      "See how Indian and US stocks moved, and the news that explains why.",
    siteName: "StockStory",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StockStory \u2014 Movement & Reason Analyzer",
    description:
      "See how Indian and US stocks moved, and the news that explains why.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={fontClasses}><SmoothScroll />
        <ScrollHideController />
        <TopBar />
        <main className="container">{children}</main>
        <div className="container">
          <Footer />
        </div>
      </body>
    </html>
  );
}

export const viewport = { themeColor: "#E2ECE9" };
