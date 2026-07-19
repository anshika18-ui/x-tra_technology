"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import Hero from "@/components/Hero";
import PartnerTicker from "@/components/PartnerTicker";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ServiceModal from "@/components/ServiceModal";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProcessSection from "@/components/ProcessSection";
import IndustriesSection from "@/components/IndustriesSection";
import SolutionsShowcase from "@/components/SolutionsShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBanner from "@/components/CtaBanner";
import ContactSection from "@/components/ContactSection";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Search Command Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={handleSelectService}
      />

      {/* Contact Quick Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Detailed Service Drawer / Modal */}
      <ServiceModal
        serviceId={selectedServiceId}
        onClose={() => setSelectedServiceId(null)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* Glass Navbar */}
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      {/* Main Content Layout */}
      <main>
        {/* Hero Section */}
        <Hero onOpenContactModal={() => setContactModalOpen(true)} />

        {/* Brand Partner Ticker */}
        <PartnerTicker />

        {/* Who We Are */}
        <AboutSection onOpenContactModal={() => setContactModalOpen(true)} />

        {/* Services Highlight Grid */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Why Choose Us & Statistics */}
        <WhyChooseUs />

        {/* Our Process Timeline */}
        <ProcessSection />

        {/* Industries We Serve */}
        <IndustriesSection />

        {/* Featured Solutions Showcase */}
        <SolutionsShowcase onOpenContactModal={() => setContactModalOpen(true)} />

        {/* Client Success Stories */}
        <TestimonialsSection />

        {/* Call to Action Banner */}
        <CtaBanner onOpenContactModal={() => setContactModalOpen(true)} />

        {/* Contact Form & Location Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingWidgets />
    </div>
  );
}
