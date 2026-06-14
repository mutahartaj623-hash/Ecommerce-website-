import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Ticket, CreditCard, ShoppingBag } from 'lucide-react';
import { CartItem, Coupon } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (subtotal: number, discount: number, total: number, couponCode: string) => void;
}

const AVAILABLE_COUPONS: Coupon[] = [
  { code: 'SONIC20', discountType: 'percentage', value: 20 },
  { code: 'ATELIER500', discountType: 'fixed', value: 500, minSpend: 1500 },
  { code: 'AURAVIP', discountType: 'percentage', value: 15 },
  { code: 'OUDPERFUME', discountType: 'fixed', value: 50, minSpend: 300 }
];

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  // Pricing math calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  // Calculate discount
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = (subtotal * appliedCoupon.value) / 100;
    } else if (appliedCoupon.discountType === 'fixed') {
      if (!appliedCoupon.minSpend || subtotal >= appliedCoupon.minSpend) {
        discount = appliedCoupon.value;
      }
    }
  }

  const shipping = subtotal > 1500 || subtotal === 0 ? 0 : 35;
  const tax = subtotal === 0 ? 0 : Math.round((subtotal - discount) * 0.08); // 8% luxury state surcharge
  const total = Math.max(0, subtotal - discount + shipping + tax);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    
    if (subtotal === 0) {
      setCouponError('Add elegant items to apply coupon criteria.');
      return;
    }

    const matched = AVAILABLE_COUPONS.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (!matched) {
      setCouponError('Invalid VIP key or expired promotion.');
      setAppliedCoupon(null);
      return;
    }

    if (matched.minSpend && subtotal < matched.minSpend) {
      setCouponError(`Min spend of $${matched.minSpend} required for this coupon.`);
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon(matched);
    setCouponError('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 dark:bg-black/70 backdrop-blur-xs flex justify-end">
        {/* Backdrop dismiss overlay */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-white dark:bg-zinc-950 border-l border-neutral-100 dark:border-zinc-900 w-full max-w-md shadow-2xl h-full flex flex-col z-10"
        >
          {/* Header */}
          <div className="p-4 md:p-6 border-b border-neutral-150 dark:border-zinc-900 flex justify-between items-center bg-neutral-50 dark:bg-zinc-900/50">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-black tracking-widest text-neutral-900 dark:text-white uppercase font-sans">
                My Aura Coffret
              </span>
              <span className="text-xs bg-neutral-900 text-white dark:bg-white dark:text-black font-mono font-bold px-1.5 py-0.5 rounded-full">
                {cartItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-neutral-200 dark:bg-zinc-800 hover:bg-neutral-300 dark:hover:bg-zinc-700 text-neutral-800 dark:text-neutral-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Cart item list scroll container */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col justify-center items-center text-center text-neutral-400 space-y-3 pb-20">
                <ShoppingBag className="h-12 w-12 text-neutral-300 dark:text-neutral-800 stroke-1" />
                <p className="text-sm font-light italic">Your shopping bag is empty.</p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-neutral-950 text-white dark:bg-amber-500 dark:text-black hover:bg-neutral-800 font-mono text-[10px] tracking-widest uppercase rounded-full transition-all active:scale-95"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 border-b border-neutral-50 dark:border-zinc-900/50 pb-4 last:border-0"
                >
                  <div className="aspect-square bg-neutral-50 dark:bg-zinc-900 h-16 w-16 rounded-xl overflow-hidden flex-shrink-0 border border-neutral-100 dark:border-zinc-850">
                    <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                  </div>

                  <div className="flex-1 text-left min-w-0">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-450 dark:text-neutral-500 font-mono">
                      {item.product.brand}
                    </span>
                    <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate mt-0.5">
                      {item.product.name}
                    </h4>
                    {item.size && (
                      <span className="text-[10px] bg-neutral-100 dark:bg-zinc-900 text-neutral-500 dark:text-neutral-400 px-1.5 py-0.5 rounded font-mono">
                        SIZE: {item.size}
                      </span>
                    )}
                    <div className="flex items-center space-x-1 mt-1 justify-between">
                      <span className="text-xs font-mono font-bold text-neutral-900 dark:text-amber-500">
                        ${item.product.price}
                      </span>

                      {/* Quantity Selectors */}
                      <div className="flex items-center border border-neutral-250 dark:border-zinc-800 rounded-full px-1.5 py-0.5 bg-neutral-50 dark:bg-zinc-900 scale-90">
                        <button
                          onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                          className="p-0.5 rounded-full hover:bg-neutral-200 dark:hover:bg-zinc-800 text-neutral-500"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold font-mono text-neutral-800 dark:text-neutral-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, Math.min(item.product.inventory, item.quantity + 1))}
                          className="p-0.5 rounded-full hover:bg-neutral-200 dark:hover:bg-zinc-800 text-neutral-500"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 rounded-full hover:bg-red-500/10 text-neutral-450 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout & Coupons Footer */}
          {cartItems.length > 0 && (
            <div className="p-4 md:p-6 border-t border-neutral-150 dark:border-zinc-900 space-y-4 bg-neutral-50/70 dark:bg-zinc-900/40 backdrop-blur-md">
              
              {/* Coupon Applicator */}
              {!appliedCoupon ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="Access Coupon Key... (e.g. SONIC20)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full text-[10px] pl-8 pr-2 py-2 border rounded-xl bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 uppercase focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-800 dark:text-neutral-200"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 text-white font-mono text-[10px] uppercase font-bold rounded-xl transition-all active:scale-95"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 text-[10px]">
                  <div className="flex items-center space-x-1.5 text-amber-500 font-bold font-mono uppercase">
                    <Ticket className="h-3.5 w-3.5 animate-bounce" />
                    <span>Applied: {appliedCoupon.code}</span>
                    <span className="font-normal text-neutral-450">({appliedCoupon.discountType === 'percentage' ? `${appliedCoupon.value}%` : `$${appliedCoupon.value}`} off)</span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-neutral-500 hover:text-red-500 p-0.5 rounded"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {couponError && (
                <p className="text-[9px] text-red-500 text-left font-light leading-none">{couponError}</p>
              )}

              {/* Subtotal metrics list */}
              <div className="space-y-1.5 text-xs text-left text-neutral-600 dark:text-zinc-400">
                <div className="flex justify-between">
                  <span>Maison Subtotal</span>
                  <span className="font-mono">${subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-red-500 font-medium">
                    <span>VIP Code Discount</span>
                    <span className="font-mono">-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Atelier Fast Shipping</span>
                  <span className="font-mono">{shipping === 0 ? 'Complementary' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>State Luxury Surcharge (8%)</span>
                  <span className="font-mono">${tax}</span>
                </div>
                <div className="flex justify-between text-sm text-neutral-950 dark:text-white font-black border-t border-neutral-200 dark:border-zinc-800 pt-2">
                  <span>Grand Total</span>
                  <span className="font-mono text-amber-500">${total}</span>
                </div>
              </div>

              {/* Purchase Acquire button */}
              <button
                onClick={() => onCheckout(subtotal, discount, total, appliedCoupon ? appliedCoupon.code : '')}
                className="w-full flex items-center justify-center space-x-2 py-3 bg-neutral-950 hover:bg-neutral-800 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 text-white font-bold text-xs tracking-widest uppercase rounded-full transition-all shadow-lg active:scale-95"
              >
                <CreditCard className="h-4 w-4" />
                <span>Acquire Order</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
