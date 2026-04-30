/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { MenuItem } from '../types';

interface FoodCardProps {
  key?: React.Key;
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export default function FoodCard({ item, onAddToCart }: FoodCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-zinc-900/50 backdrop-blur-sm rounded-[32px] overflow-hidden border border-white/5 hover:border-[#dc2626]/50 transition-all group flex flex-col h-full shadow-2xl"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        {item.isBestSeller && (
          <div className="absolute top-5 left-5 bg-[#eab308] text-black text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-xl tracking-widest">
            Best Seller
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-zinc-900 to-transparent"></div>
      </div>
      
      <div className="p-7 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-black text-xl text-white tracking-tight leading-tight font-display uppercase">{item.name}</h3>
          <span className="font-mono text-[#eab308] font-black text-lg">₦{item.price.toLocaleString()}</span>
        </div>
        <p className="text-white/40 text-sm mb-8 flex-1 leading-relaxed">
          {item.description}
        </p>
        <button
          onClick={() => onAddToCart(item)}
          className="w-full flex items-center justify-center gap-3 bg-white/5 text-white font-black py-4 rounded-2xl hover:bg-[#dc2626] transition-all uppercase text-xs tracking-[0.2em] border border-white/10"
        >
          <Plus className="w-5 h-5 text-[#eab308]" />
          Add to Tray
        </button>
      </div>
    </motion.div>
  );
}
