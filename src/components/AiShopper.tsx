import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, AlertCircle, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

interface AiShopperProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
}

export default function AiShopper({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}: AiShopperProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init_msg_01',
      sender: 'assistant',
      text: "Welcome, distinguished client. I am the Aura Personal Concierge stylus. \n\nAre you looking to pair a Swiss solid-gold automatic timepiece with one of our Florence-tailored overcoats, or perhaps curious which of our walnut-turned open headphones offer the sweetest acoustic sillage?",
      time: 'Just now'
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || loading) return;

    setErrorMessage('');
    const userMsg: Message = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: inputMsg,
      time: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    const currentQuery = inputMsg;
    setInputMsg('');
    setLoading(true);

    try {
      // Send chat history & prompt to our full-stack secure API
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.concat(userMsg),
          currentMessage: currentQuery,
          products // Include catalog so assistant speaks with maximum precision
        })
      });

      const data = await response.json();
      if (data.success) {
        const assistantMsg: Message = {
          id: `msg_asst_${Date.now()}`,
          sender: 'assistant',
          text: data.text,
          time: 'Just now'
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || "Aura core concierge system offline.");
      }
    } catch (err: any) {
      console.error("Concierge query failed:", err);
      setErrorMessage("Transmit link sluggish. (Ensure process.env.GEMINI_API_KEY is configured in Secrets panel to fully power the Concierge!)");
    } finally {
      setLoading(false);
    }
  };

  // Luxury parser: scans messages for active SKU tags (e.g., prod_chrono_01) and highlights them as click targets
  const parseMessageProducts = (text: string) => {
    const lines = text.split("\n");
    const matchedProducts: Product[] = [];

    products.forEach(p => {
      if (text.includes(p.id) || text.includes(p.name)) {
        if (!matchedProducts.find(item => item.id === p.id)) {
          matchedProducts.push(p);
        }
      }
    });

    return { lines, matchedProducts };
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/45 dark:bg-black/70 backdrop-blur-xs flex justify-end">
        {/* Backdrop dismiss */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative bg-neutral-900 border-l border-zinc-800 w-full max-w-md shadow-2xl h-full flex flex-col z-10 text-white"
        >
          {/* Header */}
          <div className="p-4 md:p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/75 backdrop-blur-md">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
              <div>
                <span className="text-sm font-black tracking-widest text-white uppercase font-sans">
                  AURA Concierge
                </span>
                <span className="text-[10px] text-amber-500 block font-mono">Luxury Personal Shopper // Enabled</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-neutral-300 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive Chat Log area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5 bg-gradient-to-b from-neutral-900 to-zinc-950">
            {messages.map((m) => {
              const isAsst = m.sender === 'assistant';
              const { lines, matchedProducts } = parseMessageProducts(m.text);

              return (
                <div key={m.id} className={`flex gap-3 text-xs ${isAsst ? 'justify-start' : 'justify-end'}`}>
                  {isAsst && (
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center shrink-0 shadow-md">
                      <Bot className="h-4.5 w-4.5 text-neutral-900" />
                    </div>
                  )}

                  <div className="flex flex-col space-y-1 max-w-[80%] text-left">
                    <div className={`p-3.5 rounded-2xl leading-relaxed font-light ${
                      isAsst 
                        ? 'bg-zinc-850/70 border border-zinc-800 text-neutral-200' 
                        : 'bg-amber-500 text-neutral-950 font-medium'
                    }`}>
                      {lines.map((line, lIdx) => (
                        <p key={lIdx} className="mb-1 last:mb-0 whitespace-pre-wrap">{line}</p>
                      ))}
                    </div>

                    {/* Inject matched interactive cards */}
                    {isAsst && matchedProducts.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {matchedProducts.map(p => (
                          <button
                            key={p.id}
                            onClick={() => { onSelectProduct(p); onClose(); }}
                            className="bg-zinc-900 hover:bg-zinc-800 border border-amber-500/20 hover:border-amber-500/50 p-2 rounded-xl text-left flex items-center space-x-2 transition-all group scale-95"
                          >
                            <img src={p.images[0]} alt={p.name} className="h-7 w-7 object-cover rounded" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-semibold text-neutral-200 truncate group-hover:text-amber-500 leading-none">{p.name}</p>
                              <span className="text-[9px] text-amber-500 font-mono font-medium">${p.price}</span>
                            </div>
                            <ShoppingBag className="h-3 w-3 text-neutral-400 shrink-0 ml-1.5" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {!isAsst && (
                    <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                      <User className="h-4.5 w-4.5 text-neutral-200" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Micro loader */}
            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center shrink-0 shadow-md">
                  <Bot className="h-4.5 w-4.5 text-neutral-900" />
                </div>
                <div className="bg-zinc-850/60 border border-zinc-800 p-3 rounded-2xl flex items-center space-x-2">
                  <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* User message input tray */}
          <div className="p-4 bg-zinc-950 border-t border-zinc-800">
            {errorMessage && (
              <div className="flex items-center space-x-1.5 text-[9px] text-amber-550/90 font-light mb-2 bg-amber-500/5 px-2 py-1.5 rounded-lg border border-amber-500/10">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Converse with Concierge..."
                required
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 text-xs px-3.5 py-2.5 bg-neutral-900 border border-zinc-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-200"
              />
              <button
                type="submit"
                disabled={loading}
                className="p-2.5 bg-amber-500 hover:bg-amber-600 text-neutral-900 font-bold rounded-xl transition-all disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
