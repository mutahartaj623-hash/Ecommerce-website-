import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Sparkles, Moon, Sun, ShieldAlert, FileText, HelpCircle, PhoneCall, Info } from 'lucide-react';
import { Product, UserProfile } from '../types';

interface NavbarProps {
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  cartCount: number;
  wishlistCount: number;
  profile: UserProfile;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categories: string[];
  setView: (v: string) => void;
  currentView: string;
  onOpenCart: () => void;
  onOpenAiShopper: () => void;
}

export default function Navbar({
  theme,
  setTheme,
  cartCount,
  wishlistCount,
  profile,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categories,
  setView,
  currentView,
  onOpenCart,
  onOpenAiShopper,
}: NavbarProps) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b backdrop-blur-md bg-white/70 dark:bg-black/70 border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => setView('shop')}>
            <span className="text-xl md:text-2xl font-black tracking-widest text-neutral-900 dark:text-white transition-colors">
              AURA
            </span>
            <span className="text-xs font-bold text-amber-500 ml-1 tracking-widest border border-amber-500 px-1 py-[1px] rounded transition-transform group-hover:scale-105">
              LUXE
            </span>
          </div>

          {/* Quick Category Tabs (Desktop) */}
          <div className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => { setView('shop'); setActiveCategory('All'); }}
              className={`px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                currentView === 'shop' && activeCategory === 'All'
                  ? 'text-amber-500 border-b border-amber-500'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              All Items
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setView('shop'); setActiveCategory(cat); }}
                className={`px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                  currentView === 'shop' && activeCategory === cat
                    ? 'text-amber-500 border-b border-amber-500'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Search Bar */}
          <div className="hidden md:flex flex-1 max-w-sm mx-4 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search curations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-4 py-2 border rounded-full bg-neutral-50/50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 text-neutral-800 dark:text-neutral-200"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-2 md:space-x-4">
            
            {/* AI Shopper Trigger */}
            <button
              onClick={onOpenAiShopper}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium text-xs tracking-wider animate-pulse transition-all shadow-md active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline font-mono">AI CONCIERGE</span>
            </button>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => { setView('shop'); setSearchQuery(''); setActiveCategory('All'); }}
              className="p-2 relative rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 transition-colors"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="p-2 relative rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 dark:bg-amber-500 text-[10px] font-bold text-white dark:text-black">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center space-x-1 p-1 rounded-full hover:ring-2 hover:ring-neutral-200 dark:hover:ring-neutral-800 transition-all focus:outline-none"
              >
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-7 w-7 rounded-full object-cover border border-amber-500/30"
                />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border bg-white dark:bg-neutral-950 border-neutral-100 dark:border-neutral-900 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-900">
                    <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">{profile.fullName}</p>
                    <p className="text-[10px] text-neutral-400 truncate">{profile.email}</p>
                  </div>
                  
                  <button
                    onClick={() => { setView('tracker'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 mr-2.5 text-neutral-400" />
                    My Orders
                  </button>

                  <button
                    onClick={() => { setView('admin'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-amber-600 font-medium hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-colors"
                  >
                    <ShieldAlert className="h-3.5 w-3.5 mr-2.5 text-amber-500" />
                    Admin Terminal
                  </button>

                  <hr className="my-1 border-neutral-100 dark:border-neutral-900" />

                  <button
                    onClick={() => { setView('about'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transitional-colors"
                  >
                    <Info className="h-3.5 w-3.5 mr-2.5 text-neutral-400" />
                    About Aura
                  </button>

                  <button
                    onClick={() => { setView('contact'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transitional-colors"
                  >
                    <PhoneCall className="h-3.5 w-3.5 mr-2.5 text-neutral-400" />
                    Contact Atelier
                  </button>

                  <button
                    onClick={() => { setView('faq'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transitional-colors"
                  >
                    <HelpCircle className="h-3.5 w-3.5 mr-2.5 text-neutral-400" />
                    FAQ & Help
                  </button>

                  <button
                    onClick={() => { setView('terms'); setProfileDropdownOpen(false); }}
                    className="flex w-full items-center px-4 py-2 text-xs text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transitional-colors"
                  >
                    <FileText className="h-3.5 w-3.5 mr-2.5 text-neutral-400" />
                    Terms & Privacy
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile/Tablet Category list */}
      <div className="lg:hidden flex items-center px-4 pb-3 overflow-x-auto space-x-2 scrollbar-none scroll-smooth">
        <button
          onClick={() => { setView('shop'); setActiveCategory('All'); }}
          className={`flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase transition-colors ${
            activeCategory === 'All'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
              : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
          }`}
        >
          All curations
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setView('shop'); setActiveCategory(cat); }}
            className={`flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase transition-colors ${
              activeCategory === cat
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </nav>
  );
}
