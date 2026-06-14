import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';

interface Banner {
  id: number;
  title: string;
  subtitle: string;
  highlight: string;
  tag: string;
  code: string;
  bgUrl: string;
}

const BANNERS: Banner[] = [
  {
    id: 1,
    title: "THE HOROLOGY MASTERPIECE",
    subtitle: "Swiss automatic calibers refined inside Grade 5 aerospace titanium cases.",
    highlight: "Saves up to $500",
    tag: "CHRONOGRAPHS",
    code: "ATELIER500",
    bgUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "SONIC ACCLINATION",
    subtitle: "Organic Walnut acoustics. Open-air beryllium drivers creating pure spatial harmony.",
    highlight: "20% Exclusive",
    tag: "ACOUSTICS",
    code: "SONIC20",
    bgUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "ESSENCE IMPÈRIALE",
    subtitle: "Southeast Asian Agarwood aged in French oak barrels. Projection that lingers.",
    highlight: "Signature Amber Gift",
    tag: "ESSENCE",
    code: "OUDPERFUME",
    bgUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600&auto=format&fit=crop&q=80"
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll banners
  useEffect(() => {
    const scroll = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % BANNERS.length);
    }, 8000);
    return () => clearInterval(scroll);
  }, []);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? BANNERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % BANNERS.length);
  };

  const active = BANNERS[currentIndex];

  return (
    <div className="relative h-[480px] md:h-[620px] w-full bg-neutral-950 overflow-hidden">
      
      {/* Background Image Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0.3, scale: 1.05 }}
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 1000 }}
          style={{ backgroundImage: `url(${active.bgUrl})` }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter brightness-75 transition-all"
        />
      </AnimatePresence>

      {/* Dark overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/40 to-neutral-950/60" />

      {/* Content wrapper */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Main banner text */}
          <div className="md:col-span-8 flex flex-col items-start text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-[10px] font-bold text-amber-500 tracking-widest uppercase mb-4"
            >
              <Sparkles className="h-3 w-3 text-amber-400" />
              <span>{active.tag} // LUXURY RESERVE</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none mb-4 font-sans"
            >
              {active.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm md:text-base text-neutral-300 max-w-xl font-light mb-6 leading-relaxed"
            >
              {active.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <button 
                onClick={() => {
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-amber-500 dark:bg-amber-600 hover:bg-amber-600 dark:hover:bg-amber-700 text-neutral-950 font-bold text-xs tracking-widest uppercase rounded-full transition-all shadow-lg active:scale-95"
              >
                Acquire Collection
              </button>
              <div className="flex items-center space-x-2 bg-black/40 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400">Promo Code:</span>
                <span className="text-xs font-mono font-bold text-white select-all">{active.code}</span>
              </div>
            </motion.div>
          </div>

          {/* Flash Sales Premium Sidebar widget */}
          <div className="hidden md:block md:col-span-4 z-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="rounded-2xl border bg-black/50 border-white/10 p-6 backdrop-blur-md text-center max-w-xs ml-auto"
            >
              <div className="flex items-center justify-center space-x-2 text-amber-500 mb-3 text-xs font-bold font-mono tracking-widest uppercase">
                <Calendar className="h-4 w-4" />
                <span>MIDNIGHT RESERVE</span>
              </div>
              <p className="text-[11px] text-neutral-400 mb-4 leading-relaxed font-light">
                Secure your private pricing selection. Curated items expire when the orbital cycle concludes.
              </p>

              {/* Countdown Board */}
              <div className="flex justify-center space-x-3 mb-4">
                <div className="flex flex-col">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-lg h-12 w-12 flex items-center justify-center text-lg font-mono font-bold text-white">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 mt-1">HRSR</span>
                </div>
                <div className="text-xl text-neutral-500 flex items-center">:</div>
                <div className="flex flex-col">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-lg h-12 w-12 flex items-center justify-center text-lg font-mono font-bold text-white">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 mt-1">MINS</span>
                </div>
                <div className="text-xl text-neutral-500 flex items-center">:</div>
                <div className="flex flex-col">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-lg h-12 w-12 flex items-center justify-center text-lg font-mono font-bold text-amber-500">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 mt-1">SECS</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <div className="text-left text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Current Promotion:</div>
                <div className="text-left text-sm font-bold text-white mt-1">{active.highlight}</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Slide Navigation Paddles */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full border border-white/10 bg-black/20 hover:bg-black/50 text-neutral-400 hover:text-white transition-all focus:outline-none"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full border border-white/10 bg-black/20 hover:bg-black/50 text-neutral-400 hover:text-white transition-all focus:outline-none"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex space-x-1.5">
        {BANNERS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${
              currentIndex === idx ? 'w-6 bg-amber-500' : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>

    </div>
  );
}
