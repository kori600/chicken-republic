/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Hero from '../components/Hero';
import FoodCard from '../components/FoodCard';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, Zap, Smartphone, Utensils, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) {
  const bestSellers = MENU_ITEMS.filter(item => item.isBestSeller);

  return (
    <main className="bg-[#0a0a0a]">
      <Hero />

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-glow-red opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="w-10 h-10 text-[#dc2626]" />, title: "Lighting Fast", desc: "Our 'Refuel' promise means you get your food fresh and fast, every time." },
              { icon: <Award className="w-10 h-10 text-[#dc2626]" />, title: "Unbeatable Taste", desc: "Our signature West African spice blend makes our chicken legendary." },
              { icon: <Utensils className="w-10 h-10 text-[#dc2626]" />, title: "Real Value", desc: "Quality meals at prices that respect your wallet. That's the Republic way." }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white/5 p-12 rounded-[40px] border border-white/5 flex flex-col items-center text-center backdrop-blur-md"
              >
                <div className="mb-8 bg-[#dc2626]/10 p-5 rounded-2xl">{feature.icon}</div>
                <h3 className="text-2xl font-black mb-4 text-white uppercase tracking-tight">{feature.title}</h3>
                <p className="text-white/40 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-[#dc2626] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Hot Favorites</span>
              <h2 className="text-5xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase font-display">THE TASTE NIGERIA <br /><span className="text-[#dc2626]">CRAVES</span></h2>
            </div>
            <Link to="/menu" className="font-black text-sm uppercase tracking-widest text-white flex items-center gap-3 group border-b-2 border-[#dc2626] pb-2">
              Explore Full Menu
              <Zap className="w-4 h-4 fill-[#dc2626] text-[#dc2626] group-hover:scale-125 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(item => (
              <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Promo */}
      <section className="py-24 px-6 lg:px-10">
        <div className="container mx-auto">
          <div className="bg-[#dc2626] rounded-[4rem] overflow-hidden relative flex flex-col lg:flex-row items-center shadow-[0_0_80px_rgba(220,38,38,0.3)]">
            <div className="p-16 lg:p-28 flex-1 z-10">
              <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-10">
                <span className="text-white text-[10px] font-black uppercase tracking-widest">APP EXCLUSIVE OFFER</span>
              </div>
              <h2 className="text-6xl md:text-7xl font-black text-white mb-10 leading-[0.9] tracking-tighter uppercase font-display">
                GET 20% OFF <br />
                YOUR FIRST <br />
                MOBILE ORDER
              </h2>
              <p className="text-white/80 text-xl mb-12 max-w-md font-medium leading-relaxed">
                Download our app today and join the republic of flavor. Use code <span className="text-[#eab308] font-black underline decoration-2 underline-offset-4">GETCR20</span> at checkout.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="bg-black text-white px-10 py-5 rounded-2xl flex items-center gap-4 font-black uppercase text-xs tracking-widest hover:bg-zinc-900 transition-all border border-white/5 shadow-2xl">
                  <Smartphone className="w-6 h-6 text-[#eab308]" />
                  App Store
                </button>
                <button className="bg-black text-white px-10 py-5 rounded-2xl flex items-center gap-4 font-black uppercase text-xs tracking-widest hover:bg-zinc-900 transition-all border border-white/5 shadow-2xl">
                  <Smartphone className="w-6 h-6 text-[#eab308]" />
                  Play Store
                </button>
              </div>
            </div>
            <div className="lg:absolute lg:right-0 lg:bottom-0 w-full lg:w-1/2 p-16 lg:p-0">
               <motion.img 
                  initial={{ rotate: 10, scale: 0.8, y: 50 }}
                  whileInView={{ rotate: 0, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=800" 
                  alt="App Promotion" 
                  className="rounded-[3rem] shadow-2xl lg:translate-y-28 lg:translate-x-28 border-8 border-white/10"
                  referrerPolicy="no-referrer"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-glow-yellow opacity-10 pointer-events-none"></div>
        <div className="container mx-auto px-6 lg:px-10 text-center relative z-10">
          <h2 className="text-lg font-black mb-20 text-white/30 uppercase tracking-[0.5em]">REAL PEOPLE • REAL FLAVOR</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Tunde O.", review: "Best jollof rice in the city! The chicken is always crispy and spicy exactly how I like it." },
              { name: "Aisha M.", review: "My go-to lunch spot. Affordable, fast, and consistent. The Refuel Max is an absolute steal!" },
              { name: "Chidi E.", review: "Love the app experience. Ordering is seamless and delivery is faster than expected." }
            ].map((t, i) => (
              <div key={i} className="flex flex-col items-center bg-white/5 p-12 rounded-[40px] border border-white/5 backdrop-blur-sm group hover:border-[#eab308]/30 transition-all">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Zap key={s} className="w-5 h-5 fill-[#eab308] text-[#eab308]" />)}
                </div>
                <p className="text-white/60 font-bold text-lg mb-8 leading-relaxed">"{t.review}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-[#dc2626]"></div>
                  <p className="font-black text-white uppercase tracking-widest text-xs">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
