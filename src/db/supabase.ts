/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';
import { SAMPLE_PRODUCTS, SAMPLE_REVIEWS } from '../data/products';
import { Product, Review, Order, UserProfile } from '../types';

// Read values from environment. If they do not exist yet, the client falls back to LocalStorage
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// Initialize Storage if empty
if (!localStorage.getItem('aura_products')) {
  localStorage.setItem('aura_products', JSON.stringify(SAMPLE_PRODUCTS));
}
if (!localStorage.getItem('aura_reviews')) {
  localStorage.setItem('aura_reviews', JSON.stringify(SAMPLE_REVIEWS));
}
if (!localStorage.getItem('aura_orders')) {
  localStorage.setItem('aura_orders', JSON.stringify([]));
}
if (!localStorage.getItem('aura_profile')) {
  const defaultProfile: UserProfile = {
    id: 'user_lux_01',
    email: 'mutahartaj623@gmail.com', // Active user email from metadata
    fullName: 'Luxe Patron',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    address: '100 Golden Spiral Blvd, Penthouse A',
    phone: '+1 (555) 777-8888',
    wishlist: ['prod_chrono_01', 'prod_acoustic_01']
  };
  localStorage.setItem('aura_profile', JSON.stringify(defaultProfile));
}

// Database wrapper that uses Supabase if connected, or LocalStorage fallback
export const DB = {
  isUsingSupabase: () => !!supabase,

  // --- PRODUCTS ---
  async getProducts(): Promise<Product[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) return data as Product[];
      } catch (err) {
        console.warn('Supabase fetch products failed, falling back to storage:', err);
      }
    }
    return JSON.parse(localStorage.getItem('aura_products') || '[]');
  },

  async updateProduct(product: Product): Promise<void> {
    const products = await this.getProducts();
    const idx = products.findIndex(p => p.id === product.id);
    if (idx !== -1) {
      products[idx] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem('aura_products', JSON.stringify(products));

    if (supabase) {
      try {
        await supabase.from('products').upsert(product);
      } catch (err) {
        console.error('Supabase product upsert error:', err);
      }
    }
  },

  async deleteProduct(id: string): Promise<void> {
    const products = await this.getProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem('aura_products', JSON.stringify(filtered));

    if (supabase) {
      try {
        await supabase.from('products').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase product delete error:', err);
      }
    }
  },

  // --- REVIEWS ---
  async getReviews(productId?: string): Promise<Review[]> {
    let reviews: Review[] = [];
    if (supabase) {
      try {
        let query = supabase.from('reviews').select('*');
        if (productId) query = query.eq('productId', productId);
        const { data, error } = await query;
        if (!error && data) return data as Review[];
      } catch (err) {
        console.warn('Supabase fetch reviews failed, falling back to storage:', err);
      }
    }
    reviews = JSON.parse(localStorage.getItem('aura_reviews') || '[]');
    if (productId) {
      return reviews.filter(r => r.productId === productId);
    }
    return reviews;
  },

  async addReview(review: Review): Promise<void> {
    const reviews = JSON.parse(localStorage.getItem('aura_reviews') || '[]');
    reviews.push(review);
    localStorage.setItem('aura_reviews', JSON.stringify(reviews));

    // Update associated product statistics
    const products = await this.getProducts();
    const p = products.find(prod => prod.id === review.productId);
    if (p) {
      const pReviews = reviews.filter((r: Review) => r.productId === p.id);
      const avg = pReviews.reduce((sum: number, r: Review) => sum + r.rating, 0) / pReviews.length;
      p.rating = parseFloat(avg.toFixed(1));
      p.reviewsCount = pReviews.length;
      await this.updateProduct(p);
    }

    if (supabase) {
      try {
        await supabase.from('reviews').insert(review);
      } catch (err) {
        console.error('Supabase add review error:', err);
      }
    }
  },

  // --- PROFILE ---
  async getProfile(): Promise<UserProfile> {
    if (supabase) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();
          if (!error && data) return data as UserProfile;
        }
      } catch (err) {
        console.warn('Supabase get profile failed:', err);
      }
    }
    return JSON.parse(localStorage.getItem('aura_profile') || '{}');
  },

  async saveProfile(profile: UserProfile): Promise<void> {
    localStorage.setItem('aura_profile', JSON.stringify(profile));
    if (supabase) {
      try {
        await supabase.from('profiles').upsert(profile);
      } catch (err) {
        console.error('Supabase profile save error:', err);
      }
    }
  },

  // --- ORDERS ---
  async getOrders(): Promise<Order[]> {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('orders').select('*');
        if (!error && data) return data as Order[];
      } catch (err) {
        console.warn('Supabase get orders failed:', err);
      }
    }
    return JSON.parse(localStorage.getItem('aura_orders') || '[]');
  },

  async placeOrder(order: Order): Promise<void> {
    const orders = await this.getOrders();
    orders.unshift(order); // Newest first
    localStorage.setItem('aura_orders', JSON.stringify(orders));

    // Deduct inventory
    const products = await this.getProducts();
    for (const item of order.items) {
      const p = products.find(prod => prod.id === item.productId);
      if (p) {
        p.inventory = Math.max(0, p.inventory - item.quantity);
        await this.updateProduct(p);
      }
    }

    if (supabase) {
      try {
        await supabase.from('orders').insert(order);
      } catch (err) {
        console.error('Supabase place order error:', err);
      }
    }
  },

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    const orders = await this.getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx !== -1) {
      orders[idx].status = status;
      localStorage.setItem('aura_orders', JSON.stringify(orders));
    }

    if (supabase) {
      try {
        await supabase.from('orders').update({ status }).eq('id', orderId);
      } catch (err) {
        console.error('Supabase update order status error:', err);
      }
    }
  }
};
