import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CAFE_INFO } from '../data/cafeInfo';

export const FloatingActions: React.FC = () => {
  const { totalItems, subtotal, openCart, lastAddedName } = useCart();

  return (
    <>
      {/* Added-to-Cart Toast */}
      <AnimatePresence>
        {lastAddedName && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`fixed right-4 z-50 flex items-center gap-3 border border-[#211812]/20 bg-[#FFFAF2]/95 px-4 py-3 text-xs text-[#211812] shadow-xl backdrop-blur-md sm:bottom-24 sm:right-6 ${
              totalItems > 0 ? 'bottom-36 sm:bottom-24' : 'bottom-20 sm:bottom-24'
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center bg-[#211812] text-[#C89B66]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-semibold text-[#211812]">Added {lastAddedName}</p>
              <button
                type="button"
                onClick={openCart}
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#70452D] underline underline-offset-2"
              >
                View Cart ({totalItems})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Order Bar when cart has items */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#211812]/15 bg-[#FFFAF2]/95 px-4 py-3 shadow-lg backdrop-blur-lg sm:hidden"
          >
            <button
              type="button"
              onClick={openCart}
              className="flex w-full items-center justify-between bg-[#211812] px-4 py-3.5 text-[#FFFAF2]"
            >
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
                <ShoppingBag className="h-4 w-4 text-[#C89B66]" />
                <span>
                  {totalItems} {totalItems === 1 ? 'Item' : 'Items'} • ₹{subtotal}
                </span>
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C89B66]">
                Checkout →
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <a
        href={CAFE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat or Order on WhatsApp"
        className={`fixed right-4 z-40 flex items-center gap-2.5 border border-[#211812]/20 bg-[#FFFAF2]/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#211812] shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#211812] hover:bg-[#211812] hover:text-[#FFFAF2] sm:bottom-6 sm:right-6 ${
          totalItems > 0 ? 'bottom-20 sm:bottom-6' : 'bottom-5 sm:bottom-6'
        }`}
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </>
  );
};
