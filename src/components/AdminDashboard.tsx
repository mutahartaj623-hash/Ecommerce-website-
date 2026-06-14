import React, { useState, useEffect } from 'react';
import { DollarSign, Archive, ClipboardList, TrendingUp, RefreshCw, Trash2, Edit3, HelpCircle, Save } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Product, Order } from '../types';
import { DB } from '../db/supabase';

interface AdminDashboardProps {
  products: Product[];
  onRefreshProducts: () => void;
}

export default function AdminDashboard({ products, onRefreshProducts }: AdminDashboardProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'analytics' | 'inventory' | 'orders'>('analytics');

  // Inventory editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editStock, setEditStock] = useState(0);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const list = await DB.getOrders();
    setOrders(list);
  };

  const handleUpdateStockPrice = async (p: Product) => {
    const updated: Product = {
      ...p,
      price: editPrice,
      inventory: editStock
    };
    await DB.updateProduct(updated);
    setEditingId(null);
    onRefreshProducts();
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Are you sure you want to remove this curated item from database circulation?")) {
      await DB.deleteProduct(id);
      onRefreshProducts();
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    await DB.updateOrderStatus(orderId, status);
    loadOrders();
  };

  // Compile calculations
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSalesFormatted = totalSales.toLocaleString();
  const averageTicket = orders.length > 0 ? Math.round(totalSales / orders.length) : 0;
  
  // High-fidelity Mock analytics for Recharts
  const chartData = [
    { name: 'Mon', sales: 4200 + (orders[2]?.total || 0), visits: 120 },
    { name: 'Tue', sales: 6500, visits: 232 },
    { name: 'Wed', sales: 8400 + (orders[1]?.total || 0), visits: 341 },
    { name: 'Thu', sales: 7100, visits: 280 },
    { name: 'Fri', sales: 11000 + (orders[0]?.total || 0), visits: 450 },
    { name: 'Sat', sales: 14500, visits: 590 },
    { name: 'Sun', sales: 19500 + totalSales, visits: 720 }
  ];

  const categoryDistribution = [
    { name: 'Chrono', count: products.filter(p => p.category === 'Chronographs').length, fill: '#f59e0b' },
    { name: 'Acoustic', count: products.filter(p => p.category === 'Acoustics').length, fill: '#78716c' },
    { name: 'Essence', count: products.filter(p => p.category === 'Essence').length, fill: '#7c2d12' },
    { name: 'Apparel', count: products.filter(p => p.category === 'Apparel').length, fill: '#27272a' },
    { name: 'Lumi', count: products.filter(p => p.category === 'Luminaires').length, fill: '#09090b' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Tab Navigation header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-neutral-100 dark:border-zinc-900 pb-4 mb-6">
        <div className="text-left">
          <h1 className="text-xl md:text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-wider">
            Luxe Admin Terminal
          </h1>
          <p className="text-xs text-neutral-400 font-light mt-0.5">Control center for stock, conversions, and fulfillment chains.</p>
        </div>

        {/* Tab Selection buttons */}
        <div className="mt-4 md:mt-0 flex gap-2">
          {['analytics', 'inventory', 'orders'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 border rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? 'bg-neutral-900 text-white dark:bg-amber-500 dark:text-black border-transparent'
                  : 'border-neutral-200 dark:border-zinc-805 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-zinc-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Estimated GMV Volume', val: `$${totalSalesFormatted}`, desc: 'Total sales invoices logged', icon: DollarSign, color: 'text-amber-500' },
          { label: 'Average Ticket Value', val: `$${averageTicket}`, desc: 'Valuation per checked-out coffret', icon: TrendingUp, color: 'text-blue-500' },
          { label: 'Fulfillment Inbound', val: String(orders.length), desc: 'Active orders placed this cycle', icon: ClipboardList, color: 'text-emerald-500' },
          { label: 'Active Curated SKUs', val: String(products.length), desc: 'Current active catalog assets', icon: Archive, color: 'text-neutral-500' }
        ].map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="bg-white dark:bg-zinc-950 border border-neutral-150 dark:border-zinc-900 rounded-2xl p-4 md:p-5 text-left shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">{c.label}</span>
                <Icon className={`h-4.5 w-4.5 ${c.color}`} />
              </div>
              <h3 className="text-lg md:text-xl font-black text-neutral-900 dark:text-white mt-2 font-mono">{c.val}</h3>
              <p className="text-[9px] text-neutral-400 font-light mt-1">{c.desc}</p>
            </div>
          );
        })}
      </div>

      {/* tab body blocks */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Sales performance trend Area Graph */}
            <div className="lg:col-span-8 bg-white dark:bg-zinc-950 border border-neutral-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm">
              <h3 className="text-left text-xs font-black uppercase tracking-widest text-neutral-400 mb-6">Masion Weekly Sales Sieve ($USD)</h3>
              <div className="h-80 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="name" stroke="#888" tickLine={false} />
                    <YAxis stroke="#888" tickLine={false} />
                    <Tooltip contentStyle={{ background: '#18181b', border: 0, borderRadius: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="sales" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Catalog breakdown bar count */}
            <div className="lg:col-span-4 bg-white dark:bg-zinc-950 border border-neutral-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <h3 className="text-left text-xs font-black uppercase tracking-widest text-neutral-400 mb-4">Curated Tag Distribution</h3>
              <div className="h-56 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryDistribution} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" tickLine={false} />
                    <YAxis stroke="#888" tickLine={false} />
                    <Tooltip contentStyle={{ background: '#18181b', border: 0, borderRadius: '12px', color: '#fff' }} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[10px] text-neutral-400 font-light text-left mt-4 border-t border-neutral-50 pt-3">
                Total item variety balanced across core brand channels. Keep watches stocked for maximizing order volumes.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="bg-white dark:bg-zinc-950 border border-neutral-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm overflow-x-auto text-left">
          <table className="w-full text-xs text-left text-neutral-650 dark:text-zinc-350 min-w-[700px]">
            <thead>
              <tr className="border-b border-neutral-100 dark:border-zinc-900 text-neutral-400 uppercase text-[10px] font-bold">
                <th className="pb-3 pl-2">SKU Asset</th>
                <th className="pb-3">Title</th>
                <th className="pb-3">Brand</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Stock count</th>
                <th className="pb-3 text-right pr-4">Operations</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const isEditing = editingId === p.id;
                return (
                  <tr key={p.id} className="border-b border-neutral-50 dark:border-zinc-900 last:border-0 hover:bg-neutral-50/50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="py-3.5 pl-2 font-mono font-bold text-[10px] text-neutral-400">{p.id}</td>
                    <td className="py-3.5 font-semibold text-neutral-800 dark:text-neutral-200">{p.name}</td>
                    <td className="py-3.5 font-light">{p.brand}</td>
                    
                    {/* Inline editing price field */}
                    <td className="py-3.5">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(Number(e.target.value))}
                          className="w-16 p-1 rounded bg-neutral-100 dark:bg-zinc-900 dark:text-white border border-neutral-300 dark:border-zinc-800 font-mono"
                        />
                      ) : (
                        <span className="font-mono font-medium">${p.price}</span>
                      )}
                    </td>

                    {/* Inline editing stock counter */}
                    <td className="py-3.5">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(Number(e.target.value))}
                          className="w-14 p-1 rounded bg-neutral-100 dark:bg-zinc-900 dark:text-white border border-neutral-300 dark:border-zinc-800 font-mono"
                        />
                      ) : (
                        <span className={`font-mono px-2 py-0.5 rounded ${p.inventory <= 5 ? 'bg-amber-550/10 text-amber-500 font-bold' : ''}`}>
                          {p.inventory} units
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 text-right pr-4 space-x-2">
                      {isEditing ? (
                        <button
                          onClick={() => handleUpdateStockPrice(p)}
                          className="p-1.5 rounded-full bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/30 active:scale-95 transition-all text-[10px]"
                        >
                          <Save className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingId(p.id);
                            setEditPrice(p.price);
                            setEditStock(p.inventory);
                          }}
                          className="p-1.5 rounded-full hover:bg-neutral-150 dark:hover:bg-zinc-900 text-neutral-500 hover:text-black dark:hover:text-white active:scale-95 transition-all"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 rounded-full hover:bg-red-500/15 text-neutral-450 hover:text-red-500 active:scale-95 transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-zinc-950 border border-neutral-100 dark:border-zinc-900 rounded-3xl p-6 shadow-sm overflow-x-auto text-left">
          {orders.length === 0 ? (
            <p className="text-neutral-400 font-light italic text-center py-10">No active boutique shipments logged.</p>
          ) : (
            <table className="w-full text-xs text-left text-neutral-650 dark:text-zinc-350 min-w-[700px]">
              <thead>
                <tr className="border-b border-neutral-100 dark:border-zinc-900 text-neutral-400 uppercase text-[10px] font-bold">
                  <th className="pb-3 pl-2">Consignment ID</th>
                  <th className="pb-3">Recipient</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Total Cost</th>
                  <th className="pb-3">Shipment State</th>
                  <th className="pb-3 text-right pr-4">Transition</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-neutral-50 dark:border-zinc-900 last:border-0 hover:bg-neutral-50/50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="py-3.5 pl-2 font-mono font-bold text-[10px] uppercase text-neutral-400">{o.id}</td>
                    <td className="py-3.5 font-semibold text-neutral-800 dark:text-neutral-200">{o.shippingAddress.fullName}</td>
                    <td className="py-3.5 font-light">{o.date}</td>
                    <td className="py-3.5 font-mono font-bold text-amber-500">${o.total}</td>
                    <td className="py-3.5">
                      <span className={`text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded ${
                        o.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-500' :
                        o.status === 'shipped' ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right pr-4">
                      {/* Dropdown status update mapping */}
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value as any)}
                        className="text-[10px] p-1.5 rounded-lg border bg-neutral-50 dark:bg-zinc-900 border-neutral-200 dark:border-zinc-800 focus:outline-none"
                      >
                        <option value="ordered">Ordered</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

    </div>
  );
}
