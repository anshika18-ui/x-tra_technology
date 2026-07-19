"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Enterprise Hardware",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "Enterprise Hardware",
        message: "",
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Contact Cards & Location */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-100 text-[#0A4D9D] text-xs font-bold uppercase tracking-wider">
                GET IN TOUCH
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Connect With Our IT Experts
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Have a query about hardware procurement, firewall deployment, AMC contracts, or boardroom setup? Visit our office or reach out today.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-blue-50 text-[#0A4D9D] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">Corporate Office</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Shop No. 33, 2nd Floor, Friends Plaza, <br />
                    75 A, Rajpur Road, Dehradun - 248001, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-blue-50 text-[#0A4D9D] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">Direct Phone Hotline</h4>
                  <div className="text-xs text-slate-600 mt-1 space-y-0.5 font-medium">
                    <div>+91 9557791015</div>
                    <div>+91 9761047129</div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-blue-50 text-[#0A4D9D] shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">Email Inquiries</h4>
                  <div className="text-xs text-slate-600 mt-1 space-y-0.5 font-medium">
                    <div>sales@xtratechnology.com</div>
                    <div>x-trachddn@gmail.com</div>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-blue-50 text-[#0A4D9D] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">Business Hours</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Monday – Saturday: 9:30 AM – 7:30 PM <br />
                    24/7 AMC Emergency Dispatch Active
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">Send Us a Message</h3>
              <p className="text-xs text-slate-500 mt-1 mb-6">
                Tell us about your IT project requirements and we will send a customized proposal.
              </p>

              {submitted ? (
                <div className="text-center py-16 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-slate-900">Thank You!</h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Your message has been sent successfully. Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Company Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Enterprise Ltd."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Domain Interest *</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D] bg-white"
                    >
                      <option value="Enterprise Hardware">Enterprise Hardware (Dell Laptops / Servers)</option>
                      <option value="Cybersecurity">Cybersecurity (Fortinet / Sophos)</option>
                      <option value="Networking">Networking Solutions</option>
                      <option value="Boardroom">Boardroom Solutions</option>
                      <option value="Printing">Printing Solutions (Epson / Brother)</option>
                      <option value="Support & AMC">AMC Support Contracts</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Message / Details</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Explain your technical requirements, product models, or timeline..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0A4D9D] focus:ring-1 focus:ring-[#0A4D9D]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#0A4D9D] hover:bg-[#1565C0] text-white font-extrabold text-sm shadow-xl flex items-center justify-center space-x-2 transition-colors"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
