"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "X-Tra Technology transformed our corporate office infrastructure. They deployed 150+ Dell workstations, Fortinet firewalls, and built our executive boardroom with 4K video walls seamlessly within budget.",
    author: "Rajesh Malhotra",
    role: "Chief Technology Officer",
    company: "Apex Global Logistics",
    stars: 5,
  },
  {
    quote: "Their cybersecurity consultation and Sophos Firewall deployment gave us 100% confidence. Their response time under AMC is unmatched — engineers arrive within 20 minutes whenever needed.",
    author: "Dr. Ananya Sharma",
    role: "Director of Health IT",
    company: "Metro Healthcare Group",
    stars: 5,
  },
  {
    quote: "Outfitting 30+ smart classrooms with Epson laser projectors and interactive panels was executed flawlessly. X-Tra Technology is our trusted long-term IT infrastructure partner.",
    author: "Vikramaditya Verma",
    role: "Head of Infrastructure",
    company: "Himalayan Educational Trust",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100 text-[#0A4D9D] text-xs font-bold uppercase tracking-wider mb-4">
          CLIENT SUCCESS STORIES
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-12">
          Trusted By Enterprise Leaders
        </h2>

        {/* Carousel Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl relative text-left max-w-3xl mx-auto">
          <Quote className="w-12 h-12 text-blue-200 absolute top-6 right-8 opacity-60" />

          {/* Stars */}
          <div className="flex space-x-1 mb-6">
            {[...Array(TESTIMONIALS[current].stars)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Quote text */}
          <p className="text-slate-700 text-lg sm:text-xl font-medium leading-relaxed italic mb-8">
            &ldquo;{TESTIMONIALS[current].quote}&rdquo;
          </p>

          {/* Author */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-6">
            <div>
              <div className="font-extrabold text-slate-900 text-base">{TESTIMONIALS[current].author}</div>
              <div className="text-xs text-slate-500 font-medium">
                {TESTIMONIALS[current].role} • <span className="text-[#0A4D9D] font-bold">{TESTIMONIALS[current].company}</span>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={prev}
                className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0A4D9D] hover:text-white text-slate-600 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="p-2.5 rounded-full bg-slate-100 hover:bg-[#0A4D9D] hover:text-white text-slate-600 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
