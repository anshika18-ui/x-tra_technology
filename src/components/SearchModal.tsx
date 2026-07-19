"use client";

import React, { useState, useEffect } from "react";
import { Search, X, Server, Shield, Network, Monitor, Cpu, ArrowRight } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
}

const SEARCH_ITEMS = [
  { id: "hardware", title: "Enterprise Hardware", cat: "Products", desc: "Dell Laptops, Desktops, Enterprise Servers, Storage & Rack Infrastructure", icon: Server },
  { id: "cybersecurity", title: "Cybersecurity Solutions", cat: "Security", desc: "Fortinet Firewalls, Sophos, Trend Micro, SIEM, SOAR & Zero Trust Architecture", icon: Shield },
  { id: "networking", title: "Networking Solutions", cat: "Infrastructure", desc: "Enterprise Switches, Routers, Wi-Fi 6/7 Systems & Structured Cabling", icon: Network },
  { id: "boardroom", title: "Boardroom Solutions", cat: "Automation", desc: "Video Conferencing, Interactive Panels, Video Walls & Room Automation", icon: Monitor },
  { id: "printing", title: "Printing & Scanning", cat: "Hardware", desc: "Epson & Brother Industrial Printers, High-speed Scanners & MFDs", icon: Cpu },
  { id: "security-systems", title: "Security Systems", cat: "Security", desc: "CCTV Surveillance, Access Control, Fire Safety & Biometric Systems", icon: Shield },
  { id: "consulting", title: "IT Consulting", cat: "Services", desc: "Enterprise Planning, Architectural Design, Deployment & Support", icon: Server },
  { id: "support", title: "Support & AMC", cat: "Services", desc: "24/7 On-site IT Support, Managed Services & Annual Maintenance Contracts", icon: Network }
];

export default function SearchModal({ isOpen, onClose, onSelectService }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open search modal handled via parent if needed
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase()) ||
      item.cat.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-md transition-opacity">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search IT hardware, firewalls, networking, services..."
            className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none text-base font-medium"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery("")} className="p-1 hover:bg-slate-200 rounded-full text-slate-400 mr-1">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="px-2 py-1 text-xs font-semibold text-slate-500 bg-slate-200/80 rounded hover:bg-slate-300 transition-colors">
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-2 flex-1">
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectService(item.id);
                    onClose();
                  }}
                  className="flex items-center justify-between p-3.5 rounded-xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 cursor-pointer transition-all group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-lg bg-blue-100/70 text-blue-700 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-slate-900 text-sm">{item.title}</span>
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600 group-hover:bg-blue-200/60 group-hover:text-blue-900">
                          {item.cat}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              );
            })
          ) : (
            <div className="text-center py-10">
              <p className="text-sm font-medium text-slate-600">No results matching &quot;{query}&quot;</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for Dell, Fortinet, CCTV, or Boardroom</p>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span>Search X-Tra Technology solutions catalog</span>
          <span className="hidden sm:inline">Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
