import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { company, siteUrl } from "@/data/site";
import "./globals.css";

const mona = localFont({
  src: "../fonts/mona-sans-latin-standard-normal.woff2",
  weight: "200 900",
  variable: "--font-mona",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const title = `${company.name}, Dehradun | Computers, servers & networking`;
const description =
  "X-Tra Technology (Xtra Technology) on Rajpur Road, Dehradun supplies and installs computers, servers, networks, firewalls and printers for businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    url: "/",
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
        alt: "X-Tra Technology. Your office, fully connected.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#1970e3" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={mona.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
