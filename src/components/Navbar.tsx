import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BaithakLogo } from './BaithakLogo';
import { useCart } from '../context/CartContext';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Digital Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-3 pt-2.5 sm:px-6 sm:pt-3.5' : 'px-0 pt-0'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'max-w-6xl border border-[#211812]/12 bg-[#FFFAF2]/92 px-4 py-2.5 shadow-lg shadow-[#211812]/8 backdrop-blur-xl sm:px-6'
              : 'max-w-7xl border-b border-[#211812]/10 bg-[#F7F0E5]/70 px-4 py-4 backdrop-blur-md sm:px-8 sm:py-5'
          }`}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="group focus:outline-none"
          >
            <BaithakLogo compact={scrolled} tone="light" />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="group relative py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#211812]/80 transition-colors hover:text-[#70452D]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C89B66] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart (${totalItems} items)`}
              className="group relative flex h-10 items-center gap-2 border border-[#211812]/18 bg-[#FFFAF2] px-3 text-[#211812] transition-colors hover:border-[#70452D]"
            >
              <motion.div
                key={totalItems}
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              >
                <ShoppingBag className="h-4 w-4 text-[#70452D]" />
              </motion.div>
              <span className="hidden text-xs font-semibold tracking-wider sm:inline">Cart</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center bg-[#211812] px-1.5 text-[11px] font-bold text-[#FFFAF2]">
                {totalItems}
              </span>
            </button>

            <div className="hidden sm:block">
              <MagneticButton
                onClick={() => handleLinkClick('#menu')}
                className="border border-[#211812] bg-[#211812] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFAF2] transition-colors hover:border-[#70452D] hover:bg-[#70452D]"
              >
                Order Now
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center border border-[#211812]/18 bg-[#FFFAF2] text-[#211812] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between bg-[#F7F0E5]/98 px-6 pb-8 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 border-t border-[#211812]/12 pt-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex items-baseline justify-between border-b border-[#211812]/10 py-3.5 font-serif text-3xl text-[#211812] transition-colors active:text-[#70452D]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#70452D]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLinkClick('#menu');
                }}
                className="w-full bg-[#211812] py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFAF2]"
              >
                Order Now — Explore Menu
              </button>
              <p className="text-center text-xs tracking-wider text-[#211812]/65">
                Kurra Road, Rath, UP • +91 95552 10971
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
