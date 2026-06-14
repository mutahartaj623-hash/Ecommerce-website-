import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Truck, CheckCircle2, Package, Compass, RotateCcw, HelpCircle } from 'lucide-react';
import { Order } from '../types';
import { DB } from '../db/supabase';

interface OrderTrackerProps {
  onBackToShop: () => void;
}

export default function OrderTracker({ onBackToShop }: OrderTrackerProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchId, setSearchId] = useState('');
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const list = await DB.getOrders();
    setOrders(list);
    if (list.length > 0) {
      setActiveOrder(list[0]); // default to newest
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    const found = orders.find(o => o.id.includes(searchId) || o.trackingNumber.includes(searchId));
    if (found) {
      setActiveOrder(found);
    } else {
      alert("No corresponding VIP order code located.");
    }
  };

  const handleCycleStatus = async (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    let nextStatus: Order['status'] = 'ordered';
    if (order.status === 'ordered') nextStatus = 'processing';
    else if (order.status === 'processing') nextStatus = 'shipped';
    else if (order.status === 'shipped') nextStatus = 'delivered';
    else nextStatus = 'ordered';

    await DB.updateOrderStatus(orderId, nextStatus);
    await loadOrders();
    // Refresh currently viewing
    const updated = await DB.getOrders();
    const current = updated.find(o => o.id === orderId);
    if (current) setActiveOrder(current);
  };

  // Tracking visual helper mapping
  const steps = [
    { label: 'Registered', key: 'ordered', desc: 'Acquisition registered in Swiss ledgers.', icon: Package },
    { label: 'In Workshop', key: 'processing', desc: 'Craftsmen sizing & polishing components.', icon: RotateCcw },
    { label: 'Dispatched', key: 'shipped', desc: 'Encrypted fast transport in transit.', icon: Truck },
    { label: 'Delivered', key: 'delivered', desc: 'Bespoke hand-signature received.', icon: CheckCircle2 }
  ];

  const getStatusIndex = (status: Order['status']) => {
    if (status === 'ordered') return 0;
    if (status === 'processing') return 1;
    if (status === 'shipped') return 2;
    if (status === 'delivered') return 3;
    return 0;
  };

  const activeIndex = activeOrder ? getStatusIndex(activeOrder.status) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 border-b border-neutral-100 dark:border-zinc-900 pb-4">
        <div className="text-left">
          <h1 className="text-xl md:text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-wider">
            ATELIER TRACKING SYSTEM
          </h1>
          <p className="text-xs text-neutral-400 font-light mt-1">Audit and monitor real-time luxury fulfillment stages.</p>
        </div>

        {/* Search tracker fields */}
        <form onSubmit={handleSearch} className="mt-4 md:mt-0 flex gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search Order Code / Waybill"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="text-xs p-2.5 border rounded-xl bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-800 dark:text-neutral-200 uppercase"
          />
          <button
            type="submit"
            className="px-4 py-2.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 text-white font-mono text-[10px] uppercase font-bold rounded-xl"
          >
            Query
          </button>
        </form>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-24 space-y-4">
          <Compass className="h-12 w-12 text-neutral-300 dark:text-neutral-800 mx-auto animate-spin stroke-1" />
          <h3 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 uppercase tracking-widest">No Acquisitions Recorded</h3>
          <p className="text-xs text-neutral-400 max-w-xs mx-auto font-light">Acquire handcrafted items first to verify the tracking pipelines.</p>
          <button
            onClick={onBackToShop}
            className="px-5 py-2.5 bg-neutral-950 text-white dark:bg-amber-500 dark:text-black font-semibold text-[10px] tracking-widest uppercase rounded-full"
          >
            Return to Atelier
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: List of historical orders */}
          <div className="lg:col-span-4 space-y-3 max-h-[500px] overflow-y-auto pr-2">
            <h3 className="text-left text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Acquisitions Registry</h3>
            {orders.map((o) => (
              <div
                key={o.id}
                onClick={() => setActiveOrder(o)}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  activeOrder?.id === o.id
                    ? 'border-amber-500 bg-amber-500/5'
                    : 'border-neutral-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-800'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono font-bold text-neutral-800 dark:text-neutral-200 uppercase truncate max-w-[150px]">
                    {o.id}
                  </span>
                  <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    o.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                    o.status === 'shipped' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'
                  }`}>
                    {o.status}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-3 text-[10px] text-neutral-450 dark:text-zinc-500 font-light">
                  <span>{o.date}</span>
                  <span className="font-mono font-bold text-neutral-900 dark:text-neutral-200">${o.total}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Detailed Tracker Pipeline representation */}
          {activeOrder && (
            <div className="lg:col-span-8 bg-white dark:bg-zinc-950 border border-neutral-150 dark:border-zinc-900 rounded-3xl p-6 md:p-8 space-y-8 text-left">
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-neutral-100 dark:border-zinc-900 pb-5">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-450 font-bold block">Current Viewing Order</span>
                  <p className="text-sm font-mono font-bold uppercase text-neutral-800 dark:text-neutral-200 mt-1 select-all">{activeOrder.id}</p>
                </div>
                <div className="text-right sm:text-right">
                  <span className="text-[9px] uppercase tracking-widest text-neutral-450 font-bold block">Consignment Waybill</span>
                  <p className="text-xs font-mono font-bold text-amber-500 mt-1 select-all">{activeOrder.trackingNumber}</p>
                </div>
              </div>

              {/* Status Tracking active nodes pipeline */}
              <div className="relative pt-6">
                
                {/* Horizontal active status background line */}
                <div className="absolute top-[52px] left-8 right-8 h-1 bg-neutral-200 dark:bg-zinc-800 -z-5 pr-8" />
                <div 
                  className="absolute top-[52px] left-8 h-1 bg-amber-500 -z-5 transition-all duration-1000"
                  style={{ width: `${(activeIndex / (steps.length - 1)) * 88}%` }}
                />

                <div className="grid grid-cols-4 gap-2 relative">
                  {steps.map((st, idx) => {
                    const Icon = st.icon;
                    const isPassed = idx <= activeIndex;
                    const isCurrent = idx === activeIndex;

                    return (
                      <div key={st.key} className="flex flex-col items-center text-center">
                        <div className={`h-11 w-11 rounded-full border-2 flex items-center justify-center transition-all duration-700 bg-white dark:bg-zinc-950 ${
                          isCurrent ? 'border-amber-500 text-amber-500 font-bold scale-110 shadow-lg shadow-amber-500/10' :
                          isPassed ? 'border-amber-500 text-neutral-800 dark:text-neutral-200' : 'border-neutral-200 dark:border-zinc-850 text-neutral-400'
                        }`}>
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider mt-3 ${isPassed ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400'}`}>
                          {st.label}
                        </span>
                        <span className="text-[9px] text-neutral-450 dark:text-zinc-500 font-light hidden sm:block max-w-[120px] mt-1 leading-relaxed">
                          {st.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items in active order list */}
              <div className="bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl p-4 md:p-6 border border-neutral-100 dark:border-zinc-850 space-y-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">Inventory Manifest</span>
                <div className="space-y-3">
                  {activeOrder.items.map((it) => (
                    <div key={it.productId} className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-3 text-left">
                        <img src={it.image} alt={it.name} className="h-8 w-8 object-cover rounded bg-white dark:bg-neutral-950" />
                        <div>
                          <p className="font-semibold text-neutral-800 dark:text-neutral-200">{it.name}</p>
                          <p className="text-[9px] text-neutral-450 font-light italic">Quantity: {it.quantity} x ${it.price}</p>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-neutral-900 dark:text-neutral-300">${it.price * it.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulation Helper Panel */}
              <div className="border border-amber-500/10 bg-amber-500/[0.02] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2 text-amber-500 font-medium">
                  <HelpCircle className="h-4 w-4 shrink-0" />
                  <span className="text-left">Evaluate tracking stages? Simulate our Swiss delivery cycle instantly!</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCycleStatus(activeOrder.id)}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-mono text-[9px] uppercase font-bold rounded-lg self-start sm:self-center shrink-0"
                >
                  Cycle State
                </button>
              </div>

              {/* Delivery details metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-neutral-600 dark:text-zinc-400">
                <div>
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block mb-1">Shipping Agent</span>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-200">Aura Courier Express</p>
                  <p className="font-light mt-0.5">{activeOrder.shippingAddress.fullName}</p>
                  <p className="font-light mt-0.5">{activeOrder.shippingAddress.addressLine}</p>
                  <p className="font-light mt-0.5">{activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.postalCode}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-neutral-400 block mb-1">Consignment Summary</span>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono">${activeOrder.subtotal}</span>
                    </div>
                    {activeOrder.discount > 0 && (
                      <div className="flex justify-between text-red-500">
                        <span>VIP Key Deduct</span>
                        <span className="font-mono">-${activeOrder.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-950 dark:text-white font-bold border-t border-neutral-100 dark:border-zinc-850 pt-1">
                      <span>Total Invoice</span>
                      <span className="font-mono text-amber-500">${activeOrder.total}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
