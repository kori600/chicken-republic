/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:h-screen flex items-center pt-20 overflow-hidden bg-[#0a0a0a]">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#dc2626]/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#eab308]/5 rounded-full blur-[100px] -ml-24 -mb-24 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-[#eab308]/10 border border-[#eab308]/20 px-4 py-1.5 rounded-lg mb-8"
            >
              <span className="text-[#eab308] text-[10px] font-black uppercase tracking-[0.2em]">#1 Nigerian Fast Food Brand</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[64px] md:text-[90px] lg:text-[110px] font-black leading-[0.85] tracking-tighter text-white mb-8 font-display"
            >
              HOT. FRESH.<br /><span className="text-[#dc2626]">FAST.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-white/60 text-lg md:text-xl mb-10 max-w-lg leading-relaxed"
            >
              The Refuel Max is back! Experience Nigeria’s favorite crunchy fried chicken delivered to your door in under 30 minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
            >
              <Link
                to="/menu"
                className="bg-[#dc2626] text-white px-12 py-5 rounded-2xl font-black text-lg uppercase shadow-2xl shadow-red-600/30 hover:scale-105 transition-all text-center font-display tracking-widest"
              >
                Get Your Chicken
              </Link>
              <Link
                to="/menu"
                className="bg-transparent border border-white/20 hover:border-white/40 text-white px-12 py-5 rounded-2xl font-bold text-lg uppercase transition-all text-center"
              >
                View Menu
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-16 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-12 h-12 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center text-xs font-bold ${
                    i === 1 ? 'bg-zinc-800' : i === 2 ? 'bg-zinc-700' : 'bg-zinc-600'
                  }`}>
                    {i === 1 ? 'TA' : i === 2 ? 'CO' : 'BJ'}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-white">Trusted by 15M+ Nigerians</p>
                <p className="text-white/40 text-xs">Across 200+ locations nationwide</p>
              </div>
            </motion.div>
          </div>

          {/* Visual Product Area */}
          <div className="w-full lg:w-1/2 flex items-center justify-center relative mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="relative"
            >
              {/* Product Glow */}
              <div className="w-[300px] md:w-[480px] h-[300px] md:h-[480px] bg-[#dc2626]/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[100px]"></div>
              
              <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-zinc-900 rounded-[60px] rotate-3 border border-white/5 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
                
                <span className="text-[100px] md:text-[140px] leading-none mb-4 drop-shadow-2xl">🍗</span>
                <div className="bg-[#dc2626] text-white px-8 py-3 rounded-xl font-black text-2xl md:text-3xl italic -rotate-2 uppercase shadow-xl">
                  REFUEL MAX
                </div>
                <div className="mt-4 text-[#eab308] font-mono text-xl md:text-2xl font-black">
                  ONLY ₦2,500
                </div>
              </div>

              {/* Scarcity Tag */}
              <motion.div 
                animate={{ rotate: [12, 8, 12] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 md:-top-8 md:-right-8 bg-[#eab308] text-black p-4 md:p-6 rounded-[2rem] rotate-12 shadow-2xl font-black flex flex-col items-center"
              >
                <span className="text-[10px] md:text-xs uppercase tracking-widest">Limited</span>
                <span className="text-xl md:text-3xl font-black">20% OFF</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
