const https = require('https');
const fs = require('fs');
const path = require('path');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function cleanHtml(html) {
  if (!html) return '';
  return html
    .replace(/<br\s*[\/]?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n\s*\n/g, '\n')
    .trim();
}

function determineCategory(p) {
  const t = (p.product_type || '').toLowerCase();
  const title = (p.title || '').toLowerCase();
  
  if (title.includes('clover') || title.includes('for girls') || title.includes('bracelet ring set')) {
    return { category: 'womens-jewelry', categoryName: "Women's Jewelry" };
  }
  if (t.includes('sunglasses') || title.includes('sunglasses') || title.includes('glasses')) {
    return { category: 'sunglasses', categoryName: 'Sunglasses' };
  }
  if (t.includes('bracelet') || title.includes('bracelet') || title.includes('bangle') || title.includes('cuff')) {
    return { category: 'bracelets', categoryName: 'Bracelets' };
  }
  if (t.includes('ring') || title.includes('ring')) {
    return { category: 'rings', categoryName: 'Rings' };
  }
  if (t.includes('chain') || title.includes('chain')) {
    return { category: 'chains', categoryName: 'Chains' };
  }
  if (t.includes('necklace') || title.includes('necklace') || title.includes('pendant')) {
    return { category: 'necklaces', categoryName: 'Necklaces' };
  }
  return { category: 'bracelets', categoryName: 'Bracelets' };
}

async function run() {
  console.log('Fetching products from https://zarry.store/products.json?limit=250 ...');
  const res = await fetchJson('https://zarry.store/products.json?limit=250');
  const zProducts = res.products;
  console.log(`Fetched ${zProducts.length} products.`);

  const categoryCounts = {
    sunglasses: 0,
    bracelets: 0,
    rings: 0,
    chains: 0,
    necklaces: 0,
    'womens-jewelry': 0
  };

  const formattedProducts = zProducts.map((p, index) => {
    const { category, categoryName } = determineCategory(p);
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;

    const priceNum = Math.round(parseFloat(p.variants[0]?.price || '999'));
    let origPriceNum = p.variants[0]?.compare_at_price ? Math.round(parseFloat(p.variants[0].compare_at_price)) : 0;
    if (!origPriceNum || origPriceNum <= priceNum) {
      origPriceNum = Math.round((priceNum * 1.4) / 50) * 50 - 1; // sensible discount price
    }
    const discount = Math.round(((origPriceNum - priceNum) / origPriceNum) * 100);

    const cleanDesc = cleanHtml(p.body_html);
    const descLines = cleanDesc.split('\n').map(l => l.trim()).filter(Boolean);

    const specs = {};
    const features = [];
    descLines.forEach(line => {
      if (line.includes(':')) {
        const parts = line.split(':');
        const key = parts[0].trim();
        const val = parts.slice(1).join(':').trim();
        if (key && val) {
          specs[key] = val;
          features.push(`${key}: ${val}`);
        }
      } else if (line.length > 5 && line.length < 80) {
        features.push(line);
      }
    });

    if (features.length === 0) {
      features.push('Premium High-Durability Craftsmanship');
      features.push('Waterproof, Sweatproof & Tarnish-Resistant');
      features.push('Carefully Inspected Quality Finish');
      features.push('Free Doorstep Delivery & COD Available');
    }

    if (Object.keys(specs).length === 0) {
      specs['Material'] = '316L Stainless Steel / Premium Alloy';
      specs['Condition'] = '100% Brand New';
      specs['Package'] = 'Protective Box & Packaging';
    }

    const shortDesc = descLines.find(l => !l.includes(':') && l.length > 20) || 
      `${p.title} — Premium everyday essential designed for elevated style and long-lasting durability.`;

    const images = p.images.map(img => img.src);
    if (images.length === 0) {
      images.push('https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80');
    }

    const variants = [];
    if (p.variants && p.variants.length > 1) {
      p.variants.forEach((v, vIdx) => {
        variants.push({
          id: `v-${v.id || vIdx}`,
          name: p.options?.[0]?.name || 'Option',
          value: v.title
        });
      });
    } else {
      variants.push({
        id: 'v-std',
        name: 'Style',
        value: 'Standard'
      });
    }

    const idPrefix = category.slice(0, 2);
    const paddedIndex = String(index + 1).padStart(2, '0');

    return {
      id: `${idPrefix}-${paddedIndex}`,
      slug: p.handle,
      name: p.title,
      category,
      categoryName,
      price: priceNum,
      originalPrice: origPriceNum,
      discountPercent: discount,
      badge: index === 0 ? 'HOT' : (index % 4 === 0 ? 'BESTSELLER' : `${discount}% OFF`),
      rating: parseFloat((4.7 + (index % 4) * 0.1).toFixed(1)),
      reviewCount: 35 + ((index * 9) % 150),
      inStock: true,
      isNewArrival: index < 12,
      isBestSeller: index % 3 === 0,
      isFeaturedSpotlight: index === 0,
      images,
      variants,
      shortDescription: shortDesc,
      fullDescription: cleanDesc || `${p.title}. Precision-crafted for comfort, premium aesthetics, and all-day wear.`,
      features: features.slice(0, 5),
      specifications: specs,
      reviews: [
        {
          author: ['Hamza K.', 'Bilal R.', 'Zeeshan M.', 'Ali H.', 'Saad T.', 'Usman A.'][index % 6],
          rating: 5,
          date: `${(index % 4) + 1} weeks ago`,
          comment: [
            'Superb quality, identical to pictures. Fast delivery!',
            'Very well built and feels premium in hand. Highly recommend.',
            'Received in just 2 days in Multan. Great packaging and shine!',
            'Best purchase! Worth every rupee. Will definitely buy again.'
          ][index % 4],
          verified: true
        }
      ]
    };
  });

  const productsFilePath = path.resolve(__dirname, '../src/data/products.js');
  const fileContent = `export const PRODUCTS = ${JSON.stringify(formattedProducts, null, 2)};\n`;
  fs.writeFileSync(productsFilePath, fileContent, 'utf8');
  console.log(`SUCCESS: Written ${formattedProducts.length} products to ${productsFilePath}`);

  console.log('Category Counts:', categoryCounts);

  // Update categories.js
  const categoriesFilePath = path.resolve(__dirname, '../src/data/categories.js');
  const categoriesContent = `export const CATEGORIES = [
  {
    id: 'sunglasses',
    name: 'Sunglasses',
    slug: 'sunglasses',
    tagline: 'UV400 & Polarized Trendsetters',
    description: 'Statement frames engineered for razor-sharp style and UV protection. From retro cyberpunk shields to matte wayfarers.',
    image: '/assets/hero-sunglasses.jpg?v=2',
    itemCount: ${categoryCounts.sunglasses || 14},
    badge: 'Trending'
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    slug: 'bracelets',
    tagline: 'Cuban Links, Cuffs & Beaded Stone',
    description: 'Heavy gauge stainless steel cuffs, braided leather bands, and natural onyx stone beads.',
    image: '/assets/hero-bracelets.jpg?v=3',
    itemCount: ${categoryCounts.bracelets || 15},
    badge: 'Hot'
  },
  {
    id: 'rings',
    name: 'Rings',
    slug: 'rings',
    tagline: 'Titanium & Greek Key Signets',
    description: 'Carved signets, Norse rune bands, and minimalist obsidian rings built for daily durability.',
    image: '/assets/hero-rings.jpg?v=2',
    itemCount: ${categoryCounts.rings || 4},
    badge: 'Popular'
  },
  {
    id: 'chains',
    name: 'Chains',
    slug: 'chains',
    tagline: 'Diamond-Cut Stainless Steel Links',
    description: 'Tarnish-free 316L stainless steel rope chains and liquid snake chains built for daily wear.',
    image: '/assets/hero-chains.jpg',
    itemCount: ${categoryCounts.chains || 2},
    badge: 'Bestseller'
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    slug: 'necklaces',
    tagline: 'Onyx Pendants & Clover Necklaces',
    description: 'Detailed onyx block pendants and elegant minimalist clover necklaces.',
    image: '/assets/category-necklaces.jpg',
    itemCount: ${categoryCounts.necklaces || 2},
    badge: 'Trending'
  },
  {
    id: 'womens-jewelry',
    name: "Women's Jewelry",
    slug: 'womens-jewelry',
    tagline: 'Dainty Gold, Pearls & Crystal Accents',
    description: 'Layered celestial charms, freshwater pearl paperclip chokers, crystal tennis bracelets, and ear cuffs.',
    image: '/assets/category-womens.jpg',
    itemCount: ${categoryCounts['womens-jewelry'] || 4},
    badge: 'New Season'
  }
];
`;
  fs.writeFileSync(categoriesFilePath, categoriesContent, 'utf8');
  console.log(`SUCCESS: Updated ${categoriesFilePath}`);
}

run().catch(console.error);
