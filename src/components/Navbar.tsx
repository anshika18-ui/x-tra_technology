"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, ChevronDown, Menu, X, Server, ShieldCheck, Network, Video, Printer, Cpu } from "lucide-react";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenContactModal: () => void;
}

export default function Navbar({ onOpenSearch, onOpenContactModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md py-3"
          : "bg-white border-b border-slate-200 py-4"
        }`}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center group shrink-0">
          <Image
            src="/image.svg"
            alt="X-Tra Technology Logo"
            width={240}
            height={64}
            className="h-14 sm:h-16 w-auto object-contain"
            priority
          />
        </a>

        {/* Streamlined Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-slate-700">
          <a href="#about" className="hover:text-blue-600 transition-colors py-2">
            About Us
          </a>

          {/* Services Mega Dropdown */}
          <div
            className="relative py-2 cursor-pointer"
            onMouseEnter={() => setServicesMenuOpen(true)}
            onMouseLeave={() => setServicesMenuOpen(false)}
          >
            <a href="#services" className="flex items-center space-x-1.5 hover:text-blue-600 transition-colors">
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesMenuOpen ? "rotate-180 text-blue-600" : ""}`} />
            </a>

            {servicesMenuOpen && (
              <div className="absolute top-full -left-24 w-[560px] bg-white backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in duration-200 text-left">
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <Server className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Enterprise Hardware</div>
                    <div className="text-xs text-slate-500">Dell Servers & Workstations</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Cybersecurity</div>
                    <div className="text-xs text-slate-500">Fortinet & Sophos Firewalls</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <Network className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Networking</div>
                    <div className="text-xs text-slate-500">Switches & Enterprise Wi-Fi</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <Video className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Boardroom Automation</div>
                    <div className="text-xs text-slate-500">Interactive Panels & Walls</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <Printer className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Printing Solutions</div>
                    <div className="text-xs text-slate-500">Epson & Brother MFDs</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-slate-50 transition-all flex items-start space-x-3">
                  <Cpu className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 text-sm">IT Support & AMC</div>
                    <div className="text-xs text-slate-500">24/7 Managed Services</div>
                  </div>
                </a>
              </div>
            )}
          </div>

          <a href="#solutions" className="hover:text-blue-600 transition-colors py-2">
            Solutions
          </a>
          <a href="#partners" className="hover:text-blue-600 transition-colors py-2">
            Partners
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors py-2">
            Contact
          </a>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-4 shrink-0">
          <button
            onClick={onOpenSearch}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-all flex items-center space-x-2 border border-slate-200"
            title="Search (⌘K)"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold px-1.5 py-0.5 bg-white rounded text-slate-600 border border-slate-200">
              ⌘K
            </span>
          </button>

          <button
            onClick={onOpenContactModal}
            className="px-6 py-2.5 rounded-full bg-[#1565C0] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-200"
          >
            Get In Touch
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-3 font-semibold text-slate-700 text-base">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 py-1">About Us</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 py-1">Services</a>
            <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 py-1">Solutions</a>
            <a href="#partners" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 py-1">Partners</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-600 py-1">Contact Us</a>
          </nav>
          <div className="pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContactModal();
              }}
              className="w-full py-3 rounded-full bg-[#1565C0] text-white font-bold text-sm shadow-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
