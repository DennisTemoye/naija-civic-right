import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://naijacivic.ng'),
  title: {
    default: "NaijaCivic - Know Your Rights, Stay Stress-Free on Nigerian Roads",
    template: "%s | NaijaCivic"
  },
  description: "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately. Built for Nigerians.",
  keywords: [
    "Nigeria civic rights",
    "Nigerian road documents",
    "PAYE tax calculator Nigeria",
    "FRSC documents required",
    "VIO documents",
    "Police road stop Nigeria",
    "Nigerian tax calculator 2025",
    "Nigerian tax calculator 2026",
    "Know your rights Nigeria",
    "Road safety Nigeria",
    "Tax calculation Nigeria",
    "Personal income tax Nigeria"
  ],
  authors: [{ name: "NaijaCivic Team" }],
  creator: "NaijaCivic",
  publisher: "NaijaCivic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://naijacivic.ng",
    siteName: "NaijaCivic",
    title: "NaijaCivic - Know Your Rights, Stay Stress-Free on Nigerian Roads",
    description: "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately. Built for Nigerians.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NaijaCivic - Know Your Rights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NaijaCivic - Know Your Rights, Stay Stress-Free on Nigerian Roads",
    description: "The all-in-one civic tool to help you handle road stops calmly, verify documents, and calculate your taxes accurately.",
    images: ["/og-image.png"],
    creator: "@naijacivic",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

import { ThemeProvider } from "@/components/theme-provider";
import { organizationSchema, websiteSchema, softwareAppSchema } from "@/lib/structured-data";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
