import "./globals.css";
import type { Metadata } from "next";
import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Providers } from "@/app/providers";
import ScrollToTop from "@/components/ScrollToTop";
import TraceGlyph from "@/components/Header/TraceGlyph";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cretara.dev - Tech Lead, Architect & Full-Stack Engineer",
  description: "Portfolio of a tech lead, architect and senior full-stack engineer with 19+ years of experience in web, cloud and mobile applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head title="Cretara.dev - Tech Lead, Architect & Full-Stack Engineer">
        {/* The site has its own dark theme. Without this, Dark Reader rewrites the SVGs before hydration */}
        <meta name="darkreader-lock" />
        <title>Cretara.dev - Tech Lead, Cloud Architect, and Full-Stack Engineer</title>
      </head>
      <body className="min-h-screen bg-ground font-sans text-ink antialiased">
        <Providers>
          <Header glyph={<TraceGlyph />} />
          {children}
          <Footer />
          <ScrollToTop />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
