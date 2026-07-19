"use client";

import React from "react";
import { Cpu, Award, Zap, Clock, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] text-slate-900 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Badge & Title */}
        <div className="space-y-3 mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0A4D9D]">
            WHY CHOOSE X-TRA TECHNOLOGY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Built On Trust. Driven By Excellence.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Grid: 4 White Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all text-left group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center mb-4 group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">15+</div>
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider mt-1">
                Technology Domains
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all text-left group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center mb-4 group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">10+</div>
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider mt-1">
                Global Partners
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all text-left group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center mb-4 group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">500+</div>
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider mt-1">
                Successful Projects
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all text-left group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center mb-4 group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">24/7</div>
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider mt-1">
                Support & Assistance
              </div>
            </div>
          </div>

          {/* Right Visual: 3D Glowing Metallic Blue Shield on Pedestal */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-gradient-to-tr from-[#021024] via-[#0A4D9D] to-[#38BDF8] p-8 text-white shadow-2xl flex flex-col justify-between overflow-hidden group">
              {/* Outer Circular Aura Rings */}
              <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                <div className="w-64 h-64 border border-white/30 rounded-full animate-spin-slow"></div>
                <div className="w-48 h-48 border border-sky-300/40 rounded-full"></div>
              </div>

              {/* Central Glowing 3D Shield */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-white/30 via-white/10 to-white/5 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="w-16 h-16 text-sky-200 drop-shadow-lg" />
                </div>
                <h3 className="text-2xl font-black text-white mt-5 tracking-tight">Enterprise SLA</h3>
                <p className="text-xs text-sky-100 mt-1 max-w-xs font-medium">
                  Authorised Tier-1 Partner • Guaranteed OEM Warranty & 24/7 Spares
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/20 flex items-center justify-between text-xs font-bold text-slate-200">
                <span>ISO Certified Operations</span>
                <span className="text-sky-300">TRUSTED IT CORE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
