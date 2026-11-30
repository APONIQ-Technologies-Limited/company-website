import type { Metadata } from "next";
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
  title: "APONIQ Technologies | Intelligent Software & Digital Solutions",
  description:
    "APONIQ Technologies Limited builds modern web applications, AI-powered software, mobile apps, and scalable cloud platforms that accelerate business growth.",
  keywords: [
    "APONIQ Technologies",
    "Software Company",
    "Web Development",
    "AI Solutions",
    "Mobile App Development",
    "Cloud Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#0b192c] selection:bg-[#0e8594]/20 selection:text-[#0b2c54]"
      >
        {children}
      </body>
    </html>
  );
}
