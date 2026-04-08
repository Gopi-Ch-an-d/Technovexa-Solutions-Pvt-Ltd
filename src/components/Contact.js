"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Spinner from "./Spinner";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 sm:px-8 max-w-6xl">

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2 bg-[#2F5D9B] p-10 md:p-14 text-white">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <p className="text-blue-100/80 mb-12 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:bg-white group-hover:text-[#2F5D9B]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200 uppercase font-bold tracking-wider">Email</p>
                    <p className="font-medium">hello@technovexa.com</p>
                  </div>
                </div>


                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:bg-white group-hover:text-[#2F5D9B]">
                    <Phone size={24} />
                  </div>
                  <a href="tel:+917095076699" className="hover:text-blue-200 transition-colors">
                    <p className="text-sm text-blue-200 uppercase font-bold tracking-wider">Phone</p>
                    <p className="font-medium">+91 7095076699</p>
                  </a>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-[#25D366]/20 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:bg-[#25D366] group-hover:text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03a11.811 11.811 0 011.592 5.92L0 24l6.117-1.605a11.803 11.803 0 005.925 1.588h.005c6.631 0 12.026-5.396 12.029-12.03a11.847 11.847 0 00-3.527-8.511z" />
                    </svg>
                  </div>
                  <a href="https://wa.me/917095076699" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200 transition-colors">
                    <p className="text-sm text-blue-200 uppercase font-bold tracking-wider">WhatsApp</p>
                    <p className="font-medium">Message Us</p>
                  </a>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:bg-white group-hover:text-[#2F5D9B]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200 uppercase font-bold tracking-wider">Location</p>
                    <p className="font-medium text-sm leading-relaxed">
                      4th Floor, Urban Blocks Business Center, Plot No.46, Chaitanya Enclave, Khajaguda, Hyderabad, Telangana 500104
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 p-10 md:p-14">
              <form 
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsLoading(true);
                  setTimeout(() => setIsLoading(false), 2000);
                }}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* ... contents same ... */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John"
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D9B]/20 focus:border-[#2F5D9B] transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe"
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D9B]/20 focus:border-[#2F5D9B] transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D9B]/20 focus:border-[#2F5D9B] transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D9B]/20 focus:border-[#2F5D9B] transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[60px] bg-[#2F5D9B] text-white font-bold rounded-xl hover:bg-[#1e4170] transition-all shadow-lg shadow-blue-900/10 active:scale-[0.98] uppercase tracking-widest text-sm flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <Spinner size={20} color="#ffffff" thickness={3} />
                  ) : (
                    <>
                      <span>Send Message Now</span>
                      <Send size={18} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

