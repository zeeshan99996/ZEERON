import { state } from '../js/state.js';
import { formatPrice } from '../utils/formatters.js';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';
import { renderProductCard } from '../js/components.js';

export const HERO_SLIDES = [
  {
    id: 'sunglasses',
    category: 'Sunglasses',
    tag: 'NEW COLLECTION 2026',
    title: 'SUNGLASSES',
    description: 'Cyberpunk Shields, Retro Hexagons & UV400 Polarized Shades.',
    ctaText: 'Shop Sunglasses',
    ctaLink: '#/collections/sunglasses',
    secondaryCtaText: 'Explore Catalog',
    secondaryCtaLink: '#/collections/all',
    image: '/assets/hero-sunglasses.jpg?v=2',
    imagePosition: 'center 40%',
    alt: 'Luxury Designer Streetwear Sunglasses'
  },
  {
    id: 'bracelets',
    category: 'Bracelets',
    tag: 'TRENDING ACCESSORIES',
    title: 'BRACELETS',
    description: 'Heavy-Duty 316L Stainless Steel Cuffs & Braided Leather Bands.',
    ctaText: 'Shop Bracelets',
    ctaLink: '#/collections/bracelets',
    secondaryCtaText: 'Explore Catalog',
    secondaryCtaLink: '#/collections/all',
    image: '/assets/hero-bracelets.jpg?v=3',
    imagePosition: 'center 62%',
    alt: "Men's Stainless Steel & Beaded Bracelets"
  },
  {
    id: 'rings',
    category: 'Rings',
    tag: 'SIGNATURE PIECES',
    title: 'RINGS',
    description: 'Natural Black Onyx, Geometric Signets & Waterproof Silver Bands.',
    ctaText: 'Shop Rings',
    ctaLink: '#/collections/rings',
    secondaryCtaText: 'Explore Catalog',
    secondaryCtaLink: '#/collections/all',
    image: '/assets/hero-rings.jpg?v=2',
    imagePosition: 'center 50%',
    alt: "Men's Engraved Gothic Band & Signet Rings"
  },
  {
    id: 'chains',
    category: 'Chains',
    tag: 'DAILY ESSENTIALS',
    title: 'CHAINS',
    description: 'Diamond-Cut Cuban Links & Heavy-Duty 316L Stainless Steel Chains.',
    ctaText: 'Shop Chains',
    ctaLink: '#/collections/chains',
    secondaryCtaText: 'Explore Catalog',
    secondaryCtaLink: '#/collections/all',
    image: '/assets/hero-chains.jpg',
    imagePosition: 'center 40%',
    alt: 'Cuban Link Chains'
  }
];

export function renderHomePage() {
  const featuredProduct = PRODUCTS.find(p => p.isFeaturedSpotlight) || PRODUCTS[0];
  const newArrivals = PRODUCTS.filter(p => p.isNewArrival).slice(0, 8);
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 8);

  return `
    <div class="page home-page">
      <!-- 1. Hero Slider Section with Centered Categories -->
      <section class="hero-slider-section" id="hero-slider-section" aria-label="Hero Category Carousel">
        <div class="hero-slider-container">
          <div class="hero-slider-track" id="hero-slider-track">
            ${HERO_SLIDES.map((slide, index) => `
              <div class="hero-slide ${index === 0 ? 'active' : ''}" data-slide-index="${index}">
                <div class="hero-slide-bg-wrap">
                  <img src="${slide.image}" alt="${slide.alt}" class="hero-slide-bg-img" style="object-position: ${slide.imagePosition || 'center center'};" loading="${index === 0 ? 'eager' : 'lazy'}" />
                  <div class="hero-slide-overlay"></div>
                </div>
                
                <div class="container hero-slide-content-wrap">
                  <div class="hero-slide-content centered-slide-content">
                    <h1 class="hero-slide-headline">
                      ${slide.title}
                    </h1>

                    <p class="hero-slide-subtext">
                      ${slide.description}
                    </p>

                    <div class="hero-cta-group centered-cta-group">
                      <a href="${slide.ctaLink}" class="btn btn-primary hero-cta-btn">
                        <span>${slide.ctaText}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Hero Slider Indicator Dots -->
          <div class="hero-dots-container" id="hero-dots-container">
            ${HERO_SLIDES.map((_, i) => `
              <button class="hero-dot ${i === 0 ? 'active' : ''}" data-slide-index="${i}" aria-label="Go to slide ${i + 1}"></button>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 2. Explore Collections (Animated Circular Category Showcase) -->
      <section class="section categories-circular-section" id="categories-circular-section">
        <div class="container">
          <div class="section-header centered">
            <h2 class="section-title">EXPLORE OUR COLLECTIONS</h2>
          </div>

          <div class="circular-carousel-wrapper">
            <div class="circular-carousel-track" id="circular-carousel-track">
              ${[...CATEGORIES, ...CATEGORIES].map(cat => `
                <a href="#/collections/${cat.slug}" class="circle-cat-card">
                  <div class="circle-cat-img-ring">
                    <div class="circle-cat-img-inner">
                      <img src="${cat.image}" alt="${cat.name}" class="circle-cat-img" loading="lazy" />
                    </div>
                  </div>
                  <div class="circle-cat-info">
                    <h3 class="circle-cat-name">${cat.name}</h3>
                    <span class="circle-cat-btn">SHOP NOW &rarr;</span>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Featured Product Spotlight -->
      <section class="section spotlight-section">
        <div class="container">
          <div class="spotlight-card">
            <div class="spotlight-badge-row">
              <span class="badge badge-featured">★ BESTSELLER SPOTLIGHT</span>
              <span class="badge badge-sale">${featuredProduct.badge}</span>
            </div>

            <div class="spotlight-grid">
              <!-- Spotlight Gallery -->
              <div class="spotlight-gallery">
                <div class="spotlight-main-img-wrap">
                  <img src="${featuredProduct.images[0]}" alt="${featuredProduct.name}" id="spotlight-main-img" class="spotlight-main-img" />
                </div>
                <div class="spotlight-thumb-strip">
                  ${featuredProduct.images.map((img, i) => `
                    <img src="${img}" alt="${featuredProduct.name} view ${i+1}" class="spotlight-thumb ${i === 0 ? 'active' : ''}" data-src="${img}" />
                  `).join('')}
                </div>
              </div>

              <!-- Spotlight Content -->
              <div class="spotlight-details">
                <div class="spotlight-category">${featuredProduct.categoryName}</div>
                <h2 class="spotlight-title">
                  <a href="#/products/${featuredProduct.slug}">${featuredProduct.name}</a>
                </h2>

                <div class="spotlight-rating-row">
                  <div class="rating-stars">${'★'.repeat(Math.floor(featuredProduct.rating))}</div>
                  <span class="rating-val">${featuredProduct.rating}</span>
                  <span class="rating-count">(${featuredProduct.reviewCount} customer reviews)</span>
                  <span class="verified-pill">✓ Verified Quality</span>
                </div>

                <div class="spotlight-price-row">
                  <span class="spotlight-price">${formatPrice(featuredProduct.price, state.currency)}</span>
                  <span class="spotlight-old-price">${formatPrice(featuredProduct.originalPrice, state.currency)}</span>
                  <span class="spotlight-savings-tag">Save ${featuredProduct.discountPercent}% Today</span>
                </div>

                <p class="spotlight-desc">${featuredProduct.shortDescription}</p>

                <div class="spotlight-highlights">
                  ${featuredProduct.features.slice(0, 3).map(f => `
                    <div class="highlight-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>${f}</span>
                    </div>
                  `).join('')}
                </div>

                <!-- Variant Selector -->
                ${featuredProduct.variants && featuredProduct.variants.length > 0 ? `
                  <div class="spotlight-variants">
                    <label class="variant-label">${featuredProduct.variants[0].name}: <strong id="spotlight-variant-label">${featuredProduct.variants[0].value}</strong></label>
                    <div class="variant-options-list" id="spotlight-variant-options">
                      ${featuredProduct.variants.map((v, idx) => `
                        <button class="variant-pill ${idx === 0 ? 'active' : ''}" data-variant-id="${v.id}" data-variant-value="${v.value}">${v.value}</button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <!-- Action Stepper & Add -->
                <div class="spotlight-actions-row">
                  <div class="qty-stepper-lg">
                    <button class="qty-lg-btn" id="spotlight-qty-minus">-</button>
                    <span class="qty-lg-val" id="spotlight-qty-val">1</span>
                    <button class="qty-lg-btn" id="spotlight-qty-plus">+</button>
                  </div>
                  <button class="btn btn-primary btn-lg spotlight-add-btn" id="spotlight-add-to-cart" data-id="${featuredProduct.id}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    <span>Add to Cart (COD)</span>
                  </button>
                  <button class="btn btn-dark btn-lg spotlight-instant-btn" id="spotlight-instant-cod" data-id="${featuredProduct.id}">
                    <span>Instant COD</span>
                  </button>
                </div>

                <div class="spotlight-trust-footer">
                  <span>💵 Cash on Delivery</span>
                  <span>📦 Free Hardcase & Pouch</span>
                  <span>🔄 7-Day Exchange</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. New Arrivals Product Grid -->
      <section class="section new-arrivals-section">
        <div class="container">
          <div class="section-header centered">
            <span class="section-subtitle">Freshly Added</span>
            <h2 class="section-title">New Arrivals</h2>
          </div>

          <div class="product-grid">
            ${newArrivals.map(product => renderProductCard(product)).join('')}
          </div>

          <div class="section-footer-cta" style="text-align: center; margin-top: 2rem;">
            <a href="#/collections/all" class="btn btn-outline">View All Products (${PRODUCTS.length}) &rarr;</a>
          </div>
        </div>
      </section>



      <!-- Customer Reviews & Social Proof Section -->
      <section class="section reviews-showcase-section">
        <div class="container">
          <div class="section-header centered">
            <span class="section-subtitle">Real Customer Feedback</span>
            <h2 class="section-title">Loved by 10,000+ Trendsetters</h2>
            <div class="overall-rating-badge">
              <span class="stars">★★★★★</span>
              <span>4.9 / 5.0 Average Rating across 1,200+ Reviews</span>
            </div>
          </div>

          <div class="testimonial-cards-grid">
            <div class="testimonial-card">
              <div class="testimonial-rating">★★★★★</div>
              <p class="testimonial-text">"The Matrix Octagonal Sunglasses look insane in person. Polarized lens quality is top tier and arrived in Islamabad in 48 hours."</p>
              <div class="testimonial-author">
                <strong>Hamza Khan</strong>
                <span>Verified Buyer &bull; Islamabad</span>
              </div>
            </div>
            <div class="testimonial-card">
              <div class="testimonial-rating">★★★★★</div>
              <p class="testimonial-text">"Bought the 8mm Cuban Link and Signet Onyx Ring. Worn them daily in shower and gym, zero rust or color fading. Pure surgical steel."</p>
              <div class="testimonial-author">
                <strong>Zain Ahmed</strong>
                <span>Verified Buyer &bull; Karachi</span>
              </div>
            </div>
            <div class="testimonial-card">
              <div class="testimonial-rating">★★★★★</div>
              <p class="testimonial-text">"Exchange process is genuinely hassle-free. Ordered size 9 ring, needed size 10, they swapped it via rider within 3 days. Best service!"</p>
              <div class="testimonial-author">
                <strong>Usman Sheikh</strong>
                <span>Verified Buyer &bull; Lahore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Email Signup Block -->
      <section class="section email-signup-section">
        <div class="container">
          <div class="newsletter-card">
            <div class="newsletter-content">
              <span class="newsletter-badge">EXCLUSIVE ACCESS</span>
              <h2 class="newsletter-title">Unlock 10% Off Your First Order</h2>
              <p class="newsletter-subtitle">Join the ZERONE inner circle for private flash sales, restock alerts, and VIP discounts.</p>
              
              <form class="newsletter-inline-form" id="home-newsletter-form">
                <input type="email" required placeholder="Enter your email address..." class="newsletter-inline-input" />
                <button type="submit" class="btn btn-primary newsletter-inline-btn">Claim 10% Off</button>
              </form>
              <p class="newsletter-note">Use code <strong>ZERONE10</strong> at checkout for instant 10% discount.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function initHeroSlider() {
  const section = document.getElementById('hero-slider-section');
  if (!section) return;

  const slides = section.querySelectorAll('.hero-slide');
  const dots = section.querySelectorAll('.hero-dot');

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const slideCount = slides.length;

  function showSlide(index) {
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    currentIndex = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.currentTarget.getAttribute('data-slide-index'), 10);
      showSlide(targetIndex);
      startAutoplay();
    });
  });

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 4000);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  // Pause on hover
  section.addEventListener('mouseenter', stopAutoplay);
  section.addEventListener('mouseleave', startAutoplay);

  // Mobile Touch Swipe
  let touchStartX = 0;
  let touchEndX = 0;

  section.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }, { passive: true });

  section.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    startAutoplay();
  }, { passive: true });

  startAutoplay();
}

export function initCircleCategoriesSlider() {
  const track = document.getElementById('circular-carousel-track');
  if (!track) return;

  // Strict continuous right-to-left infinite auto-motion (faster on mobile)
  let autoScrollTimer = null;
  const getSpeed = () => (window.innerWidth <= 768 ? 2.5 : 1.8);

  function autoScroll() {
    if (!track) return;
    const halfScroll = track.scrollWidth / 2;
    if (halfScroll > 0 && track.scrollLeft >= halfScroll) {
      track.scrollLeft -= halfScroll;
    }
    track.scrollLeft += getSpeed();
  }

  function startMotion() {
    stopMotion();
    autoScrollTimer = setInterval(autoScroll, 16);
  }

  function stopMotion() {
    if (autoScrollTimer) {
      clearInterval(autoScrollTimer);
      autoScrollTimer = null;
    }
  }

  track.addEventListener('mouseenter', stopMotion);
  track.addEventListener('mouseleave', startMotion);
  track.addEventListener('touchstart', stopMotion, { passive: true });
  track.addEventListener('touchend', startMotion, { passive: true });

  startMotion();
}


