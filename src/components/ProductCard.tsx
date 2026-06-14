import React from 'react';
import { motion } from 'motion/react';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: () => any;
  onAddToCart: () => any;
  onQuickView: () => any;
  key?: any;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}: ProductCardProps): any {
  // Estimate discount percentage if original price exists
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="group relative border bg-white dark:bg-zinc-950 border-neutral-100 dark:border-neutral-900 rounded-2xl overflow-hidden shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.4)] hover:shadow-xl hover:border-neutral-200 dark:hover:border-zinc-800 transition-all duration-300 flex flex-col h-full"
    >
      {/* Badge container: New, Out of Stock, or Discount */}
      <div className="absolute top-3 left-3 z-10 flex flex-col space-y-1">
        {product.isNew && (
          <span className="bg-neutral-900 dark:bg-white text-white dark:text-black font-semibold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
            NEW IN
          </span>
        )}
        {product.inventory === 0 ? (
          <span className="bg-red-500 text-white font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md animate-pulse">
            SOLD OUT
          </span>
        ) : product.inventory < 5 ? (
          <span className="bg-amber-500 text-neutral-950 font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
            ONLY {product.inventory} LEFT
          </span>
        ) : null}
        {discountPercent > 0 && (
          <span className="bg-red-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-md">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* Wishlist Toggle Overlay */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist();
        }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all active:scale-90 ${
          isWishlisted
            ? 'bg-red-500/10 text-red-500 border border-red-500/30'
            : 'bg-black/40 hover:bg-black/60 text-white/80 border border-white/10'
        }`}
        aria-label="Wishlist Item"
      >
        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
      </button>

      {/* Image Core Gallery Zoom Container */}
      <div 
        onClick={onQuickView}
        className="relative aspect-square w-full bg-neutral-50 dark:bg-zinc-900 overflow-hidden cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* hover quick viewing buttons */}
        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView();
            }}
            className="flex items-center space-x-1 px-4 py-2 bg-white/90 dark:bg-black/90 hover:bg-white dark:hover:bg-black text-neutral-900 dark:text-white rounded-full shadow-md text-xs font-semibold tracking-wider transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>DETAILS</span>
          </button>
        </div>
      </div>

      {/* Product metadata */}
      <div className="p-4 md:p-5 flex flex-col flex-1 text-left">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 dark:text-neutral-500">
            {product.brand}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            <span className="text-[11px] font-mono font-bold text-neutral-700 dark:text-neutral-300">{product.rating}</span>
            <span className="text-[9px] text-neutral-400 font-normal">({product.reviewsCount})</span>
          </div>
        </div>

        <h3 
          onClick={onQuickView}
          className="text-xs md:text-sm font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1 hover:text-amber-500 cursor-pointer transition-colors"
        >
          {product.name}
        </h3>

        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 line-clamp-1 mt-1 font-light italic">
          {product.tagline}
        </p>

        {/* Pricing & Add cart buttons */}
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[10px] text-neutral-400 line-through font-mono">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-sm md:text-base font-mono font-black text-neutral-950 dark:text-amber-500">
              ${product.price}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            disabled={product.inventory === 0}
            className={`flex items-center justify-center p-2 rounded-full transition-all active:scale-95 ${
              product.inventory === 0
                ? 'bg-neutral-100 text-neutral-400 dark:bg-zinc-900 cursor-not-allowed'
                : 'bg-neutral-950 hover:bg-neutral-800 text-white dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
