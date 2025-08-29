import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { BackgroundAccents } from "@/components/BackgroundAccents";
import { PageErrorBoundary } from "@/components/ErrorBoundary";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MONK CLI — AI-Powered Command Line for Developers",
  description: "MONK CLI is a next-gen AI-powered command line interface for developers. Modular agents, persistent memory, and hybrid interfaces across CLI, VSCode, and APIs.",
  keywords: ["AI CLI", "Developer Tools", "Command Line Interface", "AI Agents", "Developer Productivity"],
  authors: [{ name: "MONK CLI Team" }],
  creator: "MONK CLI",
  openGraph: {
    title: "MONK CLI — AI-Powered Command Line for Developers",
    description: "Next-gen AI-powered CLI with modular agents and persistent memory",
    url: "https://monk-cli.dev",
    siteName: "MONK CLI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONK CLI — AI-Powered Command Line for Developers",
    description: "Next-gen AI-powered CLI with modular agents and persistent memory",
    creator: "@monkcli",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0b1220" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-200`}
      >
        <PageErrorBoundary>
          <BackgroundAccents />
          <Header />
          {children}
        </PageErrorBoundary>
      </body>
    </html>
  );
}
