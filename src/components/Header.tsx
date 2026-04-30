/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Locations', path: '/locations' },
    { name: 'Offers', path: '/offers' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-xl border-white/10 py-3' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group flex-col items-start leading-none">
          <span className="text-2xl font-black text-[#dc2626] tracking-tighter font-display uppercase">CHICKEN</span>
          <span className="text-xl font-bold text-[#eab308] tracking-[0.2em] font-display uppercase">REPUBLIC</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-[#dc2626] ${
                location.pathname === link.path ? 'text-[#dc2626]' : 'text-white/70'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-xl transition-all hover:bg-white/5 group"
          >
            <ShoppingCart className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#dc2626] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0a0a0a]">
                {cartCount}
              </span>
            )}
          </button>
          <Link
            to="/order"
            className="bg-[#dc2626] text-white px-8 py-3 rounded-full font-black uppercase text-xs tracking-widest hover:bg-[#b91c1c] transition-all shadow-xl shadow-red-600/20"
          >
            Order Now
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-xl bg-white/5 border border-white/10"
          >
            <ShoppingCart className="w-5 h-5 text-white" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-[#dc2626] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0a0a0a]"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-1 rounded-md text-white"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0a0a0a] flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-white/10">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black text-[#dc2626] tracking-tighter font-display uppercase">CHICKEN</span>
                <span className="text-xl font-bold text-[#eab308] tracking-[0.2em] font-display uppercase">REPUBLIC</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 border border-white/10 rounded-full text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 flex flex-col p-8 gap-8 text-center justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-black text-white hover:text-[#dc2626] tracking-tighter uppercase transition-colors font-display"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/order"
                onClick={() => setIsOpen(false)}
                className="bg-[#dc2626] text-white py-5 rounded-2xl text-xl font-black tracking-widest shadow-2xl shadow-red-600/30 uppercase"
              >
                ORDER ONLINE
              </Link>
            </div>
            <div className="p-10 bg-white/5 border-t border-white/10 flex flex-col gap-6 text-white/50">
              <div className="flex items-center gap-4 justify-center text-sm font-bold tracking-widest uppercase">
                <MapPin className="w-5 h-5 text-[#eab308]" />
                <span>Store Finder</span>
              </div>
              <div className="flex items-center gap-4 justify-center text-sm font-bold tracking-widest uppercase">
                <Phone className="w-5 h-5 text-[#eab308]" />
                <span>0800-CHICKEN</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
