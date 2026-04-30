/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { STORE_LOCATIONS } from '../constants';
import { motion } from 'motion/react';

export default function Locations() {
  return (
    <main className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-full h-full bg-glow-yellow opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mb-20">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-none font-display">FIND A <span className="text-[#dc2626]">REPUBLIC</span></h1>
          <p className="text-white/40 font-bold text-lg uppercase tracking-widest">Locate the nearest outlet for a soulfully spicy experience.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* List */}
          <div className="space-y-8 overflow-y-auto max-h-[700px] pr-6 custom-scrollbar">
            {STORE_LOCATIONS.map((store, idx) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 p-10 rounded-[3rem] border border-white/5 hover:border-[#dc2626]/50 transition-all group backdrop-blur-sm"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black text-white uppercase tracking-tight">{store.name}</h3>
                    <div className="flex items-start gap-3 text-white/40 font-bold uppercase text-xs tracking-widest leading-relaxed">
                      <MapPin className="w-5 h-5 text-[#eab308] shrink-0" />
                      <span>{store.address}, {store.city}</span>
                    </div>
                  </div>
                  <button className="bg-white/10 p-4 rounded-[1.5rem] border border-white/10 text-white hover:bg-[#dc2626] transition-all shadow-xl">
                    <Navigation className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4 group/item">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover/item:text-[#eab308] transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-black text-white uppercase tracking-widest">{store.phone}</span>
                  </div>
                  <div className="flex items-center gap-4 group/item">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover/item:text-[#eab308] transition-colors">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-black text-white uppercase tracking-widest">8:00 AM - 10:00 PM</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="bg-zinc-900 rounded-[4rem] overflow-hidden min-h-[500px] flex items-center justify-center relative border border-white/5 shadow-inner">
             <div className="text-center p-16 relative z-10">
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-24 h-24 bg-[#dc2626] rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(220,38,38,0.4)]"
                >
                  <MapPin className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-6">Interactive Map</h3>
                <p className="text-white/40 max-w-xs mx-auto font-bold uppercase text-[10px] tracking-[0.3em] leading-relaxed">Map functionality loads here with real-time outlet coverage.</p>
             </div>
             {/* Decorative grid */}
             <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          </div>
        </div>
      </div>
    </main>
  );
}
