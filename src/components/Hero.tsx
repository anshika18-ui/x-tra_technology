"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenContactModal: () => void;
}

export default function Hero({ onOpenContactModal }: HeroProps) {
  return (
    <section className="relative bg-[#03142B] text-white pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden border-b border-white/10">
      {/* Ambient Backdrop Radial Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[650px] h-[650px] bg-blue-600/20 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-sky-400"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-200">
                WELCOME TO X-TRA TECHNOLOGY
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Transforming Businesses Through{" "}
              <span className="text-white">Intelligent IT Infrastructure</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
              Enterprise-grade hardware, cybersecurity, networking, collaboration and digital automation solutions under one roof.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center space-x-3 px-7 py-3.5 rounded-full bg-[#1565C0] hover:bg-blue-600 text-white font-semibold text-base shadow-xl transition-colors group"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenContactModal}
                className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/30 font-semibold text-base transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-sky-300" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-white">15+</div>
                <div className="text-xs text-slate-400 font-medium">Tech Domains</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">10+</div>
                <div className="text-xs text-slate-400 font-medium">Global OEM Partners</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-400">99.9%</div>
                <div className="text-xs text-slate-400 font-medium">Uptime Guarantee</div>
              </div>
            </div>
          </div>

          {/* Right Column: Pristine Clean Enterprise Hardware Picture Only */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-lg rounded-3xl bg-slate-900/60 p-3 border border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden">
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-white/10">
                <Image
                  src="/hardware-clean.jpg"
                  alt="X-Tra Technology Enterprise IT Hardware"
                  width={1024}
                  height={731}
                  className="w-full h-auto object-cover rounded-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
