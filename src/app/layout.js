import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "AI Patanisho — Smart Agricultural Marketplace",
    template: "%s | AI Patanisho",
  },
  description:
    "AI-powered marketplace connecting farmers and buyers with intelligent pricing, crop grading, and demand forecasting. Fair trade powered by artificial intelligence.",
  keywords: [
    "agriculture",
    "farmers marketplace",
    "AI pricing",
    "crop grading",
    "buy fresh produce",
    "fair trade",
    "global agriculture",
    "farm to table",
    "agricultural marketplace",
  ],
  authors: [{ name: "AI Patanisho Team" }],
  creator: "AI Patanisho",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aipatanisho.vercel.app",
    siteName: "AI Patanisho",
    title: "AI Patanisho — Smart Agricultural Marketplace",
    description:
      "AI-powered marketplace connecting farmers and buyers. Intelligent pricing, crop grading, and demand forecasting.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Patanisho — Smart Agricultural Marketplace",
    description:
      "AI-powered marketplace connecting farmers and buyers. Fair trade powered by artificial intelligence.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="canonical" href="https://aipatanisho.vercel.app" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#16a34a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-full flex flex-col">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
