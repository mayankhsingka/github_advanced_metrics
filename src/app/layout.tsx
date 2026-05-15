import type { Metadata } from "next";
import { Lexend, Fira_Code } from "next/font/google";
import "./globals.css";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend", display: "swap" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://gitsignal.dev'),
  title: {
    default: "GitSignal | AI Engineering Intelligence",
    template: "%s | GitSignal"
  },
  alternates: {
    canonical: '/',
  },
  description: "Advanced engineering footprint analyzer for recruiters and engineering managers. Evaluate developer talent, check repository code quality, Git hygiene, and architecture instantly.",
  keywords: [
    "github scanner", "engineering intelligence", "github profile analyzer", "developer evaluation tool", 
    "tech recruiter tool", "AI github analysis", "assess engineering talent", "developer sourcing"
  ],
  authors: [{ name: "GitSignal" }],
  creator: "GitSignal",
  publisher: "GitSignal",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "GitSignal | Engineering Intelligence",
    description: "Instantly analyze technical profiles with AI. Get deep metrics on code quality, Git hygiene, and developer architecture.",
    url: "https://gitsignal.dev",
    siteName: "GitSignal",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitSignal | Engineering Intelligence",
    description: "Evaluate engineering talent without the noise using deep AST scanning and behavioral AI.",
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
};

import AuthProvider from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import CookieBanner from "@/components/CookieBanner";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lexend.variable} ${firaCode.variable} font-sans antialiased bg-background text-foreground min-h-screen selection:bg-blue-500/30`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <TooltipProvider delayDuration={200}>
              <Navbar />
              {children}
              <CookieBanner />
              <Toaster position="top-right" richColors closeButton />
            </TooltipProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
