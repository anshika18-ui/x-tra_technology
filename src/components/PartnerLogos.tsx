"use client";

import React from "react";

export function DellLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2.5 ${className}`}>
      <div className="w-7 h-7 rounded-full border-[2.5px] border-blue-600 flex items-center justify-center bg-blue-900 shadow-md shrink-0">
        <span className="font-black text-[10px] tracking-tighter text-white font-sans -rotate-12 select-none">
          DELL
        </span>
      </div>
      <div className="flex flex-col text-left leading-none">
        <span className="font-black text-base tracking-wider text-slate-900 font-sans">
          DELL
        </span>
        <span className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase font-sans mt-0.5">
          Technologies
        </span>
      </div>
    </div>
  );
}

export function FortinetLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="grid grid-cols-2 gap-0.5 w-6 h-6 shrink-0">
        <div className="bg-red-600 rounded-sm"></div>
        <div className="bg-red-600 rounded-sm"></div>
        <div className="bg-red-600 rounded-sm"></div>
        <div className="bg-red-600 rounded-sm"></div>
      </div>
      <span className="font-black tracking-widest text-lg text-slate-800 uppercase font-sans">FORTINET</span>
    </div>
  );
}

export function SophosLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-6 h-6 rounded bg-blue-600 text-white font-black flex items-center justify-center text-xs">S</div>
      <span className="font-black tracking-wider text-lg text-slate-800 uppercase font-sans">SOPHOS</span>
    </div>
  );
}

export function TrendMicroLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-6 h-6 rounded-full bg-red-600 border-2 border-red-200 flex items-center justify-center text-white text-[10px] font-bold">t</div>
      <div className="flex flex-col text-left leading-none">
        <span className="font-extrabold tracking-wider text-sm text-slate-800 uppercase font-sans">TREND</span>
        <span className="font-semibold text-[10px] text-red-600 tracking-widest uppercase">MICRO</span>
      </div>
    </div>
  );
}

export function EpsonLogo({ className = "h-7" }: { className?: string }) {
  return (
    <span className={`font-black text-xl tracking-wider text-blue-700 font-serif ${className}`}>
      EPSON
    </span>
  );
}

export function BrotherLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex flex-col text-left leading-tight ${className}`}>
      <span className="font-black text-lg text-blue-800 tracking-tight font-sans">brother</span>
      <span className="text-[9px] text-slate-500 font-medium tracking-normal italic">at your side</span>
    </div>
  );
}

export function ZscalerLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center">
        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
      </div>
      <span className="font-bold tracking-tight text-lg text-slate-800 font-sans">zscaler</span>
    </div>
  );
}

export function NetskopeLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-extrabold text-xs flex items-center justify-center">N</div>
      <span className="font-extrabold tracking-wide text-lg text-slate-800 font-sans">netskope</span>
    </div>
  );
}

export function DLinkLogo({ className = "h-7" }: { className?: string }) {
  return (
    <span className={`font-black text-xl tracking-tighter text-blue-700 font-sans italic ${className}`}>
      D-Link
    </span>
  );
}

export function DeltaLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <svg className="w-6 h-6 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 22h20L12 2zm0 4l6.5 13H5.5L12 6z"/>
      </svg>
      <span className="font-black tracking-widest text-lg text-slate-800 font-sans">DELTA</span>
    </div>
  );
}

export function CiscoLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="flex space-x-1 mb-0.5">
        <div className="w-0.5 h-2 bg-blue-600"></div>
        <div className="w-0.5 h-3 bg-blue-600"></div>
        <div className="w-0.5 h-4 bg-blue-600"></div>
        <div className="w-0.5 h-3 bg-blue-600"></div>
        <div className="w-0.5 h-2 bg-blue-600"></div>
      </div>
      <span className="font-extrabold tracking-widest text-xs text-slate-800 font-sans">CISCO</span>
    </div>
  );
}

export function HpLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center italic">hp</div>
      <span className="font-bold text-sm tracking-wider text-slate-800">Enterprise</span>
    </div>
  );
}
