import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Shield, Award, Sparkles, Send, CheckCircle2, ChevronDown, Compass, Lock } from 'lucide-react';

interface TabProps {
  view: string;
}

export default function AboutContactFaq({ view }: TabProps) {
  
  // --- Contact form states ---
  const [conName, setConName] = useState('');
  const [conEmail, setConEmail] = useState('');
  const [conMsg, setConMsg] = useState('');
  const [conDone, setConDone] = useState(false);

  // --- Accordion states ---
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conName || !conEmail || !conMsg) return;
    setConDone(true);
    setTimeout(() => {
      setConDone(false);
      setConName('');
      setConEmail('');
      setConMsg('');
    }, 4000);
  };

  const FAQS = [
    { q: "How are the Swiss Gold Chronographs assembled?", a: "Each custom Chronograph timepiece is entirely hand-finished inside our Swiss Geneva workshop. The in-house automatic caliber movement features circular-grained plate arrays and is regulated up to 72-hours power backup." },
    { q: "What is your complimentary fast shipping policy?", a: "AURA Luxe offers complimentary expedited and fully insured shipping globally on all acquisitions valued over $1,500. Average transit time spans 48 to 72 hours under premium security lock." },
    { q: "Can I customize the Tuscan alligator leather straps?", a: "Yes, our Swiss workshops accommodate customizable requests. You can select hand-stitched styles, different leather shades, or alternative hypoallergenic Grade 5 titanium links by notifying our concierge line." },
    { q: "How can I evaluate the AI product recommendations?", a: "Our premium AI concierge utilizes server-side Gemini 3.5 Flash modeling to evaluate style, price boundaries, and category tags to build custom boards. Populate your GEMINI_API_KEY in the Secrets panel to fully unlock its cognitive reasoning!" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 text-left">
      
      {/* 1. ABOUT PAGE */}
      {view === 'about' && (
        <div className="space-y-12">
          <div className="text-center">
            <span className="text-[10px] tracking-widest font-bold text-amber-500 uppercase font-mono">EST. 2026 // GENEVA</span>
            <h1 className="text-3xl md:text-5xl font-black text-neutral-900 dark:text-white mt-2 tracking-tight">THE MAISON OF ARTISANS</h1>
            <p className="text-xs text-neutral-400 font-light mt-2 max-w-md mx-auto leading-relaxed">Refining luxury commodities through physics, craftsmanship, and generative intelligence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="bg-neutral-50 dark:bg-zinc-950 p-6 rounded-2xl border border-neutral-100 dark:border-zinc-900">
              <Award className="h-6 w-6 text-amber-500 mb-4" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">Swiss Caliber</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed mt-2">
                Every mechanical component is meticulously hand-beveled, matching watchmaking standards from Geneva guilds.
              </p>
            </div>
            <div className="bg-neutral-50 dark:bg-zinc-950 p-6 rounded-2xl border border-neutral-100 dark:border-zinc-900">
              <Shield className="h-6 w-6 text-amber-500 mb-4" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">Hypoallergenic</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed mt-2">
                We select Grade 5 aerospace titanium, sustainable organically turned Walnut wood, and certified Giza Egyptian cottons.
              </p>
            </div>
            <div className="bg-neutral-50 dark:bg-zinc-950 p-6 rounded-2xl border border-neutral-100 dark:border-zinc-900">
              <Sparkles className="h-6 w-6 text-amber-500 mb-4" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">Gen-AI Style</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed mt-2">
                Our AI style concierges recommend fits modeled specifically for your budget, aesthetics, and seasonal profiles.
              </p>
            </div>
          </div>

          {/* Timeline block */}
          <section className="space-y-6 pt-6">
            <h2 className="text-lg font-black text-neutral-900 dark:text-white uppercase tracking-wider border-b pb-2">Behind the Curations</h2>
            <div className="space-y-6 relative border-l border-neutral-100 dark:border-zinc-900 pl-4 ml-2">
              <div className="relative">
                <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-100">Beryllium Acoustics Engineering</h4>
                <p className="text-xs text-neutral-500 dark:text-zinc-400 font-light mt-1 max-w-2xl leading-relaxed">
                  Beryllium driver domes require highly specialized furnaces to refine. Coupled with sustainable walnut resonance chambers, our audio collections create zero-distortion sound stages.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-100">Agarwood Sillage Aging</h4>
                <p className="text-xs text-neutral-500 dark:text-zinc-400 font-light mt-1 max-w-2xl leading-relaxed">
                  Sourced agarwood resin (oud) requires deliberate fermentation inside white-oak casks for years. It delivers a rich woody amber drydown that remains present on coats over several days.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. CONTACT PAGE */}
      {view === 'contact' && (
        <div className="space-y-10 max-w-xl mx-auto">
          <div className="text-center">
            <span className="text-[10px] tracking-widest font-bold text-amber-500 uppercase font-mono">GLOBAL ATELIER</span>
            <h1 className="text-2xl md:text-4xl font-black text-neutral-900 dark:text-white mt-1 tracking-tight">REACH OUR CONCIERGE</h1>
            <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">Whether custom sizing questions or boutique appointments, our personal stylers respond within 1 hour.</p>
          </div>

          <AnimatePresence mode="wait">
            {conDone ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-3"
              >
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
                <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-widest font-mono">CONSIGNMENT REGISTERED</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light max-w-xs mx-auto leading-relaxed">
                  Thank you. Your message has bypassed the general queue and is directed to our custom stylist managers.
                </p>
              </motion.div>
            ) : (
              <motion.form onSubmit={handleContactSubmit} className="space-y-4 bg-white dark:bg-zinc-950 border border-neutral-150 dark:border-zinc-900 rounded-3xl p-6 md:p-8 shadow-md">
                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jean-Claude Biver"
                    value={conName}
                    onChange={(e) => setConName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Your Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. biver@aura.ch"
                    value={conEmail}
                    onChange={(e) => setConEmail(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase tracking-wider font-light mb-1">Refined Inquiry Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe custom dial modifications, acoustic fittings, or shipping requirements..."
                    value={conMsg}
                    onChange={(e) => setConMsg(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border bg-white dark:bg-neutral-950 border-neutral-200 dark:border-zinc-800 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-neutral-950 hover:bg-neutral-850 dark:bg-amber-500 dark:text-black dark:hover:bg-amber-600 text-white font-mono text-[10px] uppercase font-bold tracking-widest rounded-xl transition-all shadow-md active:scale-95"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Transmit Inquiry</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 3. FAQ PAGE */}
      {view === 'faq' && (
        <div className="space-y-8">
          <div className="text-center">
            <span className="text-[10px] tracking-widest font-bold text-amber-500 uppercase font-mono font-medium">FAQ & AUDITS</span>
            <h1 className="text-2xl md:text-4xl font-black text-neutral-900 dark:text-white mt-1 tracking-tight">COMMONLY ASKED QUESTIONS</h1>
            <p className="text-xs text-neutral-400 font-light mt-1">Direct answers regarding artisan sourcing and shipping assurances.</p>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto pt-6">
            {FAQS.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-neutral-150 dark:border-zinc-900 rounded-2xl overflow-hidden bg-white dark:bg-zinc-950">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 focus:outline-none"
                  >
                    <span>{f.q}</span>
                    <ChevronDown className={`h-4.5 w-4.5 text-neutral-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-500' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-xs text-neutral-500 dark:text-zinc-400 font-light leading-relaxed">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. TERMS & CONDITIONS / PRIVACY POLICY */}
      {view === 'terms' && (
        <div className="space-y-8 max-w-3xl mx-auto text-xs text-neutral-550 dark:text-zinc-400 leading-relaxed font-light">
          <div className="text-center border-b border-neutral-100 dark:border-zinc-900 pb-4 mb-4">
            <Lock className="h-6 w-6 text-amber-500 mx-auto" />
            <h1 className="text-xl md:text-2xl font-black text-neutral-900 dark:text-white mt-2 uppercase tracking-wider">Masion Rules & Privacy Sieve</h1>
            <p className="text-[10px] text-neutral-450 mt-1 uppercase font-mono">Last updated: June 14, 2026</p>
          </div>

          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">1. Certified Merchant Integrity</h3>
            <p>
              AURA Luxe (Aura Commerce, S.A.) is fully registered as a merchant under international Swiss horology councils. By utilizing the boutique, you certify you represent accurate, authorized billing identities. Handcrafted objects undergo full documentation audits before dispatch.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">2. Customer Sieve (Data Privacy)</h3>
            <p>
              We protect patron transaction details with high-grade banking 256-bit secure sockets. Cart inputs, address records, and payment profiles are stored dynamically under either standard localStorage or Supabase PostgreSQL parameters completely locked to raw web scraping crawler utilities.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">3. Artificial Recommendation Intelligence</h3>
            <p>
              Style suggestions are dynamically processed via Google Cloud's server-side Gemini 3.5 Flash modeling. We do not transmit confidential banking numbers, personal CVVs, or unverified emails during AI operations. Prompt context is restricted fully to item catalogs and design tags to verify style outcomes.
            </p>
          </section>
        </div>
      )}

    </div>
  );
}
