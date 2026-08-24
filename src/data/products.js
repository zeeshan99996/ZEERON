export const PRODUCTS = [
  // --- SUNGLASSES ---
  {
    id: 'sg-01',
    slug: 'matrix-octagonal-metal-sunglasses',
    name: 'Matrix Octagonal Metal Sunglasses',
    category: 'sunglasses',
    categoryName: 'Sunglasses',
    price: 1999,
    originalPrice: 3299,
    discountPercent: 39,
    badge: '39% OFF',
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    isFeaturedSpotlight: true,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-black', name: 'Color', value: 'Matte Obsidian Black' },
      { id: 'v-silver', name: 'Color', value: 'Chrome Silver / Smoke' },
      { id: 'v-gold', name: 'Color', value: '24K Vintage Gold / Green' }
    ],
    shortDescription: 'Precision-cut octagonal stainless metal frame with UV400 polarized HD lenses. Featherlight all-day comfort.',
    fullDescription: 'The Matrix Octagonal Sunglasses merge futuristic industrial geometry with timeless street aesthetics. Hand-finished metal alloy temples with soft silicone nose pads provide supreme slip-resistant comfort. Polarized lenses eliminate 99.9% of glare while enhancing contrast and visual clarity.',
    features: [
      '100% UV400 Polarized Protection',
      'Ultra-durable Stainless Steel Frame with Spring Hinges',
      'Scratch-resistant TAC Triacetate Lenses',
      'Includes ZERONE Embossed Hard Case & Microfiber Polishing Cloth',
      'Cash on Delivery & Free 7-Day Exchange'
    ],
    specifications: {
      'Frame Material': 'High-tensile Stainless Steel Alloy',
      'Lens Width': '52 mm',
      'Bridge Width': '19 mm',
      'Temple Length': '145 mm',
      'UV Protection': 'UV400 Category 3'
    },
    reviews: [
      { author: 'Hamza K.', rating: 5, date: '2 days ago', comment: 'Quality is unmatched for this price. Polarized lenses are crystal clear and the black finish looks sleek!', verified: true },
      { author: 'Zubair A.', rating: 5, date: '1 week ago', comment: 'Arrived in Karachi in just 2 days. COD process was super easy. Highly recommended.', verified: true },
      { author: 'Bilal M.', rating: 4, date: '2 weeks ago', comment: 'Looks identical to premium designer shades. The hard case included is very solid.', verified: true }
    ]
  },
  {
    id: 'sg-02',
    slug: 'cyberpunk-shield-wrap-sunglasses',
    name: 'Cyberpunk Shield Wrap Sunglasses',
    category: 'sunglasses',
    categoryName: 'Sunglasses',
    price: 2499,
    originalPrice: 3999,
    discountPercent: 38,
    badge: 'TRENDING',
    rating: 4.8,
    reviewCount: 96,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-stealth', name: 'Color', value: 'Stealth Blackout' },
      { id: 'v-mirror', name: 'Color', value: 'Silver Mirror Gradient' }
    ],
    shortDescription: 'Monolithic single-lens shield with aerodynamic contour wrap and anti-glare finish.',
    fullDescription: 'Make an undeniable statement. The Cyberpunk Shield features a seamless monolithic polycarbonate lens that curves naturally around your peripheral vision for panoramic protection.',
    features: [
      'Panoramic Frameless Shield Design',
      'Anti-fog & Hydrophobic Lens Coating',
      'Ergonomic Comfort Curve Grip',
      'Free Delivery across all cities'
    ],
    specifications: {
      'Frame Type': 'Rimless Monolithic Shield',
      'Lens Material': 'Shatterproof Polycarbonate',
      'UV Rating': 'UV400',
      'Weight': '28 grams'
    },
    reviews: [
      { author: 'Saad R.', rating: 5, date: '3 days ago', comment: 'Super futuristic look! Gets so many compliments when I wear it driving.', verified: true }
    ]
  },
  {
    id: 'sg-03',
    slug: 'horizon-wayfarer-matte-shades',
    name: 'Horizon Wayfarer Matte Shades',
    category: 'sunglasses',
    categoryName: 'Sunglasses',
    price: 1799,
    originalPrice: 2899,
    discountPercent: 38,
    badge: '38% OFF',
    rating: 4.9,
    reviewCount: 215,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-matte-blk', name: 'Color', value: 'Matte Jet Black' },
      { id: 'v-tortoise', name: 'Color', value: 'Dark Tortoise Shell' }
    ],
    shortDescription: 'Timeless square wayfarer silhouette redesigned with velvety rubberized matte touch.',
    fullDescription: 'The everyday essential. Crafted with high-grade acetate and a soft-touch matte finish that prevents slippage even on warm humid days.',
    features: [
      'Classic Square Profile suitable for all face shapes',
      'Polarized TAC Dark Green/Grey lenses',
      'Reinforced Metal Core Wire Temples',
      'COD Available with Inspection on Delivery'
    ],
    specifications: {
      'Frame Material': 'Premium Cellulose Acetate with Matte Coating',
      'Lens Width': '54 mm',
      'Bridge': '18 mm',
      'Temple': '140 mm'
    },
    reviews: [
      { author: 'Farhan T.', rating: 5, date: '1 week ago', comment: 'Perfect daily wear. Sturdy build and great polarized lenses.', verified: true }
    ]
  },
  {
    id: 'sg-04',
    slug: 'urban-aviator-polarized-sunglasses',
    name: 'Urban Aviator Polarized Gold/Black',
    category: 'sunglasses',
    categoryName: 'Sunglasses',
    price: 2199,
    originalPrice: 3499,
    discountPercent: 37,
    badge: 'BEST VALUE',
    rating: 4.7,
    reviewCount: 78,
    inStock: true,
    isNewArrival: false,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-gold-blk', name: 'Color', value: 'Polished Gold / Black Lens' },
      { id: 'v-gunmetal', name: 'Color', value: 'Gunmetal / Gradient Blue' }
    ],
    shortDescription: 'Reinforced dual-bridge aviator frames with polarized optical glass lenses.',
    fullDescription: 'A modern remix of the classic military aviator. Slender steel arms with laser-etched ZERONE micro-detailing.',
    features: [
      'Double Brow Bar Architectural Structure',
      'Anti-reflective Inner Coating',
      'Adjustable Medical Silicone Nose Pads'
    ],
    specifications: {
      'Frame': 'Nickel-free Stainless Alloy',
      'Lens': 'TAC Polarized Glass',
      'UV': '100% UVA/UVB Filter'
    },
    reviews: [
      { author: 'Daniyal N.', rating: 5, date: '5 days ago', comment: 'Quality is 10/10. Looks very expensive.', verified: true }
    ]
  },

  // --- RINGS ---
  {
    id: 'rg-01',
    slug: 'signet-onyx-statement-ring',
    name: 'Signet Black Onyx Statement Ring',
    category: 'rings',
    categoryName: 'Rings',
    price: 1499,
    originalPrice: 2499,
    discountPercent: 40,
    badge: '40% OFF',
    rating: 4.9,
    reviewCount: 188,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-sz-8', name: 'Size', value: 'US 8 (18.2 mm)' },
      { id: 'v-sz-9', name: 'Size', value: 'US 9 (19.0 mm)' },
      { id: 'v-sz-10', name: 'Size', value: 'US 10 (19.8 mm)' },
      { id: 'v-sz-11', name: 'Size', value: 'US 11 (20.6 mm)' }
    ],
    shortDescription: 'Solid 316L stainless steel signet crowned with polished natural black obsidian inlay.',
    fullDescription: 'Substantial, masculine, and refined. The Signet Black Onyx Ring is carved from solid surgical-grade 316L stainless steel that will never rust, fade, or turn your skin green. Waterproof and sweatproof.',
    features: [
      'Solid 316L Surgical Grade Stainless Steel',
      '100% Tarnish-Free & Waterproof',
      'Deep Gloss Black Onyx Resin Stone Inlay',
      'Comfort-fit curved inner band'
    ],
    specifications: {
      'Metal': '316L Stainless Steel',
      'Face Dimensions': '16mm x 14mm',
      'Finish': 'Brushed & Mirror Polish',
      'Hypoallergenic': 'Yes (Lead & Nickel Free)'
    },
    reviews: [
      { author: 'Usman S.', rating: 5, date: '4 days ago', comment: 'Wear this daily to gym and shower, zero rust or discoloration. Excellent ring!', verified: true },
      { author: 'Shahzaib H.', rating: 5, date: '2 weeks ago', comment: 'Fits true to size. Looks commanding and stylish on the index finger.', verified: true }
    ]
  },
  {
    id: 'rg-02',
    slug: 'norse-runes-titanium-band',
    name: 'Norse Runes Carved Titanium Band',
    category: 'rings',
    categoryName: 'Rings',
    price: 1399,
    originalPrice: 2299,
    discountPercent: 39,
    badge: 'POPULAR',
    rating: 4.8,
    reviewCount: 92,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-sz-8', name: 'Size', value: 'US 8 (18.2 mm)' },
      { id: 'v-sz-9', name: 'Size', value: 'US 9 (19.0 mm)' },
      { id: 'v-sz-10', name: 'Size', value: 'US 10 (19.8 mm)' },
      { id: 'v-sz-11', name: 'Size', value: 'US 11 (20.6 mm)' }
    ],
    shortDescription: 'Laser-engraved Nordic elder Futhark runes along a beveled titanium steel band.',
    fullDescription: 'Ancient symbolism meets modern metallurgy. Featuring deep laser-etched Nordic runes inlaid with matte black antiqued oxidization.',
    features: [
      'Precision Laser Carved Runes',
      'Beveled Comfort-Edge Inner Surface',
      'Extremely Scratch Resistant'
    ],
    specifications: {
      'Band Width': '8 mm',
      'Material': 'Titanium Steel Alloy',
      'Color': 'Silver & Antique Black'
    },
    reviews: [
      { author: 'Ali Raza', rating: 5, date: '1 week ago', comment: 'Intricate details. Feels heavy and premium.', verified: true }
    ]
  },
  {
    id: 'rg-03',
    slug: 'viper-snake-sterling-wrap-ring',
    name: 'Viper Snake Adjustable Wrap Ring',
    category: 'rings',
    categoryName: 'Rings',
    price: 1299,
    originalPrice: 1999,
    discountPercent: 35,
    badge: '35% OFF',
    rating: 4.8,
    reviewCount: 64,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Finish', value: 'Antique Silver' },
      { id: 'v-black', name: 'Finish', value: 'Gunmetal Black' }
    ],
    shortDescription: 'Detailed coiled viper serpent ring with green zircon eye gemstones. Fully adjustable sizing.',
    fullDescription: 'Sculpted with realistic scale textures and glowing emerald green zircon crystal eyes. The open-wrap profile allows for gentle resizing to fit any finger perfectly.',
    features: [
      'One-Size Fits All (Adjustable Band)',
      'Emerald Green Crystal Inlaid Eyes',
      'Detailed Textured Snake Scale Relief'
    ],
    specifications: {
      'Sizing': 'Adjustable (US 7 to 11)',
      'Material': 'Sterling Silver Plated Alloy',
      'Accents': 'Faceted Zircon Crystals'
    },
    reviews: [
      { author: 'Talha J.', rating: 5, date: '3 weeks ago', comment: 'The fact that it is adjustable is awesome. Fits my ring and pointer finger easily.', verified: true }
    ]
  },
  {
    id: 'rg-04',
    slug: 'minimalist-matte-tungsten-ring',
    name: 'Minimalist Matte Obsidian Tungsten Ring',
    category: 'rings',
    categoryName: 'Rings',
    price: 1599,
    originalPrice: 2499,
    discountPercent: 36,
    badge: 'TOP RATED',
    rating: 5.0,
    reviewCount: 110,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-sz-8', name: 'Size', value: 'US 8 (18.2 mm)' },
      { id: 'v-sz-9', name: 'Size', value: 'US 9 (19.0 mm)' },
      { id: 'v-sz-10', name: 'Size', value: 'US 10 (19.8 mm)' },
      { id: 'v-sz-11', name: 'Size', value: 'US 11 (20.6 mm)' }
    ],
    shortDescription: 'Brushed matte black center groove with polished chamfered bevel borders.',
    fullDescription: 'Architectural minimalism. Combines a non-reflective brushed central band with mirror-polished angled edges.',
    features: [
      'Ultra Scratch-Proof Tungsten Carbide Infusion',
      'Dual Texture: Brushed Core + Gloss Bevels',
      'Heavyweight Premium Feel'
    ],
    specifications: {
      'Band Width': '8 mm',
      'Thickness': '2.3 mm',
      'Comfort Fit': 'Ergonomic Round Inner'
    },
    reviews: [
      { author: 'Ahmed F.', rating: 5, date: '1 month ago', comment: 'Has a very nice heavy weight to it. 100% durable.', verified: true }
    ]
  },

  // --- BRACELETS ---
  {
    id: 'br-01',
    slug: 'cuban-link-heavy-chain-bracelet',
    name: 'Heavy 8mm Cuban Link Steel Bracelet',
    category: 'bracelets',
    categoryName: 'Bracelets',
    price: 1899,
    originalPrice: 2999,
    discountPercent: 37,
    badge: '37% OFF',
    rating: 4.9,
    reviewCount: 165,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Color', value: 'Silver 316L Steel' },
      { id: 'v-black', name: 'Color', value: 'IP Matte Black' },
      { id: 'v-gold', name: 'Color', value: '18K Gold Plated' }
    ],
    shortDescription: 'Iconic 8mm diamond-cut curb chain bracelet with custom double-safety box clasp.',
    fullDescription: 'The cornerstone of streetwear wristwear. Precision diamond-cut flat curb links reflect light from every angle. Engineered with a secure dual-latch box clasp embossed with ZERONE insignia.',
    features: [
      'Heavy-Gauge 8mm Diamond-Cut Curb Links',
      'Reinforced Dual-Safety Push Clasp',
      '100% Rust & Sweat Resistant',
      'Zero Discoloration in Water'
    ],
    specifications: {
      'Width': '8 mm',
      'Length': '20.5 cm (Fits wrists 16cm - 20cm)',
      'Weight': '36 grams',
      'Material': '316L Solid Stainless Steel'
    },
    reviews: [
      { author: 'Omer Q.', rating: 5, date: '3 days ago', comment: 'The clasp is super secure and the weight feels authentic. Best bracelet I own.', verified: true },
      { author: 'Kashif W.', rating: 5, date: '1 week ago', comment: 'Fast COD delivery to Lahore. Arrived in a lovely black gift box.', verified: true }
    ]
  },
  {
    id: 'br-02',
    slug: 'braided-leather-steel-clasp-bracelet',
    name: 'Braided Genuine Leather & Steel Clasp Bracelet',
    category: 'bracelets',
    categoryName: 'Bracelets',
    price: 1699,
    originalPrice: 2599,
    discountPercent: 35,
    badge: 'BESTSELLER',
    rating: 4.8,
    reviewCount: 88,
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-black', name: 'Leather', value: 'Midnight Black' },
      { id: 'v-brown', name: 'Leather', value: 'Rustic Vintage Brown' }
    ],
    shortDescription: 'Multi-strand hand-braided genuine leather with magnetic slide-lock stainless buckle.',
    fullDescription: 'Combines multi-textured braided full-grain leather strands with a sleek magnetic stainless steel slide-lock mechanism. Perfect for stacking alongside a watch.',
    features: [
      'Hand-Woven Genuine Cowhide Leather',
      'Strong Neodymium Magnetic Slide Clasp',
      'Comfortable all-day wrist wear'
    ],
    specifications: {
      'Length': '21 cm',
      'Clasp': 'Magnetic Slide-Lock Steel',
      'Leather Grade': 'Full-grain'
    },
    reviews: [
      { author: 'Adeel P.', rating: 5, date: '2 weeks ago', comment: 'Looks great next to my black watch. Magnetic clasp is super convenient.', verified: true }
    ]
  },
  {
    id: 'br-03',
    slug: 'lava-stone-hematite-bead-bracelet',
    name: 'Lava Stone & Grounding Hematite Bracelet',
    category: 'bracelets',
    categoryName: 'Bracelets',
    price: 1199,
    originalPrice: 1899,
    discountPercent: 37,
    badge: '37% OFF',
    rating: 4.7,
    reviewCount: 52,
    inStock: true,
    isNewArrival: false,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-8mm', name: 'Bead Size', value: '8mm Natural Stones' }
    ],
    shortDescription: 'Porous black volcanic lava rock beads accented with metallic grey hematite spacer discs.',
    fullDescription: 'Natural organic stones threaded on a high-durability Japanese stretch cord. Can also absorb essential oils and cologne for a subtle scent all day.',
    features: [
      '100% Natural Volcanic Lava & Hematite Stones',
      'Reinforced Multi-Core Elastic Band',
      'Aromatherapy Diffuser Compatible'
    ],
    specifications: {
      'Bead Diameter': '8 mm',
      'Band': 'Elastic Stretch (17-21cm)'
    },
    reviews: [
      { author: 'Junaid K.', rating: 5, date: '1 month ago', comment: 'Subtle and looks very cool. Great stretch.', verified: true }
    ]
  },
  {
    id: 'br-04',
    slug: 'minimalist-titan-bangle-cuff',
    name: 'Minimalist Titan Open Bangle Cuff',
    category: 'bracelets',
    categoryName: 'Bracelets',
    price: 1599,
    originalPrice: 2499,
    discountPercent: 36,
    badge: 'NEW',
    rating: 4.9,
    reviewCount: 41,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Color', value: 'Polished Silver' },
      { id: 'v-black', name: 'Color', value: 'Matte Gunmetal' },
      { id: 'v-gold', name: 'Color', value: 'Satin Gold' }
    ],
    shortDescription: 'Sleek architectural open cuff with subtle geometric end caps.',
    fullDescription: 'Forged from high-tensile spring steel, this minimalist cuff can be slightly squeezed or widened for a custom tailored fit.',
    features: [
      'Seamless Open Cuff Geometry',
      'Custom Flexible Sizing',
      'Smooth Rounded Ends for Zero Snag'
    ],
    specifications: {
      'Width': '6 mm',
      'Diameter': '62 mm (Adjustable)',
      'Metal': '316L Stainless Steel'
    },
    reviews: [
      { author: 'Raza B.', rating: 5, date: '1 week ago', comment: 'Very clean minimalist aesthetic. Goes with casual and formal suits.', verified: true }
    ]
  },

  // --- CHAINS ---
  {
    id: 'ch-01',
    slug: '6mm-diamond-cut-cuban-chain',
    name: '6mm Diamond-Cut Cuban Link Chain',
    category: 'chains',
    categoryName: 'Chains',
    price: 2199,
    originalPrice: 3599,
    discountPercent: 39,
    badge: '39% OFF',
    rating: 5.0,
    reviewCount: 230,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-50cm', name: 'Length', value: '50 cm (20 inch - Chest line)' },
      { id: 'v-55cm', name: 'Length', value: '55 cm (22 inch - Mid chest)' },
      { id: 'v-60cm', name: 'Length', value: '60 cm (24 inch - Low chest)' }
    ],
    shortDescription: 'Heavy-duty 6mm diamond-cut bevel Cuban links with high-polish gloss and heavy lobster clasp.',
    fullDescription: 'The ultimate standalone chain. Precision beveled flat facets catch light with every movement. Waterproof, sweatproof, and corrosion-free.',
    features: [
      'Precision Diamond-Cut Flat Facets',
      'Heavy Duty Reinforced Lobster Clasp',
      'Will Not Turn Skin Green or Fade',
      'Safe in Shower, Pool, and Gym'
    ],
    specifications: {
      'Link Width': '6 mm',
      'Metal': '316L Marine Grade Stainless Steel',
      'Clasp': 'Custom Lobster Claw',
      'Plating': 'Advanced PVD Electroplating'
    },
    reviews: [
      { author: 'Hassan N.', rating: 5, date: '3 days ago', comment: 'Quality is breathtaking. Shine is crazy good. Best chain in Pakistan for this price.', verified: true },
      { author: 'Zain A.', rating: 5, date: '2 weeks ago', comment: 'Got the 55cm length and it sits perfectly. Highly recommended!', verified: true }
    ]
  },
  {
    id: 'ch-04',
    slug: 'minimalist-snake-chain-necklace',
    name: 'Round Herringbone Snake Chain',
    category: 'chains',
    categoryName: 'Chains',
    price: 1499,
    originalPrice: 2299,
    discountPercent: 35,
    badge: 'TRENDING',
    rating: 4.8,
    reviewCount: 63,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Finish', value: 'Liquid Silver' },
      { id: 'v-gold', name: 'Finish', value: 'Champagne Gold' }
    ],
    shortDescription: 'Flexible liquid snake chain that contours smoothly across the collarbone.',
    fullDescription: 'Woven with ultra-dense micro-plates that flow like liquid mercury on the skin. Does not catch on hair or fabric.',
    features: [
      'Liquid Metal Fluid Drape',
      'Snag-Free Seamless Joints',
      'Tarnish & Sweat Resistant'
    ],
    specifications: {
      'Thickness': '3.2 mm',
      'Length': '50 cm + 5 cm extension',
      'Material': '316L Stainless Steel'
    },
    reviews: [
      { author: 'Adeel M.', rating: 5, date: '2 weeks ago', comment: 'Smooth as silk on the neck. Zero pinching.', verified: true }
    ]
  },

  // --- NECKLACES ---
  {
    id: 'ch-02',
    slug: 'gothic-dagger-cross-pendant-necklace',
    name: 'Gothic Dagger Cross Pendant Necklace',
    category: 'necklaces',
    categoryName: 'Necklaces',
    price: 1899,
    originalPrice: 2899,
    discountPercent: 34,
    badge: 'HOT',
    rating: 4.9,
    reviewCount: 76,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Finish', value: 'Oxidized Antique Silver' },
      { id: 'v-black', name: 'Finish', value: 'Matte Obsidian Black' }
    ],
    shortDescription: 'Intricately detailed baroque cross with engraved dagger blade on a 3mm wheat chain.',
    fullDescription: 'A statement pendant forged with baroque filigree and sharp architectural lines. Includes a matching 3mm round wheat chain.',
    features: [
      'Solid 3D Detailed Dagger & Cross Casting',
      'Includes 55cm (22") Round Wheat Chain',
      'Antiqued Oxidized Contrast'
    ],
    specifications: {
      'Pendant Size': '48mm x 26mm',
      'Chain Length': '55 cm',
      'Chain Width': '3 mm'
    },
    reviews: [
      { author: 'Mikael S.', rating: 5, date: '1 week ago', comment: 'The detail on the sword cross is unbelievable. Super happy with my order.', verified: true }
    ]
  },
  {
    id: 'ch-03',
    slug: 'iced-micro-figaro-pendant-chain',
    name: 'Micro Figaro Chain & Zircon Bar Pendant',
    category: 'necklaces',
    categoryName: 'Necklaces',
    price: 1799,
    originalPrice: 2699,
    discountPercent: 33,
    badge: '33% OFF',
    rating: 4.8,
    reviewCount: 84,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Color', value: 'Rhodium Silver' },
      { id: 'v-gold', name: 'Color', value: '18K Gold Finish' }
    ],
    shortDescription: 'Subtle 3mm Figaro 3-and-1 link pattern paired with a minimalist micro crystal bar.',
    fullDescription: 'Classic Italian figaro styling made for subtle layered neckwear. Accented with a sleek rectangular bar pendant handset with 5 micro-pave zirconia stones.',
    features: [
      'Authentic 3+1 Figaro Link Pattern',
      'Handset AAA+ Grade Cubic Zirconia',
      'Ultra Smooth Flat Comfort Feel'
    ],
    specifications: {
      'Chain Length': '50 cm + 5 cm extension',
      'Pendant Length': '30 mm',
      'Width': '3 mm'
    },
    reviews: [
      { author: 'Faisal G.', rating: 5, date: '4 days ago', comment: 'Very classy. Looks great with layered styling.', verified: true }
    ]
  },

  // --- WOMEN'S JEWELRY ---
  {
    id: 'wj-01',
    slug: 'celestial-moon-star-layered-necklace',
    name: 'Celestial Crescent Moon & Star Layered Necklace',
    category: 'womens-jewelry',
    categoryName: "Women's Jewelry",
    price: 1699,
    originalPrice: 2799,
    discountPercent: 39,
    badge: '39% OFF',
    rating: 4.9,
    reviewCount: 194,
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-gold', name: 'Color', value: '18K Gold Plated' },
      { id: 'v-silver', name: 'Color', value: 'Platinum Silver' }
    ],
    shortDescription: 'Double-strand layered necklace featuring a sparkling pavé crescent moon and north star charm.',
    fullDescription: 'Two delicately harmonized chains combined into a single clasp for tangle-free layered perfection. Micro-pavé crystals capture subtle candlelight.',
    features: [
      '2-in-1 Pre-Layered Tangle-Free Clasp',
      'AAA Brilliant Cut Zirconia Crystals',
      '18K Real Gold Vacuum PVD Plating'
    ],
    specifications: {
      'Inner Chain': '40 cm',
      'Outer Chain': '46 cm + 5 cm extension',
      'Material': 'Tarnish-Free Brass Base with 18K Gold Finish'
    },
    reviews: [
      { author: 'Ayesha M.', rating: 5, date: '2 days ago', comment: 'So dainty and gorgeous! Has not faded at all and looks luxury.', verified: true },
      { author: 'Fatima Z.', rating: 5, date: '1 week ago', comment: 'Ordered as a gift for my sister, she absolutely loved the packaging and shine.', verified: true }
    ]
  },
  {
    id: 'wj-02',
    slug: 'pearl-gold-paperclip-choker',
    name: 'Freshwater Pearl & Paperclip Link Choker',
    category: 'womens-jewelry',
    categoryName: "Women's Jewelry",
    price: 1899,
    originalPrice: 2999,
    discountPercent: 37,
    badge: 'NEW SEASON',
    rating: 4.8,
    reviewCount: 77,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-white-pearl', name: 'Pearl Style', value: 'Organic Baroque White Pearl' }
    ],
    shortDescription: 'Modern chunky paperclip chain half-split with organic baroque freshwater cultured pearls.',
    fullDescription: 'The perfect harmony of modern bold links and organic classic pearl elegance. Asymmetrical split design creates an effortless chic statement.',
    features: [
      'Real Hand-Selected Baroque Freshwater Pearls',
      'Heavy 18K Gold Plated Paperclip Links',
      'Toggle Clasp Closure'
    ],
    specifications: {
      'Length': '42 cm (Choker length)',
      'Clasp': 'Front T-Bar Toggle',
      'Pearl Type': 'Cultured Freshwater'
    },
    reviews: [
      { author: 'Mahnoor S.', rating: 5, date: '5 days ago', comment: 'The toggle clasp makes it so easy to put on. Pearls have a rich natural lustre.', verified: true }
    ]
  },
  {
    id: 'wj-03',
    slug: 'dainty-sparkle-tennis-bracelet',
    name: 'Dainty 3mm Crystal Sparkle Tennis Bracelet',
    category: 'womens-jewelry',
    categoryName: "Women's Jewelry",
    price: 1599,
    originalPrice: 2499,
    discountPercent: 36,
    badge: '36% OFF',
    rating: 4.9,
    reviewCount: 145,
    inStock: true,
    isNewArrival: false,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Finish', value: 'Platinum Silver / Clear' },
      { id: 'v-gold', name: 'Finish', value: '18K Yellow Gold / Clear' }
    ],
    shortDescription: 'Continuous row of four-prong set 3mm round brilliant zirconia crystals with safety clasp.',
    fullDescription: 'Timeless tennis styling re-engineered for everyday confidence. Continuous prong-set gemstones sparkle with extraordinary fire and brilliance.',
    features: [
      'Continuous 3mm Round Brilliant Cut Zirconia',
      'Four-Prong Secure Hand Setting',
      'Double Safety Latch Clasp'
    ],
    specifications: {
      'Stone Size': '3 mm Round',
      'Bracelet Length': '17.5 cm (7 inch)',
      'Base Metal': 'Surgical 316L Stainless Steel'
    },
    reviews: [
      { author: 'Sana R.', rating: 5, date: '1 week ago', comment: 'Looks identical to a real diamond tennis bracelet! Amazing quality.', verified: true }
    ]
  },
  {
    id: 'wj-04',
    slug: 'butterfly-crystal-ear-cuff-set',
    name: 'Crystal Butterfly Non-Piercing Ear Cuff Set',
    category: 'womens-jewelry',
    categoryName: "Women's Jewelry",
    price: 1199,
    originalPrice: 1899,
    discountPercent: 37,
    badge: '37% OFF',
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    isNewArrival: true,
    isBestSeller: false,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    variants: [
      { id: 'v-silver', name: 'Pair', value: 'Silver Crystal Pair (Left & Right)' },
      { id: 'v-gold', name: 'Pair', value: 'Gold Crystal Pair (Left & Right)' }
    ],
    shortDescription: 'Faceted crystal butterfly ear wraps with cascading delicate chain drops. No piercing required.',
    fullDescription: 'Clips gently and securely along the outer cartilage. Features pave crystal butterfly wings with hanging micro-chain fringe.',
    features: [
      'Zero Piercing Required (Slip-on Clip)',
      'Flexible Gentle Pressure Grip',
      'Lightweight All-Day Comfort'
    ],
    specifications: {
      'Type': 'Non-pierced Ear Wrap Cuff',
      'Set Includes': '1 Pair (Left + Right Ear)',
      'Crystals': 'Grade AAA Zirconia'
    },
    reviews: [
      { author: 'Hira K.', rating: 5, date: '3 days ago', comment: 'Super cute and comfortable, does not hurt my ears even after 6 hours!', verified: true }
    ]
  }
];
