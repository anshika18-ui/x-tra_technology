"use client";

import React from "react";
import { ArrowRight, ShieldCheck, MonitorCheck, Network, Database, Lock, Laptop } from "lucide-react";

interface SolutionsShowcaseProps {
  onOpenContactModal: () => void;
}

const SOLUTIONS = [
  {
    title: "Smart Office Automation",
    badge: "WORKPLACE TECH",
    desc: "Complete integration of IoT meeting sensors, motorized lighting, access control, and centralized environmental management.",
    icon: MonitorCheck,
    color: "from-blue-600 to-sky-500",
  },
  {
    title: "Modern Executive Boardroom",
    badge: "COLLABORATION",
    desc: "Interactive 4K whiteboards, beamforming ceiling audio, PTZ conferencing cameras & seamless Teams/Zoom Rooms setup.",
    icon: MonitorCheck,
    color: "from-[#0A4D9D] to-indigo-600",
  },
  {
    title: "Secure Enterprise Network",
    badge: "CONNECTIVITY",
    desc: "10G/100G fiber backbones, managed switch stacks, redundant routing, and high-density Wi-Fi 6/7 wireless controllers.",
    icon: Network,
    color: "from-cyan-600 to-blue-700",
  },
  {
    title: "Data Center Infrastructure",
    badge: "COMPUTE & STORAGE",
    desc: "Dell PowerEdge high-density blade servers, redundant UPS power systems, Precision cooling & SAN storage architecture.",
    icon: Database,
    color: "from-blue-800 to-slate-900",
  },
  {
    title: "Enterprise Cyber Defense",
    badge: "CYBERSECURITY",
    desc: "Fortinet & Sophos dual-perimeter HA firewalls, Zero Trust Network Access (ZTNA), EDR endpoint protection & 24/7 SIEM.",
    icon: Lock,
    color: "from-emerald-600 to-teal-800",
  },
  {
    title: "Digital Workplace Fleet",
    badge: "HARDWARE FLEET",
    desc: "Bulk deployment of Dell business laptops, Precision workstations, Epson heat-free eco-printers & ongoing AMC coverage.",
    icon: Laptop,
    color: "from-indigo-600 to-blue-800",
  },
];

export default function SolutionsShowcase({ onOpenContactModal }: SolutionsShowcaseProps) {
  return (
    <section id="solutions" className="py-24 bg-[#eceef6] text-slate-900 bg-grid-pattern-light relative border-t border-slate-300/80">
      <div className="w-full px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100/80 text-[#0A4D9D] text-xs font-bold uppercase tracking-wider border border-blue-200">
              FEATURED SOLUTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Pre-Engineered Enterprise Solution Packages
            </h2>
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-md">
            Turnkey technology blueprints designed for rapid deployment, multi-vendor compatibility, and scalable expansion.
          </p>
        </div>

        {/* Grid of 6 Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((sol, idx) => {
            const IconComp = sol.icon;
            return (
              <div
                key={idx}
                className="group rounded-3xl bg-white border border-slate-300/80 p-8 flex flex-col justify-between hover:border-blue-400 hover:shadow-xl transition-all duration-300 shadow-sm relative overflow-hidden"
              >
                {/* Background Gradient Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${sol.color} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity`}></div>

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-blue-50 text-[#0A4D9D] border border-blue-100">
                      {sol.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A4D9D] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#0A4D9D] transition-colors">
                    {sol.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sol.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between relative z-10">
                  <span className="text-xs text-slate-500">Complete Turnkey Package</span>
                  <button
                    onClick={onOpenContactModal}
                    className="flex items-center space-x-1 text-xs font-bold text-[#0A4D9D] group-hover:text-blue-700 transition-colors"
                  >
                    <span>Request Blueprint</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
