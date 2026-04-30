/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Tag, Clock, Flame, Sparkles } from 'lucide-react';

export default function Offers() {
  const deals = [
    {
      title: "Double Treat Monday",
      desc: "Get 2 Pieces of chicken for the price of 1 every Monday morning.",
      code: "MONDAYBOGO",
      color: "bg-[#E31837]",
      badge: "HOT DEAL"
    },
    {
      title: "Students Combo",
      desc: "Show your ID and get 15% off any Refuel Meal deal.",
      code: "STUDENT15",
      color: "bg-[#27251F]",
      badge: "STUDENT EXCLUSIVE"
    },
    {
      title: "Family Bucket Special",
      desc: "8 Pieces + Large Sides + Drinks for only ₦11,000 this weekend.",
      code: "FAMILYWEEKEND",
      color: "bg-[#FFC72C]",
      badge: "LIMITED TIME"
    }
  ];

  return (
    <main className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-glow-red opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="max-w-4xl mb-24">
          <span className="text-[#dc2626] font-black uppercase tracking-[0.5em] text-[10px] mb-8 block">Exclusive Promotions</span>
          <h1 className="text-7xl md:text-9xl font-black text-white mb-6 tracking-tighter uppercase leading-[0.85] font-display">
            REPUBLIC <br /><span className="text-[#dc2626]">DEALS.</span>
          </h1>
          <p className="text-2xl text-white/40 font-bold uppercase tracking-tight">Big flavor doesn't have to mean big bills. Join the republic of value.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {deals.map((deal, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white/5 border border-white/10 rounded-[4rem] p-12 text-white relative overflow-hidden flex flex-col h-full group hover:border-[#dc2626]/50 transition-all backdrop-blur-md`}
            >
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-30 transition-opacity">
                <Tag className="w-16 h-16 text-[#dc2626]" />
              </div>
              
              <div className="mb-auto relative z-10">
                <div className="inline-flex items-center gap-2 bg-[#dc2626]/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-10 border border-[#dc2626]/20">
                  <span className="text-[#dc2626] text-[10px] font-black uppercase tracking-widest">
                    {deal.badge}
                  </span>
                </div>
                <h3 className="text-4xl font-black mb-6 leading-tight uppercase tracking-tight font-display">{deal.title}</h3>
                <p className="text-white/40 font-bold text-sm leading-relaxed uppercase tracking-widest">{deal.desc}</p>
              </div>

              <div className="mt-16 space-y-6 relative z-10">
                <div className="bg-black/40 border border-white/5 p-6 rounded-[2rem] flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Promo Code</span>
                  <span className="font-black text-2xl tracking-[0.2em] text-[#eab308]">{deal.code}</span>
                </div>
                <button className="w-full py-6 rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] bg-[#dc2626] text-white hover:bg-red-700 transition-all shadow-[0_0_40px_rgba(220,38,38,0.3)]">
                  REDEEM NOW
                </button>
              </div>

              {/* Decorative backgrounds */}
              <div className={`absolute bottom-[-10%] right-[-10%] w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-20 ${idx === 0 ? 'bg-red-600' : idx === 1 ? 'bg-zinc-600' : 'bg-yellow-600'}`}></div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 bg-white/5 border border-white/5 rounded-[5rem] p-16 lg:p-32 flex flex-col xl:flex-row items-center justify-between gap-16 backdrop-blur-xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-glow-yellow opacity-5 pointer-events-none"></div>
           <div className="max-w-2xl relative z-10">
              <h2 className="text-6xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.9] font-display">NEVER MISS <br />A BITE.</h2>
              <p className="text-white/40 font-bold text-lg mb-12 uppercase tracking-tight">Sign up for our 'Soulfully Spiced' newsletter and get instant notifications on new deals and seasonal menu drops.</p>
              <div className="flex flex-col sm:flex-row gap-4 p-3 bg-black/40 border border-white/5 rounded-[2.5rem] backdrop-blur-xl">
                 <input 
                   type="email" 
                   placeholder="YOUR EMAIL ADRESS" 
                   className="flex-1 bg-transparent rounded-2xl px-8 py-5 outline-none font-black text-white placeholder:text-white/20 uppercase text-xs tracking-widest"
                 />
                 <button className="bg-[#dc2626] text-white px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:bg-red-700 transition-all shadow-xl">JOIN NOW</button>
              </div>
           </div>
           <div className="hidden xl:flex gap-8 relative z-10">
              <div className="w-24 h-24 bg-[#eab308] rounded-[2rem] flex items-center justify-center animate-bounce shadow-[0_0_50px_rgba(234,179,8,0.3)]">
                 <Flame className="w-10 h-10 text-black" />
              </div>
              <div className="w-24 h-24 bg-[#dc2626] rounded-[2rem] flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(220,38,38,0.3)] mt-20">
                 <Sparkles className="w-10 h-10 text-white" />
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}
