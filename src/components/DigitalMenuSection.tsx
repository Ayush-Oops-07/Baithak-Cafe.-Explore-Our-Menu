import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Minus,
  Plus,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
  ZoomIn,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { ORIGINAL_MENU_CARDS } from '../data/cafeInfo';
import { MenuCategoryId, MenuItem } from '../types/menu';
import { buildCartKey, useCart } from '../context/CartContext';

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const { items, addToCart, updateQuantity } = useCart();
  const [selectedSize, setSelectedSize] = useState<'Small' | 'Large'>('Small');
  const [includeAddon, setIncludeAddon] = useState(false);

  const activeSize = item.sizes ? selectedSize : undefined;
  const activeAddonLabel = includeAddon && item.addon ? item.addon.label : undefined;
  const cartKey = buildCartKey(item.id, activeSize, activeAddonLabel);
  const cartEntry = items.find((ci) => ci.cartKey === cartKey);

  const basePrice = item.sizes
    ? selectedSize === 'Large'
      ? item.sizes.large
      : item.sizes.small
    : item.price ?? 0;

  const displayPrice = basePrice + (includeAddon && item.addon ? item.addon.price : 0);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden border border-[#211812]/12 bg-[#FFFAF2] transition-all duration-300 hover:border-[#C89B66] hover:shadow-xl hover:shadow-[#211812]/8"
    >
      {/* Food Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#211812]/10">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/55 via-transparent to-transparent opacity-60" />

        {item.tag && (
          <span className="absolute left-3 top-3 border border-[#C89B66]/60 bg-[#211812]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C89B66] backdrop-blur-sm">
            {item.tag}
          </span>
        )}

        <div className="absolute bottom-3 right-3 border border-[#C89B66]/50 bg-[#211812]/92 px-3 py-1 backdrop-blur-sm">
          <span className="font-serif text-lg font-semibold text-[#FFFAF2]">
            ₹{displayPrice}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl font-semibold leading-snug text-[#211812]">
              {item.name}
            </h3>
          </div>

          {item.sizes && (
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#70452D]">
              Small ₹{item.sizes.small} • Large ₹{item.sizes.large}
            </p>
          )}

          <p className="mt-2 text-sm leading-relaxed text-[#211812]/72">{item.description}</p>
        </div>

        {/* Options & Controls */}
        <div className="mt-5 space-y-3 border-t border-[#211812]/10 pt-4">
          {item.sizes && (
            <div className="grid grid-cols-2 gap-2">
              {(['Small', 'Large'] as const).map((sz) => {
                const szPrice = sz === 'Small' ? item.sizes!.small : item.sizes!.large;
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                        : 'border-[#211812]/20 bg-transparent text-[#211812]/75 hover:border-[#70452D]'
                    }`}
                  >
                    {sz} — ₹{szPrice}
                  </button>
                );
              })}
            </div>
          )}

          {item.addon && (
            <button
              type="button"
              onClick={() => setIncludeAddon((prev) => !prev)}
              className={`flex w-full items-center justify-between border px-3 py-2 text-xs font-medium transition-colors ${
                includeAddon
                  ? 'border-[#70452D] bg-[#70452D]/10 text-[#211812]'
                  : 'border-[#211812]/15 bg-transparent text-[#211812]/75 hover:border-[#C89B66]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`flex h-4 w-4 items-center justify-center border ${
                    includeAddon
                      ? 'border-[#70452D] bg-[#70452D] text-[#FFFAF2]'
                      : 'border-[#211812]/35'
                  }`}
                >
                  {includeAddon && <Check className="h-3 w-3" />}
                </span>
                <span>{item.addon.label}</span>
              </span>
              <span className="font-semibold text-[#70452D]">+₹{item.addon.price}</span>
            </button>
          )}

          {/* Add to Cart / Quantity Stepper */}
          {cartEntry ? (
            <div className="flex items-center justify-between border border-[#211812] bg-[#211812] px-2 py-1.5 text-[#FFFAF2]">
              <button
                type="button"
                onClick={() => updateQuantity(cartKey, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-8 w-9 items-center justify-center text-[#C89B66] transition-colors hover:bg-[#C89B66]/20"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                {cartEntry.quantity} in Cart
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(cartKey, 1)}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-8 w-9 items-center justify-center text-[#C89B66] transition-colors hover:bg-[#C89B66]/20"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                addToCart(item, {
                  size: activeSize,
                  includeAddon,
                })
              }
              className="flex w-full items-center justify-center gap-2 border border-[#211812] bg-[#211812] py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFAF2] transition-colors hover:border-[#C89B66] hover:bg-[#C89B66] hover:text-[#211812]"
            >
              <Plus className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export const DigitalMenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuCard, setActiveMenuCard] = useState<(typeof ORIGINAL_MENU_CARDS)[number] | null>(
    null
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta =
    selectedCategory === 'all'
      ? null
      : MENU_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? null;

  return (
    <section
      id="menu"
      className="relative border-t border-[#211812]/10 bg-[#F7F0E5] py-24 text-[#211812] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#211812]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
              <UtensilsCrossed className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Baithak Digital Menu</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#211812] sm:text-5xl lg:text-6xl">
              Curated Sips & <span className="italic text-[#70452D]">Kitchen Favourites</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#211812]/72 sm:text-base">
              Every item made fresh to order. Select your favourite beverages, pizzas, Maggi, and
              snacks, then send your complete order straight to our WhatsApp counter.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#70452D]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mojito, pizza, oreo, maggi..."
              aria-label="Search menu items"
              className="w-full border border-[#211812]/20 bg-[#FFFAF2] py-3 pl-10 pr-10 text-sm text-[#211812] placeholder-[#211812]/45 transition-colors focus:border-[#70452D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#211812]/50 hover:text-[#211812]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs — horizontally swipeable on mobile, wrapped on desktop */}
        <div className="no-scrollbar mt-7 flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
              selectedCategory === 'all'
                ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                : 'border-[#211812]/18 bg-[#FFFAF2] text-[#211812]/78 hover:border-[#C89B66]'
            }`}
          >
            All Items ({MENU_ITEMS.length})
          </button>

          {MENU_CATEGORIES.map((cat) => {
            const count = MENU_ITEMS.filter((m) => m.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                  active
                    ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                    : 'border-[#211812]/18 bg-[#FFFAF2] text-[#211812]/78 hover:border-[#C89B66]'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Active Category Banner */}
        {activeCategoryMeta && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#C89B66]/45 bg-[#FFFAF2] px-5 py-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#211812]">
                {activeCategoryMeta.label}
              </h3>
              <p className="text-sm text-[#211812]/70">{activeCategoryMeta.subtitle}</p>
            </div>
            {activeCategoryMeta.addon && (
              <span className="border border-[#70452D]/35 bg-[#70452D]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#70452D]">
                Optional Add-on: {activeCategoryMeta.addon.label} +₹{activeCategoryMeta.addon.price}
              </span>
            )}
          </div>
        )}

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-12 border border-[#211812]/15 bg-[#FFFAF2] p-12 text-center">
            <p className="font-serif text-2xl text-[#211812]">No menu items matched “{searchQuery}”</p>
            <p className="mt-2 text-sm text-[#211812]/65">
              Try searching for Mojito, Shake, Coffee, Maggi, Sandwich, or Pizza.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-5 border border-[#211812] bg-[#211812] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFAF2]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Dedicated Original Printed Menu Cards Section */}
        <div className="mt-24 border-t border-[#211812]/15 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
                <Sparkles className="h-3.5 w-3.5 text-[#C89B66]" />
                <span>Original Cafe Menu Archive</span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#211812] sm:text-4xl">
                Printed Table Menu Cards
              </h3>
            </div>
            <p className="text-sm text-[#211812]/70">
              Click any original printed menu card from Baithak Cafe to inspect full-screen.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ORIGINAL_MENU_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveMenuCard(card)}
                data-cursor="ZOOM"
                className="group relative overflow-hidden border border-[#211812]/15 bg-[#211812] p-3 text-left transition-all duration-300 hover:border-[#C89B66]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#18110c]">
                  <img
                    src={card.src}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#211812]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 border border-[#C89B66] bg-[#211812]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFAF2]">
                      <ZoomIn className="h-4 w-4 text-[#C89B66]" />
                      <span>Inspect Card</span>
                    </span>
                  </div>
                </div>
                <div className="mt-3 px-1 pb-1">
                  <p className="font-serif text-xl text-[#FFFAF2]">{card.title}</p>
                  <p className="mt-0.5 text-xs tracking-wider text-[#C89B66]">{card.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Original Menu Card Lightbox */}
      <AnimatePresence>
        {activeMenuCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMenuCard(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-3xl overflow-auto border border-[#C89B66]/40 bg-[#211812] p-3 sm:p-5"
            >
              <button
                type="button"
                onClick={() => setActiveMenuCard(null)}
                aria-label="Close menu card preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#C89B66]/40 bg-[#211812]/90 text-[#FFFAF2] hover:bg-[#C89B66] hover:text-[#211812]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeMenuCard.src}
                alt={activeMenuCard.title}
                className="max-h-[78vh] w-auto object-contain mx-auto"
              />
              <div className="mt-3 text-center">
                <p className="font-serif text-2xl text-[#FFFAF2]">{activeMenuCard.title}</p>
                <p className="text-xs uppercase tracking-[0.24em] text-[#C89B66]">
                  {activeMenuCard.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
