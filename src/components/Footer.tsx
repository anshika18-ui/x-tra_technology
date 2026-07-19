"use client";

import React from "react";
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#03142B] text-slate-300 border-t border-white/10 pt-16 pb-12 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg text-white font-extrabold text-xl">
                X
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

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Delivering innovative IT solutions that empower businesses to grow, secure and succeed in the digital era. Authorized system integrator for Dell, Fortinet, Sophos, Epson & Brother.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors" title="LinkedIn">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors" title="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919557791015" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors" title="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="mailto:sales@xtratechnology.com" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors" title="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#" className="hover:text-sky-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-sky-300 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Services</a></li>
              <li><a href="#solutions" className="hover:text-sky-300 transition-colors">Solutions</a></li>
              <li><a href="#industries" className="hover:text-sky-300 transition-colors">Industries</a></li>
              <li><a href="#contact" className="hover:text-sky-300 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Enterprise Hardware</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Cybersecurity Solutions</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Networking Solutions</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Boardroom Solutions</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">Printing Solutions</a></li>
              <li><a href="#services" className="hover:text-sky-300 transition-colors">IT Consulting & Support</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Us</h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Shop No. 33, 2nd Floor, Friends Plaza, 75 A, Rajpur Road, Dehradun - 248001</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+91 9557791015, 9761047129</span>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div>sales@xtratechnology.com</div>
                  <div className="text-slate-400">x-trachddn@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 space-y-4 sm:space-y-0">
          <div>
            © 2026 X-Tra Technology. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
