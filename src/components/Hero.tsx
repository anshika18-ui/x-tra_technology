"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import DecryptText from "./DecryptText";

interface HeroProps {
  onOpenContactModal: () => void;
}

export default function Hero({ onOpenContactModal }: HeroProps) {
  return (
    <section className="relative bg-white text-slate-900 h-[calc(100vh-80px)] min-h-[640px] flex items-center overflow-hidden border-b border-slate-100">
      {/* Background Tech Curve Wave Graphic & Glowing Blue Nodes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle Tech Grid / Ambient Radial Glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[140px]"></div>

        {/* Digital Curving Blue Line & Connection Dots SVG */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Main Diagonal Digital Curve */}
          <path
            d="M -100 920 C 380 880 720 800 1120 480 C 1320 340 1460 260 1600 200"
            stroke="url(#blue-wave-gradient)"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            className="opacity-60"
          />
          <path
            d="M -100 950 C 400 910 740 820 1140 500 C 1340 360 1480 280 1620 220"
            stroke="#93C5FD"
            strokeWidth="1.5"
            className="opacity-30"
          />

          {/* Connection Glowing Dots along the curve */}
          <circle cx="280" cy="870" r="4" fill="#2563EB" />
          <circle cx="580" cy="780" r="5" fill="#2563EB" />
          <circle cx="850" cy="610" r="4" fill="#38BDF8" />
          <circle cx="1100" cy="480" r="6" fill="#2563EB" />

          <defs>
            <linearGradient id="blue-wave-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="w-full px-6 sm:px-12 lg:px-20 relative z-10 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column (50% width): Hero Copy & Call To Action */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Top Subtitle Text */}
            <div className="text-[#2563EB] font-bold text-xs sm:text-sm tracking-[0.18em] uppercase">
              WELCOME TO X-TRA TECHNOLOGY
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Transforming Businesses <br />
                Through Intelligent
              </h1>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A56C6] h-[1.4em] sm:h-[1.3em] flex items-start">
                <DecryptText
                  phrases={[
                    "IT HARDWARE SOLUTIONS",
                    "SOFTWARE SOLUTIONS",
                    "SECURITY SYSTEMS",
                    "BOARD ROOM SOLUTIONS",
                    "VIDEO & AUDIO-CONFERENCING SOLUTIONS",
                  ]}
                  intervalDuration={4000}
                  scrambleSpeed={30}
                />
              </div>
            </div>

            {/* Subtitle / Description Paragraph */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl pt-4 sm:pt-6">
              Enterprise-grade hardware, cybersecurity, networking, collaboration and digital automation solutions under one roof.
            </p>

            {/* Action Buttons */}
            <div className="pt-3 sm:pt-5 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center space-x-2.5 px-6 py-3.5 rounded-lg bg-[#0A56C6] hover:bg-blue-700 text-white font-semibold text-base shadow-md shadow-blue-600/20 transition-all duration-200 group"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenContactModal}
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-base transition-colors shadow-sm"
              >
                <span>Contact Us</span>
                <Phone className="w-4 h-4 text-slate-600" />
              </button>
            </div>

          </div>

          {/* Right Column (50% width): 3D IT Infrastructure Hardware Showcase */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-center mt-8 lg:mt-0">
            <div className="relative w-full max-w-lg lg:max-w-xl">
              <Image
                src="/hero_it_infrastructure_showcase.png"
                alt="X-Tra Technology Enterprise IT Infrastructure, Dell Laptop, Security Camera, Server Rack, Network Switch, and IP Phone"
                width={1200}
                height={800}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
