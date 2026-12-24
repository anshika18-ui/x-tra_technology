import type { Metadata } from "next";
import logo from "@/assets/xtra-logo.png";
import { About } from "@/components/site/About";
import { Brands } from "@/components/site/Brands";
import { ConnectedOffice } from "@/components/site/ConnectedOffice";
import { Contact } from "@/components/site/Contact";
import { EnquiryProvider } from "@/components/site/EnquiryProvider";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ScrollScenes } from "@/components/site/ScrollScenes";
import { Solutions } from "@/components/site/Solutions";
import { company, siteUrl, solutions } from "@/data/site";

// Set here, not in the layout, so the "not found" page does not inherit it.
export const metadata: Metadata = { alternates: { canonical: "/" } };

const home = `${siteUrl}/`;

/** Tells Google the site's name, its other spellings and where the shop is. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${home}#website`,
      url: home,
      name: company.name,
      alternateName: [...company.otherNames, new URL(siteUrl).hostname],
      inLanguage: "en-IN",
      publisher: { "@id": `${home}#business` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${home}#business`,
      url: home,
      name: company.name,
      alternateName: company.otherNames,
      description:
        "IT supplier and systems integrator for businesses and institutions.",
      logo: `${siteUrl}${logo.src}`,
      image: `${siteUrl}/social-preview.png`,
      telephone: company.phone.display,
      email: company.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address.street,
        addressLocality: company.address.city,
        addressRegion: company.address.region,
        postalCode: company.address.postcode,
        addressCountry: "IN",
      },
      knowsAbout: solutions.map((s) => s.name),
    },
  ],
};

export default function Home() {
  return (
    <EnquiryProvider>
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed! focus:top-3 focus:left-3 focus:z-50 focus:inline-flex! focus:px-6! focus:py-3!"
      >
        Skip to content
      </a>
      <span id="top" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Solutions />
        <ConnectedOffice />
        <Brands />
        <About />
        <Contact />
      </main>
      <Footer />
      <ScrollScenes />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </EnquiryProvider>
  );
}
