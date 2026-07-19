"use client";

import React, { useState, useEffect } from "react";
import { Phone, Mail, MessageSquare, ArrowUp } from "lucide-react";

export default function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-8 right-4 z-50 flex flex-col space-y-2.5 items-end">
      {/* Green WhatsApp Widget */}
      <a
        href="https://wa.me/919557791015?text=Hello%20X-Tra%20Technology,%20I%20would%20like%20an%20enterprise%20IT%20quote."
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200"
        title="WhatsApp Chat"
      >
        <MessageSquare className="w-5 h-5 fill-white" />
      </a>

      {/* Blue Phone Call Widget */}
      <a
        href="tel:+919557791015"
        className="w-10 h-10 rounded-lg bg-[#1565C0] hover:bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200"
        title="Call Hotline"
      >
        <Phone className="w-4 h-4 fill-white" />
      </a>

      {/* Red Mail Widget */}
      <a
        href="mailto:sales@xtratechnology.com"
        className="w-10 h-10 rounded-lg bg-[#EF4444] hover:bg-red-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200"
        title="Send Email"
      >
        <Mail className="w-4 h-4 fill-white" />
      </a>

      {/* Back to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-lg bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200 animate-in fade-in"
          title="Scroll To Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
