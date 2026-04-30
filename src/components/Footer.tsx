/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#dc2626]/5 rounded-full blur-[120px] pointer-events-none -mr-48 -mb-48"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link to="/" className="flex flex-col leading-none">
              <span className="text-3xl font-black text-[#dc2626] tracking-tighter underline decoration-[#eab308] decoration-4 underline-offset-4">CHICKEN</span>
              <span className="text-2xl font-bold text-[#eab308] tracking-[0.2em] mt-1">REPUBLIC</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed font-medium">
              Nigeria's favorite stop for quick, tasty, and soulful fried chicken. Experience the crunchy legend!
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#dc2626] hover:border-[#dc2626] transition-all group">
                  <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col gap-6">
            <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">APP SPECIALS</span>
            <ul className="space-y-4 font-bold text-sm">
              <li><Link to="/menu" className="hover:text-[#dc2626] transition-colors">Buy 1 Get 1 Free Rice</Link></li>
              <li><Link to="/offers" className="hover:text-[#dc2626] transition-colors">Happy Hour Deals</Link></li>
              <li><Link to="/menu" className="hover:text-[#dc2626] transition-colors">Family Feast Bundle</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col gap-6">
             <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">SUPPORT & MORE</span>
             <ul className="space-y-4 font-bold text-sm">
                <li><Link to="/locations" className="underline decoration-[#eab308] underline-offset-4 decoration-2">Find Nearest Outlet</Link></li>
                <li><Link to="/contact" className="hover:text-[#dc2626] transition-colors">Customer Care</Link></li>
                <li><Link to="/careers" className="hover:text-[#dc2626] transition-colors">Join the Republic (Careers)</Link></li>
             </ul>
          </div>

          {/* App Download */}
          <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 flex flex-col gap-6">
             <div className="flex flex-col gap-1">
                <span className="text-xs font-black uppercase tracking-widest text-[#dc2626]">Get the App</span>
                <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Exclusive deals inside</span>
             </div>
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2.5 shadow-xl">
                 <div className="w-full h-full bg-black rounded-sm flex items-center justify-center">
                    <span className="text-[10px] font-black text-white">APP</span>
                 </div>
               </div>
               <div className="flex flex-col">
                  <span className="text-[10px] font-black text-white/60">DOWNLOAD ON</span>
                  <span className="text-xs font-black text-white">PLAY STORE</span>
               </div>
             </div>
             <button className="w-full bg-[#dc2626] py-4 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-red-600/20 hover:scale-105 transition-transform">
               Install App Now
             </button>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4 bg-white/5 px-5 py-2 rounded-full border border-white/10">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-mono text-white/50 uppercase tracking-tighter">Express Delivery Active: 22m Avg</span>
           </div>
           
           <div className="flex gap-8 text-[10px] font-black text-white/30 uppercase tracking-widest">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Cookies</a>
              <span>© {new Date().getFullYear()} Chicken Republic</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
