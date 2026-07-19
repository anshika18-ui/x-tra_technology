"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  onOpenContactModal: () => void;
}

export default function CtaBanner({ onOpenContactModal }: CtaBannerProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#03142B] via-[#0A4D9D] to-[#051833] p-10 sm:p-14 text-white shadow-2xl overflow-hidden border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Subtle City Skyline Overlay Glow */}
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-sky-500/20 via-blue-600/10 to-transparent pointer-events-none"></div>

          <div className="relative z-10 space-y-3 max-w-2xl text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Let&apos;s Build Your Next <br className="hidden sm:inline" />
              Digital Infrastructure
            </h2>

            <p className="text-slate-200 text-sm sm:text-base font-normal leading-relaxed">
              Connect with our experts today and take the first step towards smarter, secure and scalable technology.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              onClick={onOpenContactModal}
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full bg-[#1565C0] hover:bg-blue-500 text-white font-extrabold text-sm shadow-2xl shadow-blue-500/40 hover:scale-105 transition-all duration-200"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
