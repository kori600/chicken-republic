/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { motion } from 'motion/react';
import { Search, Filter } from 'lucide-react';

export default function Menu({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Chicken', 'Rice', 'Snacks', 'Drinks', 'Combos'];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-full h-full bg-glow-red opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase leading-none font-display">OUR <span className="text-[#dc2626]">MENU</span></h1>
          <p className="text-white/40 font-bold text-lg uppercase tracking-widest">The legend's selection of spicy chicken, flavorful rice, and soulful snacks.</p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10 mb-20 sticky top-24 z-30 bg-[#0a0a0a]/80 backdrop-blur-xl py-6 border-b border-white/10">
          <div className="flex gap-3 overflow-x-auto pb-4 xl:pb-0 w-full xl:w-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-[#dc2626] text-white shadow-xl shadow-red-600/30' 
                    : 'bg-white/5 text-white/50 border border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full xl:w-[450px]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
            <input
              type="text"
              placeholder="Search something spicy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-[2rem] pl-16 pr-6 py-5 focus:border-[#dc2626] outline-none transition-all font-black text-white uppercase text-xs tracking-widest placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {filteredItems.map(item => (
              <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center flex flex-col items-center">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8">
               <Search className="w-10 h-10 text-white/20" />
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-4">No results for "{searchQuery}"</h3>
            <p className="text-white/40 font-medium mb-8">Maybe try searching for 'Chicken' or 'Rice'?</p>
            <button 
              onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
              className="bg-[#dc2626] text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-red-600/20"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
