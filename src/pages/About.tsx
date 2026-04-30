/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Users, Target, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-full h-full bg-glow-red opacity-10 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 lg:px-10 relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-[#dc2626] font-black uppercase tracking-[0.5em] text-[10px] mb-8 block">Our Identity</span>
            <h1 className="text-7xl md:text-9xl font-black text-white mb-10 tracking-tighter leading-[0.85] uppercase font-display">
              WHO WE <br /><span className="text-[#dc2626]">ARE.</span>
            </h1>
            <p className="text-2xl text-white/40 font-bold leading-relaxed max-w-2xl uppercase tracking-tight">
              Chicken Republic is more than a restaurant; it's a movement focused on delivering delicious, soulful meals that reflect the bold spirit of West Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[4rem] overflow-hidden shadow-[0_0_100px_rgba(220,38,38,0.1)] border-4 border-white/5 relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1200" 
                alt="Kitchen" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </motion.div>
            <div className="space-y-12">
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/5 px-6 py-2 rounded-full">
                <div className="w-2 h-2 bg-[#dc2626] rounded-full animate-pulse"></div>
                <span className="text-white font-black uppercase tracking-widest text-[10px]">Founded in 2004</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase font-display">ROOTED IN FLAVOR, <br />DRIVEN BY SERVICE.</h2>
              <p className="text-white/40 text-xl leading-relaxed font-bold uppercase tracking-tight">
                We started with a simple belief: everyone deserves access to high-quality, delicious meals that don't break the bank. Today, we are one of Africa's fastest-growing chicken brands, known for our 'Soulfully Spicy' recipe that has captured the hearts of millions.
              </p>
              <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/5">
                <div>
                  <h4 className="text-6xl font-black text-[#dc2626] mb-2 tracking-tighter">150+</h4>
                  <p className="text-white/30 font-black uppercase text-[10px] tracking-[0.3em]">Cities Covered</p>
                </div>
                <div>
                  <h4 className="text-6xl font-black text-[#dc2626] mb-2 tracking-tighter">5000+</h4>
                  <p className="text-white/30 font-black uppercase text-[10px] tracking-[0.3em]">Republicans Staff</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-glow-yellow opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-24">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase font-display">OUR SOUL VALUES</h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm">The principles that guide every meal we serve and every store we open.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Heart className="w-8 h-8" />, title: "Passion", desc: "We love what we do and we serve it with heart." },
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Integrity", desc: "Honesty and transparency in every transaction." },
              { icon: <Target className="w-8 h-8" />, title: "Excellence", desc: "Setting the standard for QSR across the continent." },
              { icon: <Users className="w-8 h-8" />, title: "Community", desc: "Empowering locals and giving back to the republic." }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-12 rounded-[3.5rem] border border-white/5 hover:border-[#dc2626]/30 transition-all backdrop-blur-md group"
              >
                <div className="bg-[#dc2626] w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-10 shadow-[0_0_30px_rgba(220,38,38,0.4)] group-hover:scale-110 transition-transform">
                  <span className="text-white">{value.icon}</span>
                </div>
                <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tight">{value.title}</h3>
                <p className="text-white/40 font-bold leading-relaxed uppercase text-xs tracking-widest">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
