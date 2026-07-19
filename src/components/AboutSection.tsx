"use client";

import React from "react";
import { CheckCircle2, ArrowRight, ShieldCheck, Server, Building2, Clock } from "lucide-react";

interface AboutSectionProps {
  onOpenContactModal: () => void;
}

export default function AboutSection({ onOpenContactModal }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#eceef6] text-slate-900 relative overflow-hidden">
      <div className="w-full px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Interactive Capabilities Grid */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-300/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-xl font-black text-slate-900">100% Secure</div>
                <div className="text-xs text-slate-600 font-medium leading-relaxed">Enterprise Security & Compliance Blueprint</div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-300/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center font-bold">
                  <Server className="w-5 h-5" />
                </div>
                <div className="text-xl font-black text-slate-900">15+ Domains</div>
                <div className="text-xs text-slate-600 font-medium leading-relaxed">Datacenter, Cloud & End-User IT Solutions</div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-300/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="text-xl font-black text-slate-900">Tier-1 OEM</div>
                <div className="text-xs text-slate-600 font-medium leading-relaxed">Authorised Partner for Dell, Fortinet & Sophos</div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-300/80 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xl font-black text-slate-900">24/7 AMC</div>
                <div className="text-xs text-slate-600 font-medium leading-relaxed">Rapid On-site SLA & Spares Guarantee</div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Checklist */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0A4D9D]">
              ABOUT X-TRA TECHNOLOGY
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Your <span className="text-[#0A4D9D]">Trusted Partner</span> In Digital Automation
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              X-Tra Technology is a leading IT solution provider delivering complete hardware, software, networking, security and collaboration solutions for modern businesses.
            </p>

            {/* Checklist items */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-blue-100 text-[#0A4D9D] shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-slate-700 text-sm font-semibold">
                  Authorised partner of global technology leaders
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-blue-100 text-[#0A4D9D] shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-slate-700 text-sm font-semibold">
                  End-to-end solution from consultation to support
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-blue-100 text-[#0A4D9D] shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-slate-700 text-sm font-semibold">
                  Expert team with deep technical experience
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-1 rounded-full bg-blue-100 text-[#0A4D9D] shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-slate-700 text-sm font-semibold">
                  Commitment to quality, reliability and innovation
                </span>
              </div>
            </div>

            {/* Button */}
            <div className="pt-4">
              <button
                onClick={onOpenContactModal}
                className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-[#1565C0] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-colors"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
