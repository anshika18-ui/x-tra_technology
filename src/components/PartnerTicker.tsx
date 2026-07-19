"use client";

import React from "react";
import {
  DellLogo,
  FortinetLogo,
  SophosLogo,
  TrendMicroLogo,
  EpsonLogo,
  BrotherLogo,
  ZscalerLogo,
  NetskopeLogo,
  DLinkLogo,
  DeltaLogo,
  CiscoLogo,
  HpLogo,
} from "./PartnerLogos";

const LOGO_COMPONENTS = [
  { Component: DellLogo, name: "Dell Technologies" },
  { Component: FortinetLogo, name: "Fortinet" },
  { Component: SophosLogo, name: "Sophos" },
  { Component: TrendMicroLogo, name: "Trend Micro" },
  { Component: EpsonLogo, name: "Epson" },
  { Component: BrotherLogo, name: "Brother" },
  { Component: ZscalerLogo, name: "Zscaler" },
  { Component: NetskopeLogo, name: "Netskope" },
  { Component: DLinkLogo, name: "D-Link" },
  { Component: DeltaLogo, name: "Delta" },
  { Component: CiscoLogo, name: "Cisco" },
  { Component: HpLogo, name: "HP Enterprise" },
];

export default function PartnerTicker() {
  return (
    <section id="partners" className="bg-[#021024] py-8 border-b border-white/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
          TRUSTED BY LEADING GLOBAL PARTNERS
        </span>
        <span className="text-xs font-semibold text-sky-400 hidden sm:inline">
          Official Authorised Enterprise Systems Integrator
        </span>
      </div>

      {/* Marquee Track */}
      <div className="relative w-full overflow-hidden py-3">
        {/* Left Fade */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#021024] to-transparent z-10 pointer-events-none"></div>
        {/* Right Fade */}
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#021024] to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center space-x-12">
          {[...LOGO_COMPONENTS, ...LOGO_COMPONENTS].map((item, idx) => {
            const LogoComp = item.Component;
            return (
              <div
                key={idx}
                className="flex items-center justify-center px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 transition-all duration-200 shrink-0 cursor-pointer group hover:scale-105"
                title={item.name}
              >
                <LogoComp className="h-7 text-white" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
