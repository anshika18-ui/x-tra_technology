"use client";

import React from "react";
import { X, CheckCircle, ArrowRight, Shield, Server, Network, Video, Printer, Lock, Cpu, Headphones, Layers, Monitor } from "lucide-react";

export interface ServiceDetail {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ElementType;
  oemPartners: string[];
  features: string[];
  specs: { label: string; value: string }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "hardware",
    title: "Enterprise Hardware",
    category: "Hardware Solutions",
    shortDesc: "Dell Laptops, Desktops, Servers, Storage and complete IT infrastructure solutions.",
    fullDesc: "Provision your business with enterprise-class compute and storage infrastructure. We specialize in Dell Technologies business laptops, high-performance desktops, PowerEdge servers, and storage solutions.",
    icon: Server,
    oemPartners: ["Dell Technologies", "Intel Enterprise", "NVIDIA", "Seagate"],
    features: [
      "Dell Latitude, Vostro & Precision Workstations",
      "PowerEdge Rack & Tower Server Deployment",
      "SAN / NAS Storage Configuration",
      "Hardware AMC & On-site Spares Support"
    ],
    specs: [
      { label: "Deployment Speed", value: "< 48 Hours" },
      { label: "Hardware Warranty", value: "Up to 5 Years OEM" },
      { label: "Support Tier", value: "24/7 On-Site Spares" }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Solutions",
    category: "Security Solutions",
    shortDesc: "Fortinet, Sophos, Trend Micro solutions for next-gen threat protection and Zero Trust.",
    fullDesc: "Protect your enterprise against cyber threats with next-generation firewalls, automated SOC, SIEM/SOAR threat intelligence, and Zero Trust security.",
    icon: Shield,
    oemPartners: ["Fortinet", "Sophos", "Trend Micro", "Zscaler", "Netskope"],
    features: [
      "Fortinet & Sophos Next-Gen Firewalls",
      "Zero Trust Network Access (ZTNA)",
      "Endpoint Security & EDR / XDR",
      "SIEM & 24/7 Security Monitoring"
    ],
    specs: [
      { label: "Inspection Speed", value: "100+ Gbps Threat Defense" },
      { label: "Architecture", value: "Zero Trust Architecture" },
      { label: "Compliance", value: "ISO 27001 & SOC 2 Ready" }
    ]
  },
  {
    id: "networking",
    title: "Networking Solutions",
    category: "Network Infrastructure",
    shortDesc: "Enterprise networks, switches, routers, Wi-Fi, structured cabling and more.",
    fullDesc: "Build reliable high-speed network backbones. We supply, configure, and maintain managed switches, enterprise routers, Wi-Fi 6/7 access points, and structured Cat6/Fiber cabling.",
    icon: Network,
    oemPartners: ["Cisco", "D-Link", "Fortinet Networking", "CommScope", "Delta"],
    features: [
      "Enterprise Managed Switches & Core Routers",
      "Wi-Fi 6 / Wi-Fi 7 High-Density Wireless",
      "Structured Fiber & Copper Cabling",
      "Network Redundancy & Load Balancing"
    ],
    specs: [
      { label: "Bandwidth Support", value: "10G / 40G Core" },
      { label: "Coverage", value: "Zero Dead Zones" },
      { label: "Uptime SLA", value: "99.999% Core Network" }
    ]
  },
  {
    id: "boardroom",
    title: "Boardroom Solutions",
    category: "Collaboration Systems",
    shortDesc: "Video conferencing, interactive panels, video walls, projectors and meeting room automation.",
    fullDesc: "Modernize executive meeting spaces into smart collaboration hubs with 4K interactive touch panels, video walls, PTZ cameras, and room automation controls.",
    icon: Video,
    oemPartners: ["Poly", "Logitech", "Epson", "Samsung", "Crestron"],
    features: [
      "4K Interactive Flat Touch Panels",
      "Direct-View LED Video Walls",
      "Microsoft Teams & Zoom Room Setup",
      "Automated Audio, Video & Room Control"
    ],
    specs: [
      { label: "Resolution", value: "4K UHD Crisp Clarity" },
      { label: "Platform Support", value: "Teams / Zoom / Webex" },
      { label: "Audio Tech", value: "AI Noise Suppression" }
    ]
  },
  {
    id: "printing",
    title: "Printing Solutions",
    category: "Document Automation",
    shortDesc: "Epson, Brother printers, scanners and MFDs for efficient document management.",
    fullDesc: "Streamline printing and document capture with heavy-duty enterprise printers, scanners, multi-function devices (MFDs), and managed print services.",
    icon: Printer,
    oemPartners: ["Epson", "Brother", "Canon", "HP"],
    features: [
      "Epson Heat-Free EcoTank Printers",
      "Brother Heavy-Duty Laser MFDs",
      "High-Speed Document Scanners",
      "Managed Print & Automatic Ink/Toner Supply"
    ],
    specs: [
      { label: "Print Speed", value: "Up to 100 ppm" },
      { label: "Energy Savings", value: "Up to 85% vs Laser" },
      { label: "Security", value: "PIN & Badge Authentication" }
    ]
  },
  {
    id: "security-systems",
    title: "Security Systems",
    category: "Physical Security",
    shortDesc: "CCTV, fire safety, access control and integrated security solutions.",
    fullDesc: "Safeguard physical premises with AI-powered IP CCTV cameras, touchless biometric access control, fire safety alarms, and centralized monitoring.",
    icon: Lock,
    oemPartners: ["Hikvision", "CP PLUS", "Honeywell", "Bosch"],
    features: [
      "AI-Powered IP CCTV Cameras with Night Vision",
      "Biometric & RFID Access Control Gates",
      "Integrated Fire Detection Alarms",
      "Multi-Site Central Security Command"
    ],
    specs: [
      { label: "Video Clarity", value: "4K AI IP Cameras" },
      { label: "Retention", value: "30-90 Days NVR Storage" },
      { label: "Integration", value: "Unified Access & CCTV" }
    ]
  },
  {
    id: "consulting",
    title: "IT Consulting",
    category: "Enterprise Strategy",
    shortDesc: "Consulting, planning, designing and implementing future-ready IT solutions.",
    fullDesc: "Leverage expert advice from experienced IT architects. We conduct infrastructure audits, design IT blueprints, manage migrations, and advise on hardware roadmaps.",
    icon: Cpu,
    oemPartners: ["Global OEM Partners"],
    features: [
      "Infrastructure & Security Health Audit",
      "Custom Datacenter Blueprint Design",
      "Vendor & License Lifecycle Management",
      "Migration & Deployment Planning"
    ],
    specs: [
      { label: "Architect Experience", value: "15+ Years Industry" },
      { label: "Audit SLA", value: "Detailed 360 Report" },
      { label: "Scope", value: "Hardware to Cloud" }
    ]
  },
  {
    id: "support",
    title: "Support & Maintenance",
    category: "Managed Services",
    shortDesc: "On-site support, AMC, training and 24/7 technical assistance for peace of mind.",
    fullDesc: "Ensure zero downtime with dedicated Annual Maintenance Contracts (AMC). Our engineers provide rapid on-site assistance, spares replacement, and preventive maintenance.",
    icon: Headphones,
    oemPartners: ["X-Tra Support Team"],
    features: [
      "Comprehensive & Non-Comprehensive AMC",
      "24/7 Helpdesk & Rapid Engineer Dispatch",
      "Quarterly Maintenance & Health Audits",
      "Dedicated Spares Inventory Stock"
    ],
    specs: [
      { label: "Response SLA", value: "< 30 Mins Emergency" },
      { label: "Support Coverage", value: "24/7 / 365 Days" },
      { label: "Spare Parts", value: "Dedicated Buffer Stock" }
    ]
  },
  {
    id: "software",
    title: "Software Solutions",
    category: "Digital Platforms",
    shortDesc: "Endpoint security, SIEM, SOAR and digital automation platforms.",
    fullDesc: "Deploy software licenses and digital automation platforms. From endpoint security suites to SIEM log analytics and Microsoft 365 enterprise tools.",
    icon: Layers,
    oemPartners: ["Trend Micro", "Sophos Central", "Microsoft 365", "VMware"],
    features: [
      "Centralized Endpoint Protection Control",
      "SIEM / SOAR Log Collector Integration",
      "Microsoft 365 Deployment & Support",
      "Virtualization & Hypervisor Licensing"
    ],
    specs: [
      { label: "Deployment", value: "Automated Push Install" },
      { label: "Licensing", value: "Flexible Subscription" },
      { label: "Management", value: "Single Dashboard" }
    ]
  },
  {
    id: "multimedia",
    title: "Multimedia Solutions",
    category: "Display Tech",
    shortDesc: "Projectors, large format displays, interactive whiteboards/panels and more.",
    fullDesc: "Transform auditoriums, classrooms, and public spaces with high-lumens laser projectors, commercial LED displays, and interactive touch whiteboards.",
    icon: Monitor,
    oemPartners: ["Epson", "BenQ", "Samsung", "LG"],
    features: [
      "High-Brightness Laser Projectors",
      "Commercial LED Displays & Signage",
      "Interactive Smart Whiteboards",
      "Wireless Screen Sharing & Audio"
    ],
    specs: [
      { label: "Brightness", value: "Up to 15,000 Lumens" },
      { label: "Lifespan", value: "20,000+ Laser Hours" },
      { label: "Warranty", value: "3 Years Comprehensive" }
    ]
  }
];

interface ServiceModalProps {
  serviceId: string | null;
  onClose: () => void;
  onOpenContactModal: () => void;
}

export default function ServiceModal({ serviceId, onClose, onOpenContactModal }: ServiceModalProps) {
  if (!serviceId) return null;
  const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
  const IconComponent = service.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md transition-opacity">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-[#0A4D9D] text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-xs uppercase tracking-widest font-bold text-sky-300">
            {service.category}
          </div>
          <div className="flex items-center space-x-4 mt-2">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-sky-300">
              <IconComponent className="w-7 h-7" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{service.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-slate-800">
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Overview</h4>
            <p className="text-slate-600 leading-relaxed text-base">{service.fullDesc}</p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">Key Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feat, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-slate-800">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-3">Specifications</h4>
            <div className="grid grid-cols-3 gap-3">
              {service.specs.map((sp, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-center">
                  <div className="text-[11px] text-blue-800 font-semibold uppercase">{sp.label}</div>
                  <div className="text-sm font-extrabold text-[#0A4D9D] mt-0.5">{sp.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button onClick={onClose} className="text-xs font-bold text-slate-500 hover:text-slate-800 px-4 py-2">
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenContactModal();
            }}
            className="flex items-center space-x-2 px-6 py-3 rounded-full bg-[#1565C0] hover:bg-blue-600 text-white font-semibold text-sm shadow-lg"
          >
            <span>Inquire For {service.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
