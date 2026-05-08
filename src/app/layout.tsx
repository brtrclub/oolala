import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SideCTA } from "@/components/side-cta";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "oolala — best landing page inspiration 2026",
    template: "%s | oolala",
  },
  description:
    "Curated collection of the best landing pages in 2026. Screenshotted from the internet. Browse by style, industry, and design pattern. Good taste only.",
  keywords: [
    "landing page inspiration",
    "best landing pages 2026",
    "landing page design",
    "website design inspiration",
    "SaaS landing pages",
    "landing page examples",
    "web design gallery",
    "curated design inspiration",
    "screenshot design",
    "landing page ideas",
  ],
  authors: [{ name: "oolala", url: "https://oolala.space" }],
  creator: "oolala",
  metadataBase: new URL("https://oolala.space"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oolala.space",
    siteName: "oolala",
    title: "oolala — best landing page inspiration 2026",
    description:
      "Curated collection of the best landing pages. Screenshotted from the internet. Good taste only.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "oolala — curated landing page inspiration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "oolala — best landing page inspiration 2026",
    description:
      "Curated collection of the best landing pages. Screenshotted from the internet. Good taste only.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: "https://oolala.space",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <SideCTA />
      </body>
    </html>
  );
}
