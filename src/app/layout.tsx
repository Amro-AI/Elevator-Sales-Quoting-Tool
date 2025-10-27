import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ElevateIQ - AI-Powered Elevator Quotation System",
  description: "Intelligent, data-driven platform for elevator companies that streamlines quotation creation with AI-guided strategies and real-time pricing optimization.",
  keywords: ["ElevateIQ", "elevator", "quotation", "AI", "sales", "costing", "pricing", "elevator company", "sales automation"],
  authors: [{ name: "ElevateIQ Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "ElevateIQ - AI-Powered Elevator Quotation System",
    description: "Transform your elevator sales with intelligent quotations and AI-powered sales strategies",
    url: "https://chat.z.ai",
    siteName: "ElevateIQ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ElevateIQ - AI-Powered Elevator Quotation System",
    description: "Transform your elevator sales with intelligent quotations and AI-powered sales strategies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
