"use client";

import React from "react";
import { SERVICES_DATA } from "./ServiceModal";
import { ArrowRight } from "lucide-react";

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC] text-slate-900 border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100/80 text-[#0A4D9D] text-xs font-bold uppercase tracking-wider">
              OUR SERVICES
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              End-to-End Technology Solutions <br className="hidden sm:inline" />
              For Every Business Need
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md font-normal leading-relaxed">
            From IT infrastructure to advanced security, networking to collaboration — we deliver complete solutions to help your business grow, secure and scale.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComp = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Accent Top Border Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0A4D9D] to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0A4D9D] group-hover:bg-[#0A4D9D] group-hover:text-white flex items-center justify-center transition-colors shadow-inner">
                    <IconComp className="w-6 h-6" />
                  </div>

                  {/* Title & Short Description */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0A4D9D] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3 mt-2 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Card Link Trigger */}
                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#0A4D9D] group-hover:text-[#1565C0] transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
