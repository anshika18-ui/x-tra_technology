import { OfficeScene } from "@/components/scene/OfficeScene";
import { solutionArt } from "@/components/scene/details";
import { About } from "@/components/site/About";
import { Brands } from "@/components/site/Brands";
import { Contact } from "@/components/site/Contact";
import { EnquiryProvider } from "@/components/site/EnquiryProvider";
import { ExampleSetup } from "@/components/site/ExampleSetup";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Solutions } from "@/components/site/Solutions";
import { company, solutions } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  description:
    "IT supplier and systems integrator for businesses and institutions.",
  telephone: [company.phone.display, company.altPhone.display],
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
        <Hero scene={<OfficeScene />} />
        <Solutions art={solutionArt} />
        <Brands />
        <ExampleSetup />
        <About />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </EnquiryProvider>
  );
}
