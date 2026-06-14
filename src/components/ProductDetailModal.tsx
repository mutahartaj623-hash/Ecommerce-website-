import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Heart, ShoppingBag, Plus, Minus, MessageSquare, AlertCircle } from 'lucide-react';
import { Product, Review } from '../types';
import { DB } from '../db/supabase';

interface ProductDetailModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onAddToCart: (qty: number, size?: string) => void;
  relatedProducts: Product[];
  onSelectProduct: (p: Product) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  relatedProducts,
  onSelectProduct,
}: ProductDetailModalProps) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);
  
  // Review inputs
  const [author, setAuthor] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');

  // Reset internal states when product changes
  useEffect(() => {
    setSelectedImage(product.images[0]);
    setQuantity(1);
    setCommentInput('');
    setAuthor('');
    setReviewMessage('');
    
    if (product.category === 'Apparel') {
      setSelectedSize('M');
    } else {
      setSelectedSize('');
    }

    // Load reviews
    DB.getReviews(product.id).then(res => setReviews(res));
  }, [product]);

  if (!isOpen) return null;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !commentInput.trim()) {
      setReviewMessage("Please provide both your name and review remarks.");
      return;
    }

    const newRev: Review = {
      id: `rev_${Date.now()}`,
      productId: product.id,
      userName: author,
      rating: ratingInput,
      comment: commentInput,
      date: 'Today',
      verified: true
    };

    await DB.addReview(newRev);
    const updated = await DB.getReviews(product.id);
    setReviews(updated);
    setAuthor('');
    setCommentInput('');
    setReviewMessage("Review added successfully! Verified badge granted.");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-white dark:bg-zinc-950 border border-neutral-100 dark:border-zinc-800 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col md:max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-neutral-800 dark:text-neutral-200 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Core scrollable body */}
          <div className="overflow-y-auto p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Image Zoom Gallery */}
              <div className="space-y-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-50 dark:bg-zinc-900 border border-neutral-100 dark:border-zinc-900">
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="h-full w-full object-cover transition-all duration-300 transform hover:scale-110 cursor-zoom-in"
                  />
                </div>
                
                {/* Thumbnails list */}
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`h-16 w-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                        selectedImage === img ? 'border-amber-500' : 'border-neutral-100 dark:border-zinc-850 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Specifications, Add control, Descriptions */}
              <div className="flex flex-col text-left justify-between space-y-6">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] tracking-widest font-bold uppercase text-neutral-400 dark:text-neutral-500">
                    <span>{product.brand}</span>
                    <span>•</span>
                    <span className="text-amber-500">{product.category}</span>
                  </div>

                  <h1 className="text-xl md:text-2xl font-black text-neutral-900 dark:text-white mt-2">
                    {product.name}
                  </h1>

                  {/* Rating counts */}
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{product.rating}</span>
                    <span className="text-xs text-neutral-400 font-light">({product.reviewsCount} customer reviews)</span>
                  </div>

                  {/* Pricing block */}
                  <div className="flex items-end space-x-3 mt-4">
                    <span className="text-2xl font-mono font-black text-neutral-950 dark:text-amber-500">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm font-mono text-neutral-400 line-through pb-1">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Descriptive text */}
                  <p className="text-xs text-neutral-600 dark:text-zinc-400 leading-relaxed font-light mt-4">
                    {product.description}
                  </p>
                </div>

                {/* Sizing (If Apparel) */}
                {product.category === 'Apparel' && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Select Size:</span>
                    <div className="flex space-x-2 mt-2">
                      {['S', 'M', 'L', 'XL'].map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`h-9 w-9 text-xs rounded-full border flex items-center justify-center font-bold font-mono transition-all uppercase ${
                            selectedSize === size
                              ? 'bg-neutral-950 text-white dark:bg-amber-500 dark:text-black border-transparent'
                              : 'border-neutral-200 dark:border-zinc-800 hover:border-neutral-950 dark:hover:border-white text-neutral-800 dark:text-neutral-200'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Core specifications parameters */}
                <div className="bg-neutral-50 dark:bg-zinc-900/50 rounded-2xl p-4 border border-neutral-100 dark:border-zinc-850">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Atelier Specs Details</span>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="text-left">
                        <span className="text-[10px] text-neutral-400 block font-light">{key}</span>
                        <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Adding quantities row */}
                <div className="flex items-center space-x-4 pt-2">
                  <div className="flex items-center border border-neutral-200 dark:border-zinc-800 rounded-full px-2 py-1.5 bg-neutral-50 dark:bg-zinc-900">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-zinc-800 text-neutral-500"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold font-mono text-neutral-800 dark:text-neutral-200">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                      className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-zinc-800 text-neutral-500"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => onAddToCart(quantity, selectedSize)}
                    disabled={product.inventory === 0}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-neutral-950 hover:bg-neutral-800 text-white dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 rounded-full font-bold text-xs tracking-widest uppercase transition-all shadow-md active:scale-95 disabled:bg-neutral-100 disabled:text-neutral-450 dark:disabled:bg-zinc-900"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{product.inventory === 0 ? 'Out of Stock' : 'Secure with Order'}</span>
                  </button>

                  <button
                    onClick={onToggleWishlist}
                    className={`p-3 rounded-full border transition-all active:scale-95 ${
                      isWishlisted
                        ? 'border-red-500/30 text-red-500 bg-red-500/5'
                        : 'border-neutral-200 dark:border-zinc-800 text-neutral-500 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

              </div>

            </div>

            {/* Bottom Section: Customer Reviews list */}
            <div className="border-t border-neutral-150 dark:border-zinc-800 pt-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Reviews Display container */}
              <div className="md:col-span-7 space-y-6 text-left">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 flex items-center">
                  <MessageSquare className="h-4 w-4 mr-2 text-amber-500" />
                  Patron Reflections ({reviews.length})
                </h3>

                {reviews.length === 0 ? (
                  <p className="text-xs text-neutral-400 font-light italic">No commentary yet for this curating. Be the first to share your reflections.</p>
                ) : (
                  <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                    {reviews.map(rev => (
                      <div key={rev.id} className="border-b border-neutral-50 dark:border-zinc-900 pb-3">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-300">{rev.userName}</span>
                          <span className="text-[10px] text-neutral-400">{rev.date}</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-1.5">
                          <div className="flex text-amber-500">
                            {[...Array(5)].map((_, idx) => (
                              <Star key={idx} className={`h-3 w-3 ${idx < rev.rating ? 'fill-current' : 'opacity-20'}`} />
                            ))}
                          </div>
                          {rev.verified && (
                            <span className="text-[9px] bg-amber-500/10 text-amber-500 px-1.5 rounded uppercase font-bold font-mono tracking-widest">
                              VERIFIED PATRON
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-600 dark:text-zinc-400 font-light leading-relaxed">
                          "{rev.comment}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Review Form */}
              <div className="md:col-span-5 bg-neutral-50 dark:bg-zinc-900/40 rounded-2xl p-5 border border-neutral-100 dark:border-zinc-850">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-3">Add Reflections</h4>
                <form onSubmit={handleReviewSubmit} className="space-y-3 text-left">
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Richard Mille"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-800 dark:text-neutral-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Rating</label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRatingInput(star)}
                          className="p-1 focus:outline-none transition-colors"
                        >
                          <Star className={`h-4.5 w-4.5 ${star <= ratingInput ? 'fill-amber-500 text-amber-500' : 'text-neutral-300 dark:text-zinc-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Comments</label>
                    <textarea
                      rows={3}
                      placeholder="Share your experience of the craftsmanship..."
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-800 dark:text-neutral-200 resize-none"
                    />
                  </div>
                  
                  {reviewMessage && (
                    <div className="flex items-center space-x-1 text-[10px] text-amber-500 font-medium">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{reviewMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2 bg-neutral-900 dark:bg-neutral-850 hover:bg-neutral-850 text-white font-mono text-[10px] uppercase tracking-widest font-bold rounded-lg transition-colors"
                  >
                    Submit Verified Reflections
                  </button>
                </form>
              </div>

            </div>

            {/* Related/AI Recommendation curations row */}
            <div className="border-t border-neutral-150 dark:border-zinc-800 pt-8">
              <h3 className="text-left text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 mb-4 flex items-center">
                <Star className="h-4 w-4 mr-2 text-amber-500 fill-amber-500" />
                AURA Atelier Harmonizing Fits
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedProducts.slice(0, 4).map(p => (
                  <div
                    key={p.id}
                    onClick={() => { onSelectProduct(p); }}
                    className="cursor-pointer group flex flex-col items-start text-left border bg-neutral-50/50 dark:bg-zinc-900/50 border-neutral-100 dark:border-zinc-850 rounded-xl p-3 hover:border-amber-500/30 transition-all"
                  >
                    <div className="aspect-square bg-white dark:bg-neutral-950 rounded-lg overflow-hidden w-full mb-2">
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-450 dark:text-neutral-500 font-mono">{p.brand}</span>
                    <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 truncate w-full group-hover:text-amber-500 mt-1 transition-colors">{p.name}</span>
                    <span className="text-xs font-mono font-bold text-neutral-950 dark:text-amber-500 mt-0.5">${p.price}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
