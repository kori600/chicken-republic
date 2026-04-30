/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Heart, Coffee, Globe } from 'lucide-react';

export default function Careers() {
  const jobs = [
    { title: "Store Manager", location: "Lagos, Ikeja", type: "Full-time" },
    { title: "Customer Service Agent", location: "Abuja", type: "Full-time" },
    { title: "Professional Chef", location: "Port Harcourt", type: "Full-time" },
    { title: "Digital Marketing Lead", location: "Remote / Lagos", type: "Contract" }
  ];

  return (
    <main className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-glow-yellow opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mb-24">
          <span className="text-[#dc2626] font-black uppercase tracking-[0.5em] text-[10px] mb-8 block">Careers</span>
          <h1 className="text-7xl md:text-9xl font-black text-white mb-10 tracking-tighter leading-[0.85] uppercase font-display">
            JOIN THE <br /><span className="text-[#dc2626]">REPUBLIC.</span>
          </h1>
          <p className="text-2xl text-white/40 font-bold uppercase tracking-tight max-w-2xl">Build your career with Africa's fastest-growing brand. We need dreamers, doers, and flavor enthusiasts.</p>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Heart className="w-8 h-8" />, title: "Health First", desc: "Comprehensive health coverage for you and yours." },
            { icon: <Coffee className="w-8 h-8" />, title: "Free Meals", desc: "Enjoy our menu favorites daily on the house." },
            { icon: <Globe className="w-8 h-8" />, title: "Growth", desc: "Clear path for career progression and training." },
            { icon: <Briefcase className="w-8 h-8" />, title: "Fun Culture", desc: "Work in a vibrant, energetic environment." }
          ].map((perk, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white/5 p-12 rounded-[3.5rem] border border-white/5 flex flex-col items-center text-center backdrop-blur-md group hover:border-[#dc2626]/30 transition-all"
             >
                <div className="text-[#dc2626] mb-10 bg-[#dc2626]/10 p-5 rounded-2xl group-hover:scale-110 transition-transform">{perk.icon}</div>
                <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{perk.title}</h3>
                <p className="text-white/40 text-xs font-black uppercase tracking-[0.2em] leading-relaxed">{perk.desc}</p>
             </motion.div>
          ))}
        </div>

        {/* Job Listings */}
        <div className="bg-white/5 border border-white/5 rounded-[4rem] p-12 lg:p-24 overflow-hidden relative backdrop-blur-xl">
          <div className="relative z-10">
            <h2 className="text-5xl font-black text-white mb-16 tracking-tighter uppercase font-display">OPEN POSITIONS</h2>
            <div className="space-y-6">
              {jobs.map((job, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="bg-black/40 border border-white/5 p-10 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-8 group hover:bg-[#dc2626]/10 hover:border-[#dc2626]/30 transition-all cursor-pointer"
                >
                  <div>
                    <h3 className="text-3xl font-black text-white mb-3 uppercase tracking-tight group-hover:text-[#dc2626] transition-colors">{job.title}</h3>
                    <div className="flex gap-6 text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">
                       <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-[#eab308] rounded-full"></div> {job.location}</span>
                       <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div> {job.type}</span>
                    </div>
                  </div>
                  <button className="bg-[#dc2626] text-white px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">APPLY NOW</button>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-full h-full bg-glow-red opacity-5 pointer-events-none"></div>
        </div>
      </div>
    </main>
  );
}
