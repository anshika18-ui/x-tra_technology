import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "X-Tra Technology | Enterprise IT Infrastructure & Digital Automation",
  description:
    "X-Tra Technology delivers enterprise-grade hardware, cybersecurity, networking, boardroom automation, and IT consulting solutions under one roof.",
  keywords: [
    "X-Tra Technology",
    "IT Infrastructure",
    "Digital Automation",
    "Cybersecurity",
    "Dell Enterprise",
    "Fortinet Firewalls",
    "Sophos Security",
    "Networking Solutions",
    "Boardroom Automation",
    "Dehradun IT Provider"
  ],
  authors: [{ name: "X-Tra Technology" }],
  icons: {
    icon: "/image.svg",
  },
  openGraph: {
    title: "X-Tra Technology | Enterprise IT Infrastructure & Digital Automation",
    description:
      "Transforming Businesses Through Intelligent IT Infrastructure, Hardware, Security & Automation Solutions.",
    url: "https://xtratechnology.com",
    siteName: "X-Tra Technology",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className={`${inter.className} min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
