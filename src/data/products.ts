import { Product, Review } from '../types';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod_chrono_01',
    name: 'Aetheris Gold Chrono',
    tagline: 'Timeless precision, wrapped in 18K solid brushed gold.',
    description: 'An architectural statement for the wrist. Boasting an in-house caliber automatic movement, sapphire crystal front and back, and an hand-stitched Tuscan alligator leather strap. Every component is hand-finished in Switzerland with impeccable beveling and circular graining.',
    price: 3450,
    originalPrice: 4200,
    rating: 4.9,
    reviewsCount: 42,
    category: 'Chronographs',
    images: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Switzerland',
    inventory: 8,
    specs: {
      'Movement': 'In-House Caliber Cal-8820 Automatic',
      'Power Reserve': '72 Hours',
      'Case Diameter': '40mm',
      'Water Resistance': '50m (5 ATM)',
      'Glass': 'Double-Arched Sapphire Crystal',
      'Strap': 'Tuscan Full-Grain Alligator Leather'
    },
    isFeatured: true,
    isNew: true
  },
  {
    id: 'prod_chrono_02',
    name: 'Vanguard Titanium Noir',
    tagline: 'Monolithic titanium shell with micro-blasted matte finish.',
    description: 'An ultra-rugged luxury timepiece engineered from Grade 5 aerospace titanium. Designed to defy environments, with a lightweight, hypo-allergenic structure, skeletonized dial to view the escaping wheel, and highly luminous Swiss Super-LumiNova markers.',
    price: 2100,
    rating: 4.7,
    reviewsCount: 29,
    category: 'Chronographs',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Switzerland',
    inventory: 15,
    specs: {
      'Material': 'Grade 5 Aerospace Titanium',
      'Movement': 'Aura-Chrono Automatic mechanical',
      'Weight': 'Just 68 grams',
      'Lume': 'Super-LumiNova BGW9',
      'Bezel': 'Bidirectional Ceramic Insert'
    },
    isFeatured: false,
    isNew: true
  },
  {
    id: 'prod_acoustic_01',
    name: 'Sonos Luxe Brass H1',
    tagline: 'Open-back audiophile headphones with brass-acoustic plates.',
    description: 'Immerse in sonic purity. Features bespoke 50mm beryllium-coated dynamic drivers configured in a striking open-back brass grill. The comfort is absolute, featuring premium lambskin ear pads filled with cooling gel and an ergonomic aluminum alloy headband.',
    price: 980,
    originalPrice: 1200,
    rating: 4.8,
    reviewsCount: 88,
    category: 'Acoustics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'Sonos Fine Labs',
    inventory: 12,
    specs: {
      'Driver Unit': '50mm Beryllium-Coated Dynamic',
      'Frequency Response': '5Hz - 45,000Hz',
      'Impedance': '32 Ohms (Easy to Drive)',
      'Cabling': 'Silver-plated OCC copper detachable (2m)',
      'Earcups': 'Genuine Lambskin and Memory Foam'
    },
    isFeatured: true
  },
  {
    id: 'prod_acoustic_02',
    name: 'Elysium Wood Harmony',
    tagline: 'Handmade walnut-wood resonance shell for sweet acoustics.',
    description: 'Perfect natural acoustic dampening. Each pair features wood turned meticulously by hand from sustainable walnut logs. Delivering a warm, expressive voice, rich mid-range, and incredibly resolving highs that make vocal passages sparkle.',
    price: 750,
    rating: 4.6,
    reviewsCount: 16,
    category: 'Acoustics',
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'Sonos Fine Labs',
    inventory: 20,
    specs: {
      'Housing': 'American Walnut Resonance Chambers',
      'Drivers': '40mm Neo-Dynamic Transducers',
      'Distortion': '<0.1% THD at 1kHz',
      'Connector': 'Gold-plated 3.5mm with 1/4" adapter'
    },
    isFeatured: false
  },
  {
    id: 'prod_essence_01',
    name: 'Oud Imperial Scent',
    tagline: 'A hypnotic blend of rare resinous oud wood and fresh amber.',
    description: 'A fragrance that demands attention. Sourced from organic agarwood forests in Southeast Asia, aged in French oak barrels. Infused with top notes of warm saffron, cardiovascular rose petals, and a rich leather-tobacco base. Exceptional projection and a 12-hour longevity.',
    price: 320,
    rating: 4.9,
    reviewsCount: 124,
    category: 'Essence',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Scentry',
    inventory: 35,
    specs: {
      'Concentration': 'Extrait de Parfum (28%)',
      'Family': 'Oriental-Woody-Spicy',
      'Longevity': '12+ Hours on skin',
      'Top Notes': 'Saffron, Cinnamon, Bergamot',
      'Heart Notes': 'Damascan Rose, Patchouli',
      'Base Notes': 'Cambodian Oud, Sandalwood, Tobacco'
    },
    isFeatured: true
  },
  {
    id: 'prod_essence_02',
    name: 'Santal Mystique Extrait',
    tagline: 'An ephemeral forest fog captured in violet leaf and sandalwood.',
    description: 'Earthy, cream-soft, and completely gender-neutral. Combining organic Mysore sandalwood resin with fresh green violet notes, cedarwood depth, and cardamon spice overtones. Designed as a skin-hugging magnetic pheromone accessory.',
    price: 280,
    originalPrice: 340,
    rating: 4.5,
    reviewsCount: 67,
    category: 'Essence',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Scentry',
    inventory: 50,
    specs: {
      'Concentration': 'Eau de Parfum',
      'Family': 'Woody Musk',
      'Sillage': 'Intimate, skin-hugging',
      'Key Ingredients': 'Australian Sandalwood, Violet Leaf, Cardamom'
    },
    isFeatured: false
  },
  {
    id: 'prod_apparel_01',
    name: 'Atelier Cashmere Overcoat',
    tagline: 'Spun from pure Italian baby goatskin cashmere.',
    description: 'Designed as an armor of ultimate refinement. Features a relaxed unstructured drape, double-breasted button panel in genuine horn, and deep thermal hand-warmer side entries. Insulates up to freezing temps while feeling as light as a whisper.',
    price: 1850,
    rating: 4.9,
    reviewsCount: 31,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Atelier',
    inventory: 5,
    specs: {
      'Composition': '100% Certified Grade-A Italian Cashmere',
      'Lining': '100% Cupro Bemberg Breathable Silk',
      'Weight': '950g High-Density weave',
      'Hardware': 'Genuine buffalo horn buttons',
      'Origin': 'Tailored in Florence, Italy'
    },
    isFeatured: true
  },
  {
    id: 'prod_apparel_02',
    name: 'Structured Origami Tee',
    tagline: 'Heavyweight organic cotton, cut in precise geometry.',
    description: 'A contemporary silhouette focusing on shape-retention. Crafted from highly-dense 380GSM organic cotton jersey with side slits and a slightly cropped hem. Features drop shoulder sleeves mimicking structured origami folds.',
    price: 120,
    originalPrice: 155,
    rating: 4.4,
    reviewsCount: 145,
    category: 'Apparel',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'AURA Atelier',
    inventory: 60,
    specs: {
      'Fabric': '380GSM Egyptian Giza Organic Cotton',
      'Stitching': 'Flatlock durable seam styling',
      'Collar': 'Ribbed double-neck stay-flat band',
      'Care': 'Machine wash cold, dry flat to conserve geometry'
    },
    isFeatured: false,
    isNew: true
  },
  {
    id: 'prod_lumi_01',
    name: 'Solaris Halo Table Lamp',
    tagline: 'Induction light disc hovering in magnetic resonance.',
    description: 'A breathtaking fusion of physics and interior design. A warm LED solid acrylic ring hovers completely float-suspended over a hand-brushed walnut base. Dims infinitely by placing your hand near the electromagnetic fields.',
    price: 490,
    originalPrice: 580,
    rating: 4.8,
    reviewsCount: 54,
    category: 'Luminaires',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'Lux Solis Design',
    inventory: 14,
    specs: {
      'Light Source': 'Dimmable Warm-Glowing LED (3000K)',
      'Brightness': '600 Lumens Peak',
      'Levitation Gap': '18mm Magnetic Air Buffer',
      'Base Power': 'DC 12V 2A Adapter with braided cord',
      'Dimensions': '12" Height x 8" Ring Diameter'
    },
    isFeatured: true
  },
  {
    id: 'prod_lumi_02',
    name: 'Aura Aura Ambient Column',
    tagline: '6-foot reactive monolith with 16 million pastel spectrums.',
    description: 'An elegant upright floor bar made from single-extrusion satin silver aluminum. Features dynamic responsive ambient presets designed to synchronize with music, circadian daylight timings, or emit an eye-resting glow.',
    price: 680,
    rating: 4.7,
    reviewsCount: 33,
    category: 'Luminaires',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000&auto=format&fit=crop&q=80'
    ],
    brand: 'Lux Solis Design',
    inventory: 22,
    specs: {
      'Height': '72 inches',
      'Spectrum': 'RGB+CCT Full Spectrum customizable',
      'App Support': 'Wi-Fi AuraHome App integration & HomeKit support',
      'Sound Sync': 'Built-in high-sensitivity analog acoustic microphone'
    },
    isFeatured: false
  }
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'rev_01',
    productId: 'prod_chrono_01',
    userName: 'Maximilian V.',
    rating: 5,
    comment: 'The brushing on the gold case is simply mesmerizing under the sunlight. Accurate to +2s per day, which rivals my Rolex chronometer. This watch feels like high horology.',
    date: 'Jun 10, 2026',
    verified: true
  },
  {
    id: 'rev_02',
    productId: 'prod_chrono_01',
    userName: 'Elena Rostova',
    rating: 5,
    comment: 'Absolutely stunning. Gifted this to my husband and he is speechless. The alligator leather is thin, flexible, and smells incredible. Masterpiece.',
    date: 'May 28, 2026',
    verified: true
  },
  {
    id: 'rev_03',
    productId: 'prod_acoustic_01',
    userName: 'Marcus Aurelius Code',
    rating: 5,
    comment: 'As a music engineer, the space and soundstage in these open-backs are unmatched. Beryllium is fast with zero bass bloom. Dials in exact transient notes.',
    date: 'Jun 01, 2026',
    verified: true
  },
  {
    id: 'rev_04',
    productId: 'prod_essence_01',
    userName: 'Siddharth S.',
    rating: 5,
    comment: 'The performance is insane. I sprayed it on my winter coat and I can still smell it 3 days later. Smells like hot charcoal mixed with honeyed rose. Highly recommend!',
    date: 'Jun 12, 2026',
    verified: true
  },
  {
    id: 'rev_05',
    productId: 'prod_apparel_01',
    userName: 'Cecilia K.',
    rating: 5,
    comment: 'There is baby cashmere from department stores, and then there is this. Thick, plush, perfectly draped. Worth every single cent.',
    date: 'Jun 05, 2026',
    verified: true
  }
];
