"use client";

import React from "react";
import { Search, Lightbulb, PenTool, Rocket, Headphones, ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Understanding your business needs",
    icon: Search,
  },
  {
    num: "02",
    title: "Consult",
    desc: "Expert consultation and strategy",
    icon: Lightbulb,
  },
  {
    num: "03",
    title: "Design",
    desc: "Customized solution design and planning",
    icon: PenTool,
  },
  {
    num: "04",
    title: "Deploy",
    desc: "Professional installation and implementation",
    icon: Rocket,
  },
  {
    num: "05",
    title: "Support",
    desc: "Ongoing support and optimization",
    icon: Headphones,
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0A4D9D]">
              OUR PROCESS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              A Seamless Approach To Your Success
            </h2>
            <p className="text-slate-600 text-sm max-w-xl">
              We follow a proven process to deliver the best solutions for your business.
            </p>
          </div>

          <div>
            <a
              href="#contact"
              className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-[#0A4D9D] hover:text-blue-700 transition-colors"
            >
              <span>View All Process</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Horizontal Timeline Track */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-10 left-16 right-16 h-0.5 bg-slate-200 -z-0"></div>

          {/* 5 Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {STEPS.map((step) => {
              const IconComp = step.icon;
              return (
                <div
                  key={step.num}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all text-center flex flex-col items-center group cursor-pointer"
                >
                  {/* Circle Number/Icon Badge */}
                  <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 text-[#0A4D9D] flex items-center justify-center mb-4 group-hover:bg-[#0A4D9D] group-hover:text-white transition-colors shadow-inner">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-1">
                    {step.num} {step.title}
                  </span>

                  <p className="text-xs font-medium text-slate-600 leading-relaxed mt-1">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
