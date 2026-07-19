"use client";

import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#eceef6] text-slate-700 border-t border-slate-300/80 pt-16 pb-12 bg-grid-pattern-light">
      <div className="w-full px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-300/80">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center group">
              <Image
                src="/image.svg"
                alt="X-Tra Technology Logo"
                width={190}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </a>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Delivering innovative IT solutions that empower businesses to grow, secure and succeed in the digital era. Authorized system integrator for Dell, Fortinet, Sophos, Epson & Brother.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-200/80 hover:bg-[#0A4D9D] text-slate-700 hover:text-white flex items-center justify-center transition-colors" title="LinkedIn">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-200/80 hover:bg-[#0A4D9D] text-slate-700 hover:text-white flex items-center justify-center transition-colors" title="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919557791015" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-slate-200/80 hover:bg-emerald-600 text-slate-700 hover:text-white flex items-center justify-center transition-colors" title="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="mailto:sales@xtratechnology.com" className="w-9 h-9 rounded-xl bg-slate-200/80 hover:bg-[#0A4D9D] text-slate-700 hover:text-white flex items-center justify-center transition-colors" title="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="#" className="hover:text-[#0A4D9D] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#0A4D9D] transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Services</a></li>
              <li><a href="#solutions" className="hover:text-[#0A4D9D] transition-colors">Solutions</a></li>
              <li><a href="#industries" className="hover:text-[#0A4D9D] transition-colors">Industries</a></li>
              <li><a href="#contact" className="hover:text-[#0A4D9D] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Enterprise Hardware</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Cybersecurity Solutions</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Networking Solutions</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Boardroom Solutions</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">Printing Solutions</a></li>
              <li><a href="#services" className="hover:text-[#0A4D9D] transition-colors">IT Consulting & Support</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Contact Us</h4>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#0A4D9D] shrink-0 mt-0.5" />
                <span>Shop No. 33, 2nd Floor, Friends Plaza, 75 A, Rajpur Road, Dehradun - 248001</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#0A4D9D] shrink-0" />
                <span>+91 9557791015, 9761047129</span>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-[#0A4D9D] shrink-0 mt-0.5" />
                <div>
                  <div>sales@xtratechnology.com</div>
                  <div className="text-slate-500">x-trachddn@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div>
            © 2026 X-Tra Technology. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
