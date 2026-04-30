/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }: CartDrawerProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0a] z-[70] shadow-[0_0_100px_rgba(0,0,0,0.8)] border-l border-white/10 flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-4">
                <ShoppingBag className="w-7 h-7 text-[#dc2626]" />
                <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Your Tray</h2>
                  <p className="text-[#eab308] text-[10px] font-black uppercase tracking-widest leading-none mt-1">
                    {cart.reduce((s, i) => s + i.quantity, 0)} Items Ready
                  </p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-8">
                  <div className="w-32 h-32 bg-white/5 rounded-[40px] flex items-center justify-center border border-white/5">
                    <span className="text-6xl grayscale opacity-30">🍗</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase">Your tray is empty</h3>
                    <p className="text-white/40 text-sm mt-2 font-medium">Add some soulful spiciness to your life!</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-[#dc2626] text-white px-10 py-4 rounded-2xl font-black uppercase text-sm tracking-widest shadow-2xl shadow-red-600/20"
                  >
                    View Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6 group relative">
                    <div className="w-24 h-24 rounded-[2rem] overflow-hidden shrink-0 border border-white/10 shadow-xl group-hover:border-[#dc2626]/50 transition-colors">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-black text-white text-lg tracking-tight leading-tight">{item.name}</h4>
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          className="text-white/20 hover:text-[#dc2626] transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 text-white/50 hover:text-[#eab308] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-black text-white w-5 text-center text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 text-white/50 hover:text-[#eab308] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="font-black text-[#eab308] text-lg">₦{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/10 bg-white/5 space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-white/40 font-bold uppercase text-[10px] tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-white">₦{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-white/40 font-bold uppercase text-[10px] tracking-widest">
                    <span>Delivery Fee</span>
                    <span className="text-white">₦700</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-sm font-black text-white uppercase tracking-widest">Total Pay</span>
                    <span className="text-3xl font-black text-[#dc2626]">₦{(total + 700).toLocaleString()}</span>
                  </div>
                </div>
                <button className="w-full bg-[#dc2626] text-white py-5 rounded-[2rem] font-black text-lg uppercase tracking-widest shadow-2xl shadow-red-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  CHECKOUT NOW
                </button>
                <div className="flex items-center justify-center gap-3 opacity-30 grayscale saturate-0">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Secure • Fast • Soulful</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
