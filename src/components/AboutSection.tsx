"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface AboutSectionProps {
  onOpenContactModal: () => void;
}

export default function AboutSection({ onOpenContactModal }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clean Enterprise Hardware Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl bg-slate-900 p-2 shadow-2xl overflow-hidden border border-slate-200">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-white/10">
                  <Image
                    src="/hardware-clean.jpg"
                    alt="X-Tra Technology IT Infrastructure Hardware"
                    width={1024}
                    height={731}
                    className="w-full h-auto object-cover rounded-2xl"
                  />
                </div>
              </div>

              {/* Bottom Badge: 15+ Technology Domains */}
              <div className="absolute -bottom-6 -left-4 bg-white px-6 py-4 rounded-2xl shadow-xl border border-slate-200 flex items-center space-x-4">
                <div className="text-3xl font-black text-[#0A4D9D] font-sans">
                  15+
                </div>
                <div>
                  <div className="font-extrabold text-slate-900 text-sm leading-tight">Technology</div>
                  <div className="text-xs text-slate-500 font-medium">Domains Covered</div>
                </div>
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
