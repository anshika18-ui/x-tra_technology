"use client";

import React, { useState, useEffect } from "react";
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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#03142B]/95 backdrop-blur-md border-b border-white/10 shadow-xl py-3"
          : "bg-[#03142B] border-b border-white/10 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <span className="text-white font-extrabold text-xl tracking-tighter">X</span>
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="text-xl font-black text-white tracking-tight">X-tra</span>
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            </div>
            <span className="text-[10px] tracking-[0.25em] font-bold text-sky-200 uppercase block -mt-1">
              TECHNOLOGY
            </span>
          </div>
        </a>

        {/* Streamlined Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-semibold text-slate-200">
          <a href="#about" className="hover:text-sky-300 transition-colors py-2">
            About Us
          </a>

          {/* Services Mega Dropdown */}
          <div
            className="relative py-2 cursor-pointer"
            onMouseEnter={() => setServicesMenuOpen(true)}
            onMouseLeave={() => setServicesMenuOpen(false)}
          >
            <a href="#services" className="flex items-center space-x-1.5 hover:text-sky-300 transition-colors">
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesMenuOpen ? "rotate-180 text-sky-300" : ""}`} />
            </a>

            {servicesMenuOpen && (
              <div className="absolute top-full -left-24 w-[560px] bg-slate-900/98 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in duration-200 text-left">
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <Server className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">Enterprise Hardware</div>
                    <div className="text-xs text-slate-400">Dell Servers & Workstations</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">Cybersecurity</div>
                    <div className="text-xs text-slate-400">Fortinet & Sophos Firewalls</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <Network className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">Networking</div>
                    <div className="text-xs text-slate-400">Switches & Enterprise Wi-Fi</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <Video className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">Boardroom Automation</div>
                    <div className="text-xs text-slate-400">Interactive Panels & Walls</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <Printer className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">Printing Solutions</div>
                    <div className="text-xs text-slate-400">Epson & Brother MFDs</div>
                  </div>
                </a>
                <a href="#services" className="p-3 rounded-xl hover:bg-white/10 transition-all flex items-start space-x-3">
                  <Cpu className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white text-sm">IT Support & AMC</div>
                    <div className="text-xs text-slate-400">24/7 Managed Services</div>
                  </div>
                </a>
              </div>
            )}
          </div>

          <a href="#solutions" className="hover:text-sky-300 transition-colors py-2">
            Solutions
          </a>
          <a href="#partners" className="hover:text-sky-300 transition-colors py-2">
            Partners
          </a>
          <a href="#contact" className="hover:text-sky-300 transition-colors py-2">
            Contact
          </a>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-4 shrink-0">
          <button
            onClick={onOpenSearch}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-all flex items-center space-x-2 border border-white/10"
            title="Search (⌘K)"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-semibold px-1.5 py-0.5 bg-white/10 rounded text-sky-200">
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
            className="lg:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/98 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col space-y-3 font-semibold text-slate-200 text-base">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400 py-1">About Us</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400 py-1">Services</a>
            <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400 py-1">Solutions</a>
            <a href="#partners" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400 py-1">Partners</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-sky-400 py-1">Contact Us</a>
          </nav>
          <div className="pt-4 border-t border-white/10">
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
