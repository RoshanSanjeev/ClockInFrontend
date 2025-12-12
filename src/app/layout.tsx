import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/ui/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clock-In | The Lens-Lock Engine",
  description: "The only productivity tool that bricks your phone by turning it into a film studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-foreground`}
      >
        <div className="geometric-bg" />
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
