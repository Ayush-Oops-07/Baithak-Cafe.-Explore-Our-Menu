import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, MenuItem } from '../types/menu';
import { CAFE_INFO } from '../data/cafeInfo';

interface AddToCartOptions {
  size?: 'Small' | 'Large';
  includeAddon?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (item: MenuItem, options?: AddToCartOptions) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  amountForFreeDelivery: number;
  isFreeDeliveryUnlocked: boolean;
  lastAddedName: string | null;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'baithak-cafe-cart-v1';

export const buildCartKey = (
  itemId: string,
  size?: 'Small' | 'Large',
  addonLabel?: string
): string => {
  return `${itemId}__${size ?? 'std'}__${addonLabel ?? 'none'}`;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedName) return;
    const timer = window.setTimeout(() => setLastAddedName(null), 2400);
    return () => window.clearTimeout(timer);
  }, [lastAddedName]);

  const addToCart = (item: MenuItem, options: AddToCartOptions = {}) => {
    const size = item.sizes ? options.size ?? 'Small' : undefined;
    const basePrice = item.sizes
      ? size === 'Large'
        ? item.sizes.large
        : item.sizes.small
      : item.price ?? 0;

    const hasAddon = Boolean(options.includeAddon && item.addon);
    const addonLabel = hasAddon ? item.addon?.label : undefined;
    const addonPrice = hasAddon ? item.addon?.price ?? 0 : 0;
    const unitPrice = basePrice + addonPrice;
    const cartKey = buildCartKey(item.id, size, addonLabel);

    setItems((prev) => {
      const existing = prev.find((ci) => ci.cartKey === cartKey);
      if (existing) {
        return prev.map((ci) =>
          ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          name: item.name,
          category: item.category,
          image: item.image,
          size,
          addonLabel,
          addonPrice,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    const labelParts = [item.name];
    if (size) labelParts.push(`(${size})`);
    if (addonLabel) labelParts.push(`+ ${addonLabel}`);
    setLastAddedName(labelParts.join(' '));
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((ci) =>
          ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity + delta } : ci
        )
        .filter((ci) => ci.quantity > 0)
    );
  };

  const removeFromCart = (cartKey: string) => {
    setItems((prev) => prev.filter((ci) => ci.cartKey !== cartKey));
  };

  const clearCart = () => setItems([]);

  const { totalItems, subtotal, amountForFreeDelivery, isFreeDeliveryUnlocked } = useMemo(() => {
    const count = items.reduce((sum, ci) => sum + ci.quantity, 0);
    const total = items.reduce((sum, ci) => sum + ci.unitPrice * ci.quantity, 0);
    const remaining = Math.max(0, CAFE_INFO.freeDeliveryThreshold - total);
    return {
      totalItems: count,
      subtotal: total,
      amountForFreeDelivery: remaining,
      isFreeDeliveryUnlocked: total >= CAFE_INFO.freeDeliveryThreshold,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        toggleCart: () => setIsOpen((prev) => !prev),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        amountForFreeDelivery,
        isFreeDeliveryUnlocked,
        lastAddedName,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
