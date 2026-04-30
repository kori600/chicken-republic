/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Twitter, Facebook, Send } from 'lucide-react';

export default function Contact() {
  return (
    <main className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-glow-red opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Info */}
          <div>
            <div className="max-w-2xl mb-24">
              <span className="text-[#dc2626] font-black uppercase tracking-[0.5em] text-[10px] mb-8 block">Get in touch</span>
              <h1 className="text-7xl md:text-9xl font-black text-white mb-10 tracking-tighter leading-[0.85] uppercase font-display">
                LET'S <br /><span className="text-[#dc2626]">TALK.</span>
              </h1>
              <p className="text-2xl text-white/40 font-bold leading-relaxed uppercase tracking-tight">
                Got questions, feedback, or just want to tell us how much you love our chicken? We're all ears!
              </p>
            </div>

            <div className="space-y-16">
              <div className="flex items-start gap-8 group">
                <div className="w-20 h-20 bg-white/5 border border-white/5 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:border-[#dc2626]/50 transition-all">
                  <MapPin className="w-8 h-8 text-[#dc2626]" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Visit Us</h4>
                  <p className="text-white/40 font-bold uppercase text-xs tracking-widest leading-relaxed">123 Brand Avenue, Victoria Island, Lagos, Nigeria.</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-20 h-20 bg-white/5 border border-white/5 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:border-[#dc2626]/50 transition-all">
                  <Phone className="w-8 h-8 text-[#dc2626]" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Call Us</h4>
                  <p className="text-white/40 font-bold uppercase text-xs tracking-widest leading-relaxed">0800-CHICKEN-REP (Free for all networks)</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-20 h-20 bg-white/5 border border-white/5 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:border-[#dc2626]/50 transition-all">
                  <Mail className="w-8 h-8 text-[#dc2626]" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Email Us</h4>
                  <p className="text-white/40 font-bold uppercase text-xs tracking-widest leading-relaxed">hello@chicken-republic.com</p>
                </div>
              </div>
            </div>

            <div className="mt-24 pt-16 border-t border-white/5">
               <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] mb-10">Follow the Republic</h4>
               <div className="flex gap-6">
                  <a href="#" className="w-14 h-14 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center hover:bg-[#dc2626] hover:text-white transition-all"><Facebook className="w-6 h-6" /></a>
                  <a href="#" className="w-14 h-14 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center hover:bg-[#dc2626] hover:text-white transition-all"><Instagram className="w-6 h-6" /></a>
                  <a href="#" className="w-14 h-14 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-center hover:bg-[#dc2626] hover:text-white transition-all"><Twitter className="w-6 h-6" /></a>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/5 p-12 lg:p-20 rounded-[5rem] border border-white/5 shadow-2xl relative overflow-hidden backdrop-blur-xl">
             <div className="relative z-10">
                <h3 className="text-4xl font-black text-white mb-12 tracking-tight uppercase font-display">SEND A MESSAGE</h3>
                <form className="space-y-10">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                         <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] px-2">Your Name</label>
                         <input type="text" className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#dc2626] font-black text-white uppercase text-xs tracking-widest placeholder:text-white/10" placeholder="NAME EX: TUNDE..." />
                      </div>
                      <div className="space-y-4">
                         <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] px-2">Your Email</label>
                         <input type="email" className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#dc2626] font-black text-white uppercase text-xs tracking-widest placeholder:text-white/10" placeholder="EMAIL ADDRESS..." />
                      </div>
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] px-2">Subject</label>
                      <div className="relative">
                         <select className="w-full bg-black/40 border border-white/5 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#dc2626] font-black text-white uppercase text-xs tracking-widest appearance-none">
                            <option>General Inquiry</option>
                            <option>Feedback</option>
                            <option>Complaints</option>
                            <option>Business Opportunity</option>
                         </select>
                         <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                            <Send className="w-4 h-4 text-white/20 rotate-90" />
                         </div>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] px-2">Message</label>
                      <textarea rows={6} className="w-full bg-black/40 border border-white/5 rounded-[2rem] px-8 py-6 outline-none focus:border-[#dc2626] font-black text-white uppercase text-xs tracking-widest placeholder:text-white/10 resize-none" placeholder="WHAT'S ON YOUR MIND?"></textarea>
                   </div>
                   <button className="w-full bg-[#dc2626] text-white py-6 rounded-[2rem] font-black text-sm uppercase tracking-[0.4em] shadow-[0_0_50px_rgba(220,38,38,0.3)] hover:bg-red-700 transition-all flex items-center justify-center gap-4 group">
                      SEND MESSAGE
                      <Send className="w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                   </button>
                </form>
             </div>
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-full h-full bg-glow-red opacity-5 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
