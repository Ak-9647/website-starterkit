import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Chatbot from "@/components/Chatbot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luminous | AI Social Automation - Growth on Autopilot",
  description:
    "Supercharge your social media presence with AI-powered automation. Get viral results, automated growth, and maximize your reach effortlessly.",
  keywords: [
    "social media automation",
    "AI marketing",
    "viral growth",
    "social media management",
    "automated growth",
  ],
  authors: [{ name: "Luminous" }],
  openGraph: {
    title: "Luminous | AI Social Automation",
    description:
      "Supercharge your social media presence with AI-powered automation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luminous | AI Social Automation",
    description:
      "Supercharge your social media presence with AI-powered automation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
