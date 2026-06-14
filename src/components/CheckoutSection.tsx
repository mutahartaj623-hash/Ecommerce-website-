import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CreditCard, ChevronLeft, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutSectionProps {
  cartItems: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string;
  onPlaceOrder: (address: {
    fullName: string;
    addressLine: string;
    city: string;
    postalCode: string;
    phone: string;
  }, paymentMethod: string) => void;
  onCancel: () => void;
  userEmail: string;
}

export default function CheckoutSection({
  cartItems,
  subtotal,
  discount,
  total,
  couponCode,
  onPlaceOrder,
  onCancel,
  userEmail,
}: CheckoutSectionProps) {
  // Address Billing details
  const [fullName, setFullName] = useState('Luxe Patron');
  const [addressLine, setAddressLine] = useState('100 Golden Spiral Blvd, Penthouse A');
  const [city, setCity] = useState('Luxembourg');
  const [postalCode, setPostalCode] = useState('LU-1618');
  const [phone, setPhone] = useState('+1 (555) 777-8888');

  // Virtual card state
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/29');
  const [cardCVV, setCardCVV] = useState('999');
  const [cardBrand, setCardBrand] = useState('Mastercard');

  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [isPlacing, setIsPlacing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !addressLine || !city || !postalCode || !phone) {
      alert("Please complete all shipping address properties.");
      return;
    }

    setIsPlacing(true);
    // Simulate luxury processing delay
    setTimeout(() => {
      setIsPlacing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onPlaceOrder({ fullName, addressLine, city, postalCode, phone }, paymentMethod);
      }, 2500);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="flex justify-center"
        >
          <CheckCircle2 className="h-20 w-20 text-amber-500 fill-amber-500/10 stroke-1 animate-bounce" />
        </motion.div>
        
        <h2 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">VIP ACQUISITION GRANTED</h2>
        <p className="text-sm text-neutral-500 dark:text-zinc-400 font-light max-w-sm mx-auto leading-relaxed">
          Your transaction has cleared our elite secure vault. Preparation has started in our Swiss workshops. Your order dispatch tracking is initializing...
        </p>
        <div className="h-1.5 w-32 bg-amber-500/20 rounded-full mx-auto overflow-hidden">
          <div className="h-full bg-amber-500 rounded-full animate-[loading_2.5s_ease-in-out_infinite] w-20" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Back to Cart option */}
      <button
        onClick={onCancel}
        className="flex items-center space-x-1.5 text-xs text-neutral-500 hover:text-black dark:hover:text-white mb-6 uppercase tracking-wider font-mono font-medium"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        <span>Return to coffret</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 text-left">
        
        {/* Left Column: Form & Address Details */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
          
          {/* Shipping form block */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 border-b border-neutral-100 dark:border-zinc-900 pb-2 flex items-center justify-between">
              <span>I. Masion Delivery Address</span>
              <span className="text-[10px] font-mono text-neutral-400 font-light">Secure connection active</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Full Professional Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Detailed Street Address</label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">City / Region</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Postal Zip Code</label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Contact Phone Suffix</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>
          </section>

          {/* Secure Payment section */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 border-b border-neutral-100 dark:border-zinc-900 pb-2">
              II. Vault Billing Method
            </h3>

            {/* Selector methods */}
            <div className="grid grid-cols-3 gap-3">
              {['Credit Card', 'Apple Pay', 'Wire Transfer'].map(m => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setPaymentMethod(m)}
                  className={`p-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex flex-col items-center justify-center space-y-1 ${
                    paymentMethod === m
                      ? 'bg-neutral-950 border-transparent text-white dark:bg-amber-500 dark:text-black'
                      : 'border-neutral-200 dark:border-zinc-800 hover:border-black dark:hover:border-white text-neutral-800 dark:text-neutral-300'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span className="text-[10px]">{m}</span>
                </button>
              ))}
            </div>

            {paymentMethod === 'Credit Card' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-center">
                
                {/* Virtual Animated Glass Card preview */}
                <div className="md:col-span-5 h-40 bg-gradient-to-tr from-zinc-900 via-neutral-950 to-amber-950 border border-zinc-800 rounded-xl relative p-4 text-white flex flex-col justify-between shadow-lg overflow-hidden shrink-0">
                  <div className="absolute top-0 right-0 h-20 w-20 bg-amber-500/10 rounded-full blur-xl" />
                  
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-black tracking-widest text-[#d4af37]">AURA LUXE</span>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded uppercase font-mono font-bold tracking-wide">{cardBrand}</span>
                  </div>

                  <div className="text-base font-mono font-bold tracking-widest text-shadow-md text-center py-2 text-amber-50">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="text-left">
                      <span className="text-[8px] text-neutral-400 block uppercase font-light">Card Holder</span>
                      <span className="text-[10px] uppercase tracking-wide truncate max-w-[120px] block font-mono">{fullName || 'Luxe Patron'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] text-neutral-400 block uppercase font-light">Expiry</span>
                      <span className="text-[10px] font-mono">{cardExpiry || '••/••'}</span>
                    </div>
                  </div>
                </div>

                {/* Card inputs details */}
                <div className="md:col-span-7 grid grid-cols-2 gap-3.5 text-left">
                  <div className="col-span-2">
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Card Number</label>
                    <input
                      type="text"
                      required={paymentMethod === 'Credit Card'}
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Valid Thru</label>
                    <input
                      type="text"
                      required={paymentMethod === 'Credit Card'}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">CVV Security</label>
                    <input
                      type="text"
                      required={paymentMethod === 'Credit Card'}
                      placeholder="CVV"
                      value={cardCVV}
                      onChange={(e) => setCardCVV(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-805 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>
                </div>

              </div>
            )}
          </section>

          {/* Secure encryption credit terms */}
          <div className="inline-flex items-center space-x-2 bg-neutral-50 dark:bg-zinc-900 px-4 py-2 rounded-xl text-[10px] text-neutral-450 dark:text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Masion certified 256-bit SSL transaction encryptions active. We do not store full CVV logs.</span>
          </div>

        </form>

        {/* Right Column: Order Overview table */}
        <div className="lg:col-span-5 bg-neutral-50/50 dark:bg-zinc-900/10 border border-neutral-100 dark:border-zinc-900 rounded-3xl p-6 md:p-8 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 border-b border-neutral-100 dark:border-zinc-900 pb-2">
            III. Coffret Summary
          </h3>

          <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-xs">
                <div className="flex items-center space-x-3 text-left">
                  <div className="h-10 w-10 bg-white dark:bg-zinc-900 border border-neutral-100 dark:border-zinc-850 rounded overflow-hidden">
                    <img src={item.product.images[0]} alt={item.product.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-200 truncate max-w-[120px]">{item.product.name}</p>
                    <p className="text-[10px] text-neutral-400 font-mono">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-mono font-bold text-neutral-700 dark:text-neutral-300">${item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-neutral-200 dark:border-zinc-850 pt-4 text-xs text-left text-neutral-600 dark:text-zinc-400">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-mono">${subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-red-500">
                <span>VIP Key Discount</span>
                <span className="font-mono">-${discount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Atelier Shipping</span>
              <span className="font-mono">{subtotal > 1500 ? 'Free' : '$35'}</span>
            </div>
            <div className="flex justify-between">
              <span>VAT Surcharges</span>
              <span className="font-mono">${Math.round((subtotal - discount) * 0.08)}</span>
            </div>
            {couponCode && (
              <div className="flex justify-between text-amber-500 text-[10px] font-bold font-mono">
                <span>Code Active:</span>
                <span>{couponCode}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-neutral-900 dark:text-white font-black border-t border-neutral-200 dark:border-zinc-800 pt-2">
              <span>Grand Total</span>
              <span className="font-mono text-amber-500 text-lg">${total}</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isPlacing}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-neutral-950 hover:bg-neutral-800 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 text-white font-bold text-xs tracking-widest uppercase rounded-full transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {isPlacing ? (
              <div className="flex items-center space-x-2">
                <div className="h-4 w-4 border-2 border-white dark:border-black border-t-transparent animate-spin rounded-full" />
                <span>PROCESSING SECURE...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span>PLACE SECURE ORDER</span>
              </div>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
