import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aether // Next-Gen Student Learning Dashboard",
  description: "A hardware-accelerated, server-rendered bento learning analytics interface powered by Next.js & Supabase.",
  keywords: ["Next.js", "Supabase", "Framer Motion", "Tailwind CSS", "Dashboard", "Learning Management System"],
  authors: [{ name: "Aether Education" }],
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dashboard-bg text-foreground selection:bg-brand-indigo/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
