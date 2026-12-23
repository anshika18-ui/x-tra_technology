import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { company, siteUrl } from "@/data/site";
import "./globals.css";

const manrope = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const title = `${company.name} | IT supplier and systems integrator in Dehradun`;
const description =
  "Computers, servers, secure networks, printers and video conferencing for businesses and institutions, supplied and installed by X-Tra Technology, Dehradun.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "X-Tra Technology. From one laptop to a fully connected office.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={manrope.variable}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
