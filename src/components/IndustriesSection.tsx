"use client";

import React from "react";
import { GraduationCap, Stethoscope, Landmark, Building2, Factory, Hotel, ShoppingBag, Landmark as Bank } from "lucide-react";

const INDUSTRIES = [
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: Stethoscope },
  { name: "Government", icon: Landmark },
  { name: "Corporate Offices", icon: Building2 },
  { name: "Manufacturing", icon: Factory },
  { name: "Hospitality", icon: Hotel },
  { name: "Retail", icon: ShoppingBag },
  { name: "Banking & Finance", icon: Bank },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-20 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0A4D9D]">
            INDUSTRIES WE SERVE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Empowering Every Industry With Smart Solutions
          </h2>
        </div>

        {/* 8 Industry Icon Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {INDUSTRIES.map((ind, idx) => {
            const IconComp = ind.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-200 text-center flex flex-col items-center justify-center space-y-3 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <span className="text-xs font-extrabold text-slate-800 group-hover:text-[#0A4D9D] transition-colors leading-tight">
                  {ind.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
