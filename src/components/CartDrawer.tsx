import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CAFE_INFO } from '../data/cafeInfo';
import { OrderType } from '../types/menu';
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl } from '../utils/whatsapp';

const ORDER_OPTIONS: { id: OrderType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dine-in', label: 'Dine-In', icon: Utensils },
  { id: 'takeaway', label: 'Takeaway', icon: Store },
  { id: 'delivery', label: 'Home Delivery', icon: Truck },
];

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
    amountForFreeDelivery,
    isFreeDeliveryUnlocked,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / CAFE_INFO.freeDeliveryThreshold) * 100)
  );

  const formattedMessagePreview =
    items.length > 0
      ? buildWhatsAppOrderMessage({
          customerName: customerName || 'Guest',
          customerPhone: customerPhone || 'Not entered',
          orderType,
          deliveryAddress: deliveryAddress || 'Rath',
          notes,
          items,
          subtotal,
        })
      : '';

  const handleCopyMessage = async () => {
    if (!formattedMessagePreview) return;
    try {
      await navigator.clipboard.writeText(formattedMessagePreview);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Your cart is empty. Please add items from the menu first.');
      return;
    }
    if (!customerName.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = customerPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (orderType === 'delivery' && deliveryAddress.trim().length < 5) {
      setError('Please enter your delivery address in Rath.');
      return;
    }

    const url = getWhatsAppOrderUrl({
      customerName,
      customerPhone,
      orderType,
      deliveryAddress,
      notes,
      items,
      subtotal,
    });

    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-[#211812]/55 backdrop-blur-sm"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Order Cart Drawer"
            className="fixed bottom-0 right-0 top-0 z-[75] flex h-[100dvh] w-full max-w-lg flex-col border-l border-[#211812]/15 bg-[#FFFAF2] text-[#211812] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#211812]/10 bg-[#F7F0E5] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-[#70452D]/30 bg-[#FFFAF2] text-[#70452D]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#211812]">Your Order</h2>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#70452D]">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} • WhatsApp Checkout
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart drawer"
                className="flex h-10 w-10 items-center justify-center border border-[#211812]/15 bg-[#FFFAF2] text-[#211812] transition-colors hover:border-[#70452D] hover:text-[#70452D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Delivery Progress Banner */}
            <div className="border-b border-[#211812]/10 bg-[#EFE4D3]/70 px-4 py-3 sm:px-6">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-[#211812]">
                  {isFreeDeliveryUnlocked ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      <span>Free Home Delivery unlocked!</span>
                    </>
                  ) : (
                    <>
                      <Truck className="h-4 w-4 text-[#70452D]" />
                      <span>
                        Add <strong className="text-[#70452D]">₹{amountForFreeDelivery}</strong> more for
                        Free Home Delivery
                      </span>
                    </>
                  )}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#70452D]">
                  Min ₹{CAFE_INFO.freeDeliveryThreshold}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#211812]/10">
                <div
                  className={`h-full transition-all duration-500 ${
                    isFreeDeliveryUnlocked ? 'bg-emerald-600' : 'bg-[#70452D]'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-[#211812]/65">
                Free Home Delivery on orders above ₹499.
              </p>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center border border-[#70452D]/25 bg-[#F7F0E5] text-[#70452D]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#211812]">
                    Your Baithak Tray is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#211812]/65">
                    Explore our mocktails, shakes, cold coffees, Maggi, and fresh pizzas to start your
                    order.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-6 bg-[#211812] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FFFAF2]"
                  >
                    Browse Digital Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                        Order Summary
                      </span>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#211812]/55 underline-offset-4 hover:text-rose-700 hover:underline"
                      >
                        Clear Cart
                      </button>
                    </div>

                    {items.map((item) => (
                      <div
                        key={item.cartKey}
                        className="flex gap-3 border border-[#211812]/12 bg-[#F7F0E5] p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-20 shrink-0 object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif text-lg font-semibold leading-tight text-[#211812]">
                                {item.name}
                              </h4>
                              <div className="mt-1 flex flex-wrap gap-1.5">
                                {item.size && (
                                  <span className="border border-[#70452D]/35 bg-[#FFFAF2] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#70452D]">
                                    {item.size}
                                  </span>
                                )}
                                {item.addonLabel && (
                                  <span className="border border-[#70452D]/35 bg-[#FFFAF2] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#70452D]">
                                    + {item.addonLabel} (₹{item.addonPrice})
                                  </span>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartKey)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#211812]/45 transition-colors hover:text-rose-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#211812]/20 bg-[#FFFAF2]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#70452D] hover:bg-[#EFE4D3]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[28px] text-center text-xs font-bold text-[#211812]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, 1)}
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#70452D] hover:bg-[#EFE4D3]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-serif text-lg font-semibold text-[#211812]">
                                ₹{item.unitPrice * item.quantity}
                              </p>
                              <p className="text-[10px] text-[#211812]/55">₹{item.unitPrice} each</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Customer Order Details Form */}
                  <form
                    id="whatsapp-order-form"
                    onSubmit={handlePlaceOrder}
                    className="space-y-4 border-t border-[#211812]/12 pt-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#70452D]">
                      1. Choose Order Preference
                    </p>

                    {/* Order Type Toggle: 1st Dine-In, 2nd Takeaway, 3rd Home Delivery */}
                    <div className="grid grid-cols-3 gap-2">
                      {ORDER_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const active = orderType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setOrderType(opt.id)}
                            className={`flex flex-col items-center justify-center gap-1.5 border px-2 py-2.5 text-[11px] font-semibold uppercase tracking-wider transition-colors sm:flex-row sm:text-xs ${
                              active
                                ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                                : 'border-[#211812]/18 bg-[#F7F0E5] text-[#211812]/80 hover:border-[#70452D]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#211812]/75">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full border border-[#211812]/20 bg-[#F7F0E5] px-3.5 py-2.5 text-sm text-[#211812] placeholder-[#211812]/40 focus:border-[#70452D] focus:bg-[#FFFAF2] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#211812]/75">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. 95552 10971"
                        className="w-full border border-[#211812]/20 bg-[#F7F0E5] px-3.5 py-2.5 text-sm text-[#211812] placeholder-[#211812]/40 focus:border-[#70452D] focus:bg-[#FFFAF2] focus:outline-none"
                      />
                    </div>

                    {orderType === 'delivery' ? (
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#211812]/75">
                          Delivery Address (Rath) *
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="House/Shop no., Landmark, Locality in Rath..."
                          className="w-full border border-[#211812]/20 bg-[#F7F0E5] px-3.5 py-2.5 text-sm text-[#211812] placeholder-[#211812]/40 focus:border-[#70452D] focus:bg-[#FFFAF2] focus:outline-none"
                        />
                      </div>
                    ) : orderType === 'dine-in' ? (
                      <div className="flex items-start gap-2.5 border border-[#C89B66]/45 bg-[#F7F0E5] p-3 text-xs text-[#211812]/80">
                        <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#70452D]" />
                        <span>
                          <strong>Dine-In at Baithak Cafe:</strong> Freshly prepared for your table
                          at Kurra Road, Rath.
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 border border-[#C89B66]/45 bg-[#F7F0E5] p-3 text-xs text-[#211812]/80">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#70452D]" />
                        <span>
                          <strong>Takeaway Pickup:</strong> In front of Shivam Palace, Kurra Road,
                          Rath.
                        </span>
                      </div>
                    )}

                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#211812]/75">
                        {orderType === 'dine-in'
                          ? 'Table / Special Notes (Optional)'
                          : 'Special Instructions (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          orderType === 'dine-in'
                            ? 'Window table, less ice, extra spicy...'
                            : 'Less ice, extra spicy, etc.'
                        }
                        className="w-full border border-[#211812]/20 bg-[#F7F0E5] px-3.5 py-2.5 text-sm text-[#211812] placeholder-[#211812]/40 focus:border-[#70452D] focus:bg-[#FFFAF2] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="border border-rose-500/40 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
                        {error}
                      </p>
                    )}

                    {/* Live WhatsApp Formatted Message Preview */}
                    <div className="border border-[#211812]/12 bg-[#F7F0E5] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#70452D]">
                          WhatsApp Message Preview
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#211812] underline underline-offset-2 hover:text-[#70452D]"
                        >
                          {copiedMsg ? 'Copied!' : 'Copy Text'}
                        </button>
                      </div>
                      <pre className="mt-2 max-h-28 overflow-y-auto whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-[#211812]/80">
                        {formattedMessagePreview}
                      </pre>
                    </div>

                    {preparedUrl && (
                      <div className="border border-emerald-600/40 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-900">
                        <p>
                          WhatsApp chat opened with your formatted order! Just tap{' '}
                          <strong>Send</strong> in WhatsApp.
                        </p>
                        <a
                          href={preparedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block font-bold text-emerald-800 underline underline-offset-2"
                        >
                          Tap here if WhatsApp didn’t open →
                        </a>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals & WhatsApp Submit */}
            {items.length > 0 && (
              <div className="border-t border-[#211812]/12 bg-[#F7F0E5] px-4 py-4 sm:px-6">
                <div className="mb-3 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#211812]/70">
                      Grand Total
                    </span>
                    <p className="text-[11px] font-medium text-[#70452D]">
                      {orderType === 'dine-in'
                        ? 'Dine-In service at Baithak Cafe'
                        : orderType === 'takeaway'
                          ? 'Takeaway pickup — zero delivery fee'
                          : isFreeDeliveryUnlocked
                            ? 'Free Home Delivery Applied'
                            : 'Free Home Delivery on orders above ₹499'}
                    </p>
                  </div>
                  <span className="font-serif text-3xl font-semibold text-[#211812]">
                    ₹{subtotal}
                  </span>
                </div>

                <button
                  type="submit"
                  form="whatsapp-order-form"
                  className="flex w-full items-center justify-center gap-2.5 bg-[#211812] py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFAF2] transition-colors hover:bg-[#70452D]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Place Order on WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
