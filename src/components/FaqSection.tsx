"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "What hardware brands does X-Tra Technology supply and support?",
    a: "We are authorized system integrators for leading global OEMs including Dell Technologies (servers, laptops, workstations), Fortinet & Sophos (firewalls), Trend Micro (cybersecurity), Epson & Brother (printing/scanning), Zscaler, Netskope, and Cisco/D-Link (networking)."
  },
  {
    q: "Do you provide Annual Maintenance Contracts (AMC) and on-site technical support?",
    a: "Yes! We offer both comprehensive and non-comprehensive AMC packages for corporate IT infrastructure. Our AMC agreements include 24/7 helpdesk access, rapid on-site engineer dispatch (< 30 min SLAs), dedicated buffer spare parts, and quarterly preventive maintenance."
  },
  {
    q: "How long does a typical corporate boardroom or network installation take?",
    a: "Standard boardroom interactive panel installations take 1–2 business days. Comprehensive structured cabling, Wi-Fi 6 network backbones, and server rack deployments generally take 3–7 business days depending on building scale."
  },
  {
    q: "Are your boardroom solutions compatible with Microsoft Teams and Zoom Rooms?",
    a: "Absolutely. Our 4K interactive panels, PTZ optical zoom camera arrays, and ceiling beamforming microphones seamlessly integrate with Microsoft Teams Rooms, Zoom Rooms, Cisco Webex, and Google Meet with one-touch join."
  },
  {
    q: "Can X-Tra Technology handle end-to-end consulting, planning, procurement, and deployment?",
    a: "Yes, we are a full-service enterprise IT solution provider. We assist clients from initial architectural blueprinting and OEM hardware procurement to physical cabling installation, firewall policy configuration, and ongoing support."
  }
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#0A4D9D] text-xs font-bold uppercase tracking-wider">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to know about our IT hardware procurement, security integration, and AMC support.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? "bg-blue-50/40 border-[#0A4D9D]/40 shadow-md" : "bg-slate-50 border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <span className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-[#0A4D9D] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0A4D9D]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-blue-100/60 mt-1 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
