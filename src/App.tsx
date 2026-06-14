import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutSection from './components/CheckoutSection';
import OrderTracker from './components/OrderTracker';
import AdminDashboard from './components/AdminDashboard';
import AboutContactFaq from './components/AboutContactFaq';
import AiShopper from './components/AiShopper';

import { Product, CartItem, Order, UserProfile } from './types';
import { DB } from './db/supabase';
import { Sparkles, ArrowRight, ShieldAlert, SlidersHorizontal, Sliders, VolumeX, Moon, Sun, Star } from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [currentView, setCurrentView] = useState('shop');
  
  // Products list & metadata
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  
  // User Profile
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // States for matching filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedRating, setSelectedRating] = useState(0);
  const [budgetLimit, setBudgetLimit] = useState(4000);

  // Interactive UI triggers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiShopperOpen, setIsAiShopperOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Checkout flow state
  const [checkoutData, setCheckoutData] = useState<{
    subtotal: number,
    discount: number,
    total: number,
    couponCode: string
  } | null>(null);

  // AI curation states
  const [aiMood, setAiMood] = useState('avant-garde minimalist');
  const [aiRecommendations, setAiRecommendations] = useState<{ id: string; reason: string }[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiChecked, setAiChecked] = useState(false);

  // Notifications/Banner alert
  const [alertText, setAlertText] = useState('Complementary fast global transport actively prepared for products above $1,500.');

  useEffect(() => {
    // Force dark template styles onto document elements
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Load initial database parameters
  useEffect(() => {
    loadCatalog();
  }, []);

  const loadCatalog = async () => {
    const pList = await DB.getProducts();
    setProducts(pList);
    
    // Unique list computations
    const cats = Array.from(new Set(pList.map(p => p.category)));
    setCategories(cats);

    const brs = Array.from(new Set(pList.map(p => p.brand)));
    setBrands(brs);

    const userProfile = await DB.getProfile();
    setProfile(userProfile);

    // Initial draft seed for cart simulation
    const initialCart: CartItem[] = [
      {
        id: 'cart_01',
        product: pList.find(p => p.id === 'prod_acoustic_01') || pList[2],
        quantity: 1
      }
    ];
    setCartItems(initialCart);
  };

  if (!profile) return <div className="h-screen flex items-center justify-center bg-zinc-950 font-mono text-amber-500">INITIATING AURA CATALOG ENGINE...</div>;

  // --- ACTIONS ---

  const handleToggleWishlist = async (productId: string) => {
    const updatedWish = profile.wishlist.includes(productId)
      ? profile.wishlist.filter(id => id !== productId)
      : [...profile.wishlist, productId];

    const updatedProfile = { ...profile, wishlist: updatedWish };
    setProfile(updatedProfile);
    await DB.saveProfile(updatedProfile);
    setAlertText(`Wishlist modified successfully.`);
  };

  const handleAddToCart = (product: Product, quantity: number, size?: string) => {
    if (product.inventory === 0) return;

    setCartItems(prev => {
      const idx = prev.findIndex(item => item.product.id === product.id && item.size === size);
      if (idx !== -1) {
        const u = [...prev];
        u[idx].quantity = Math.min(product.inventory, u[idx].quantity + quantity);
        return u;
      } else {
        return [...prev, {
          id: `cart_item_${Date.now()}`,
          product,
          quantity,
          size
        }];
      }
    });

    setAlertText(`${quantity} x [${product.name}] placed in your coffret.`);
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (id: string, qty: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutInit = (subtotal: number, discount: number, total: number, couponCode: string) => {
    setCheckoutData({ subtotal, discount, total, couponCode });
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  const handlePlaceOrder = async (address: any, paymentMethod: string) => {
    if (!checkoutData) return;

    const newOrder: Order = {
      id: `AURAX-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: cartItems.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0]
      })),
      shippingAddress: address,
      paymentMethod,
      subtotal: checkoutData.subtotal,
      discount: checkoutData.discount,
      total: checkoutData.total,
      status: 'ordered',
      trackingNumber: `AWB-${Math.floor(100000 + Math.random() * 900000)}`
    };

    await DB.placeOrder(newOrder);
    setCartItems([]);
    setCheckoutData(null);
    await loadCatalog(); // Refresh inventory
    setCurrentView('tracker');
  };

  // Trigger AI Curation on server
  const handleTriggerAiCuration = async () => {
    setAiLoading(true);
    setAiChecked(true);
    setAiRecommendations([]);

    try {
      const response = await fetch('/api/gemini/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood: aiMood,
          budget: budgetLimit,
          category: activeCategory,
          products // Send current list
        })
      });

      const data = await response.json();
      if (data.success && data.recommendations) {
        setAiRecommendations(data.recommendations);
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      console.error("AI Curation error:", err);
      // Fallback matching logic if offline/simulation
      const filtered = products
        .filter(p => {
          if (activeCategory !== 'All' && p.category !== activeCategory) return false;
          if (p.price > budgetLimit) return false;
          return true;
        })
        .slice(0, 2);

      setAiRecommendations(filtered.map(p => ({
        id: p.id,
        reason: `Hand-selected by local sifting algorithms to fit your pricing ceiling and minimalist aesthetic.`
      })));
    } finally {
      setAiLoading(false);
    }
  };

  // --- FILTER CORE RESULTS ---
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand;
    const matchRating = p.rating >= selectedRating;
    const matchPrice = p.price <= budgetLimit;

    return matchSearch && matchCat && matchBrand && matchRating && matchPrice;
  });

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-zinc-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
      
      {/* Visual System alert header */}
      <div className="bg-neutral-900 dark:bg-amber-500 text-amber-500 dark:text-zinc-950 py-2.5 px-4 text-center text-[10px] md:text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center space-x-2 border-b border-neutral-800 dark:border-amber-600">
        <Sparkles className="h-4 w-4 animate-spin" />
        <span>{alertText}</span>
      </div>

      {/* Responsive Glassmorphic Navbar */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={profile.wishlist.length}
        profile={profile}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
        setView={setCurrentView}
        currentView={currentView}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiShopper={() => setIsAiShopperOpen(true)}
      />

      {/* Main Core Body Views */}
      <main className="flex-grow">
        {currentView === 'shop' && (
          <div className="space-y-8 pb-16">
            
            {/* Carousel Promotional Banner widget */}
            <Hero />

            {/* Catalog workspace container */}
            <div id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Advanced Sieve Filters sidebar (Desktop) */}
                <aside className="lg:col-span-3 space-y-6 bg-white dark:bg-zinc-950 border border-neutral-150 dark:border-zinc-900 p-6 rounded-3xl text-left shadow-sm">
                  <div className="flex items-center justify-between border-b pb-3 border-neutral-100 dark:border-zinc-900">
                    <h3 className="text-xs font-black uppercase tracking-widest font-sans flex items-center">
                      <SlidersHorizontal className="h-4 w-4 mr-2 text-amber-500" />
                      Refinement Sieve
                    </h3>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('All');
                        setSelectedBrand('All');
                        setSelectedRating(0);
                        setBudgetLimit(4000);
                        setAiChecked(false);
                        setAiRecommendations([]);
                      }}
                      className="text-[9px] font-mono tracking-wider font-bold text-neutral-400 hover:text-red-500 uppercase"
                    >
                      Reset All
                    </button>
                  </div>

                  {/* Brand select list */}
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-semibold mb-2">Masion Brand</label>
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="w-full text-xs p-2 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-zinc-800 focus:outline-none"
                    >
                      <option value="All">All Masions</option>
                      {brands.map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  {/* Budget price range slider (Highly responsive size) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Budget Cap</label>
                      <span className="text-xs font-mono font-bold text-amber-500">${budgetLimit}</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="4000"
                      step="50"
                      value={budgetLimit}
                      onChange={(e) => setBudgetLimit(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer text-xs"
                    />
                    <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                      <span>$100</span>
                      <span>$4,000</span>
                    </div>
                  </div>

                  {/* Rating selections */}
                  <div className="space-y-2">
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Patron Feedback</label>
                    <div className="space-y-1.5">
                      {[4, 4.5, 4.8].map(stars => (
                        <button
                          key={stars}
                          onClick={() => setSelectedRating(selectedRating === stars ? 0 : stars)}
                          className={`w-full flex items-center justify-between text-xs p-1.5 rounded-lg transition-all ${
                            selectedRating === stars
                              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                              : 'hover:bg-neutral-50 dark:hover:bg-zinc-900 text-neutral-600 dark:text-neutral-400'
                          }`}
                        >
                          <div className="flex items-center space-x-1">
                            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                            <span>{stars}+ Star rating</span>
                          </div>
                          <span className="text-[9px] font-mono px-1 bg-neutral-100 dark:bg-zinc-900 text-neutral-400 rounded">
                            {products.filter(p => p.rating >= stars).length} items
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI RECOMMENDATION ADAPTER SECTION */}
                  <div className="border-t border-neutral-150 dark:border-zinc-900 pt-6 space-y-4">
                    <div className="bg-neutral-900 dark:bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 h-10 w-10 bg-amber-500/10 rounded-full blur-lg" />
                      <div className="inline-flex items-center space-x-1.5 text-amber-500 tracking-widest text-[9px] font-bold font-mono uppercase mb-2">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>AURA AI CURATOR</span>
                      </div>
                      
                      <label className="block text-[8px] text-neutral-300 uppercase tracking-wider font-mono mb-1">Tailor Style Vibe:</label>
                      <input
                        type="text"
                        value={aiMood}
                        onChange={(e) => setAiMood(e.target.value)}
                        placeholder="e.g. Italian tailoring/Geneva gold"
                        className="w-full text-[10px] p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-neutral-200 focus:outline-none mb-3"
                      />

                      <button
                        type="button"
                        onClick={handleTriggerAiCuration}
                        disabled={aiLoading}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold font-mono text-[9px] uppercase tracking-widest rounded-lg transition-all disabled:opacity-50"
                      >
                        {aiLoading ? 'ANALYZING ATELIER...' : 'SOLICIT AI CURATIONS'}
                      </button>
                    </div>

                    {/* AI curation explanations listing */}
                    {aiChecked && (
                      <div className="bg-amber-500/5 border border-amber-500/15 rounded-2xl p-4 space-y-2 text-left">
                        <span className="text-[9px] text-amber-500 uppercase tracking-wider font-mono block">Curator fits found:</span>
                        {aiRecommendations.length === 0 && !aiLoading && (
                          <p className="text-[10px] text-neutral-400 italic">No fits match. Loosen budget or category selection.</p>
                        )}
                        {aiRecommendations.map(rec => {
                          const item = products.find(p => p.id === rec.id);
                          if (!item) return null;
                          return (
                            <div key={rec.id} className="text-[10px] border-b border-amber-500/5 pb-2 last:border-0 last:pb-0 font-light">
                              <span
                                onClick={() => { setSelectedProduct(item); }}
                                className="font-semibold text-neutral-900 dark:text-neutral-100 hover:text-amber-500 cursor-pointer"
                              >
                                {item.name}
                              </span>
                              <p className="text-neutral-500 dark:text-zinc-400 mt-0.5 leading-relaxed font-light italic">
                                "{rec.reason}"
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </aside>

                {/* Core Products Grid view (Desktop) */}
                <div className="lg:col-span-9 space-y-6">
                  
                  {/* Results counts */}
                  <div className="flex justify-between items-center text-left">
                    <div>
                      <h2 className="text-base font-black tracking-wider uppercase text-neutral-900 dark:text-white">
                        {activeCategory === 'All' ? 'MAISON CATALOG' : activeCategory}
                      </h2>
                      <p className="text-[10px] text-neutral-400 font-light mt-0.5">Showing {filteredProducts.length} certified handcrafted curations</p>
                    </div>

                    {/* Category quick badges */}
                    <span className="hidden sm:inline text-xs font-mono font-medium text-neutral-400 border border-neutral-200 dark:border-zinc-850 rounded px-2.5 py-1">
                      VAT inclusion verified
                    </span>
                  </div>

                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-zinc-950 border border-neutral-150 dark:border-zinc-900 rounded-3xl space-y-3">
                      <VolumeX className="h-10 w-10 text-neutral-300 dark:text-zinc-800 mx-auto stroke-1" />
                      <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200">No curations match Criteria</h4>
                      <p className="text-xs text-neutral-400 max-w-xs mx-auto font-light">Modify price sliders, filter checkboxes, or change search query keywords.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {filteredProducts.map((prod) => (
                        <ProductCard
                          key={prod.id}
                          product={prod}
                          isWishlisted={profile.wishlist.includes(prod.id)}
                          onToggleWishlist={() => { handleToggleWishlist(prod.id); }}
                          onAddToCart={() => handleAddToCart(prod, 1)}
                          onQuickView={() => setSelectedProduct(prod)}
                        />
                      ))}
                    </div>
                  )}

                </div>

              </div>
            </div>

          </div>
        )}

        {/* 2. CHECKOUT VIEW */}
        {currentView === 'checkout' && checkoutData && (
          <CheckoutSection
            cartItems={cartItems}
            subtotal={checkoutData.subtotal}
            discount={checkoutData.discount}
            total={checkoutData.total}
            couponCode={checkoutData.couponCode}
            onPlaceOrder={handlePlaceOrder}
            onCancel={() => { setCheckoutData(null); setCurrentView('shop'); }}
            userEmail={profile.email}
          />
        )}

        {/* 3. ORDER TRACKER VIEW */}
        {currentView === 'tracker' && (
          <OrderTracker onBackToShop={() => setCurrentView('shop')} />
        )}

        {/* 4. BACK-OFFICE ADMIN TERMINAL */}
        {currentView === 'admin' && (
          <AdminDashboard
            products={products}
            onRefreshProducts={loadCatalog}
          />
        )}

        {/* 5. BRAND INQUIRY/INFO/HELP/COMPLIANCE VIEWS */}
        {['about', 'contact', 'faq', 'terms'].includes(currentView) && (
          <AboutContactFaq view={currentView} />
        )}

      </main>

      {/* Slide Drawer Ai Personal Stylist Assistant */}
      <AiShopper
        isOpen={isAiShopperOpen}
        onClose={() => setIsAiShopperOpen(false)}
        products={products}
        onSelectProduct={(p) => { setSelectedProduct(p); }}
      />

      {/* Cart Tray Slider */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckoutInit}
      />

      {/* Product Detail overlays */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isWishlisted={profile.wishlist.includes(selectedProduct.id)}
          onToggleWishlist={() => handleToggleWishlist(selectedProduct.id)}
          onAddToCart={(qty, size) => { handleAddToCart(selectedProduct, qty, size); setSelectedProduct(null); }}
          relatedProducts={products.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id)}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {/* Luxurious visual footer */}
      <footer className="border-t bg-neutral-900 border-neutral-800 text-white py-12 text-left text-xs font-light tracking-wide mt-16 transition-colors font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h4 className="text-sm font-black tracking-widest uppercase text-white">AURA LUXE</h4>
            <p className="text-neutral-400 font-light leading-relaxed">
              An elite, design-crafted e-commerce sifter, refining watchmaking precision, spatial acoustics, organic essences, and baby wool cashmere.
            </p>
          </div>
          <div className="space-y-3">
            <h5 className="font-semibold uppercase tracking-wider text-amber-500">Maison Sieve Tabs</h5>
            <ul className="space-y-1 text-neutral-400">
              <li><button onClick={() => { setCurrentView('shop'); setActiveCategory('All'); }} className="hover:text-white">Shop Curations</button></li>
              <li><button onClick={() => setCurrentView('about')} className="hover:text-white">Artisan Chronicles</button></li>
              <li><button onClick={() => setCurrentView('faq')} className="hover:text-white">Patron Audits</button></li>
              <li><button onClick={() => setCurrentView('contact')} className="hover:text-white">Atelier Line</button></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h5 className="font-semibold uppercase tracking-wider text-amber-500">Secure Compliance</h5>
            <ul className="space-y-1 text-neutral-400">
              <li><button onClick={() => setCurrentView('terms')} className="hover:text-white">Merchant Integrity</button></li>
              <li><button onClick={() => setCurrentView('terms')} className="hover:text-white">Privacy Safeguard</button></li>
              <li><button onClick={() => setCurrentView('tracker')} className="hover:text-white font-bold">Consignments tracker</button></li>
              <li><button onClick={() => { setCurrentView('admin'); }} className="hover:text-amber-500 font-bold flex items-center"><ShieldAlert className="h-3 ml-1" /> Admin Terminal</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-semibold uppercase tracking-wider text-amber-500">Chronicle Newsletter</h5>
            <p className="text-neutral-400 font-light leading-relaxed">Assemble seasonal lookbook insights. Dispatched once per solar cycle.</p>
            <div className="flex gap-1 bg-neutral-950 border border-neutral-850 rounded-xl p-1 shrink-0">
              <input type="email" placeholder="patron@gmail.com" className="bg-transparent text-white px-2 py-1 flex-1 focus:outline-none" />
              <button 
                onClick={() => setAlertText("Lookbook subscription registered.")}
                className="bg-amber-500 text-neutral-950 px-3.5 py-1 text-[10px] font-bold uppercase rounded-lg active:scale-95"
              >
                Suscribe
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-800 mt-10 pt-6 text-center text-neutral-500 text-[10px] uppercase font-mono flex flex-col sm:flex-row justify-between gap-4">
          <span>© 2026 AURA LUXE INCORPORATIONS (GENEVA). ALL ASSETS INSIGNIAS SECURED.</span>
          <span>Crafted for mutahartaj623@gmail.com</span>
        </div>
      </footer>

    </div>
  );
}
