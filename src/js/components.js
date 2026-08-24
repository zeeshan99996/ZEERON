import { state } from './state.js';
import { formatPrice } from '../utils/formatters.js';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';

// Clean SVG ZERONE Geometric Monogram Logo
export const ZERONE_LOGO_SVG = `
<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="zerone-logo-icon">
  <path d="M50 8L86 28V46L70 37V31L50 20L30 31L70 54V72L50 84L14 63V45L30 54V60L50 71L70 60L30 37V19L50 8Z" fill="currentColor"/>
</svg>
`;

export function renderHeader() {
  const cartCount = state.getCartCount();
  const wishlistCount = state.wishlist.length;

  return `
    <!-- Top Announcement Bar with Infinite Right-to-Left Marquee -->
    <div class="announcement-bar" id="announcement-bar">
      <div class="announcement-marquee">
        <div class="marquee-track">
          <span class="marquee-item">
            <span class="announcement-pulse"></span>
            <strong>FREE DELIVERY ON ORDERS OVER RS. 3,000</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>CASH ON DELIVERY (COD) AVAILABLE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>FAST DISPATCH NATIONWIDE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <span class="announcement-pulse"></span>
            <strong>FREE DELIVERY ON ORDERS OVER RS. 3,000</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>CASH ON DELIVERY (COD) AVAILABLE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>FAST DISPATCH NATIONWIDE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
        </div>
        <!-- Duplicate track for seamless infinite loop -->
        <div class="marquee-track" aria-hidden="true">
          <span class="marquee-item">
            <span class="announcement-pulse"></span>
            <strong>FREE DELIVERY ON ORDERS OVER RS. 3,000</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>CASH ON DELIVERY (COD) AVAILABLE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>FAST DISPATCH NATIONWIDE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <span class="announcement-pulse"></span>
            <strong>FREE DELIVERY ON ORDERS OVER RS. 3,000</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>CASH ON DELIVERY (COD) AVAILABLE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
          <span class="marquee-item">
            <strong>FAST DISPATCH NATIONWIDE</strong>
          </span>
          <span class="marquee-sep">&bull;</span>
        </div>
      </div>
    </div>

    <!-- Main Navigation Header with Navigation on Left Side of Logo -->
    <header class="main-header" id="main-header">
      <div class="header-main-row container">
        <!-- Left: Mobile Menu Toggle & Desktop Navigation Links -->
        <div class="header-left-col">
          <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Toggle navigation menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>

          <nav class="desktop-nav" aria-label="Main Navigation">
            <ul class="nav-links-list">
              <li><a href="#/" class="nav-link">Home</a></li>
              <li class="nav-dropdown-item">
                <a href="#/collections/all" class="nav-link dropdown-trigger">
                  Shop
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </a>
                <div class="nav-dropdown-menu">
                  <a href="#/collections/all" class="dropdown-link">
                    <span>All Products</span>
                    <span class="dropdown-arrow">&rarr;</span>
                  </a>
                  ${CATEGORIES.map(cat => `
                    <a href="#/collections/${cat.slug}" class="dropdown-link">
                      <span>${cat.name}</span>
                      <span class="dropdown-arrow">&rarr;</span>
                    </a>
                  `).join('')}
                </div>
              </li>
              <li><a href="#/pages/contact" class="nav-link">Contact</a></li>
            </ul>
          </nav>
        </div>

        <!-- Center: Centered Monogram Logo -->
        <div class="header-center-col">
          <a href="#/" class="brand-logo-centered" aria-label="ZERONE Store Home">
            <img src="/logo.png" alt="ZERONE" class="brand-logo-img" />
          </a>
        </div>

        <!-- Right: Actions (Search, Wishlist, Cart) -->
        <div class="header-right-col header-actions">
          <!-- Search Trigger -->
          <button class="action-btn search-btn" id="open-search-btn" title="Search catalog" aria-label="Search catalog">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span class="action-label">Search</span>
          </button>

          <!-- Cart Trigger -->
          <button class="action-btn cart-toggle-btn" id="open-cart-btn" title="Open Cart" aria-label="Open Cart">
            <div class="cart-icon-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <span class="badge-count cart-count ${cartCount > 0 ? 'visible' : ''}">${cartCount}</span>
            </div>
            <span class="cart-btn-total">${formatPrice(state.getCartTotal(), state.currency)}</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Slide-in Navigation Drawer -->
    <div class="mobile-nav-drawer" id="mobile-nav-drawer">
      <div class="mobile-nav-header">
        <a href="#/" class="brand-logo-centered mobile-drawer-logo" aria-label="ZERONE Store Home">
          <img src="/logo.png" alt="ZERONE" class="brand-logo-img-sm" />
        </a>
        <button class="mobile-nav-close" id="mobile-nav-close" aria-label="Close menu">&times;</button>
      </div>
      <div class="mobile-nav-body">
        <div class="mobile-search-bar">
          <input type="text" id="mobile-search-input" placeholder="Search accessories, rings, chains..." />
          <button id="mobile-search-submit"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
        </div>
        <ul class="mobile-nav-links">
          <li><a href="#/" class="mobile-nav-link">🏠 Home</a></li>
          <li><a href="#/collections/all" class="mobile-nav-link">🛍️ Shop</a></li>
          <li><a href="#/pages/contact" class="mobile-nav-link">💬 Contact</a></li>
          <li class="mobile-nav-section-title">Shop by Category</li>
          ${CATEGORIES.map(cat => `
            <li><a href="#/collections/${cat.slug}" class="mobile-nav-link sub-link"><span>${cat.name}</span> <span class="badge badge-subtle">${cat.badge}</span></a></li>
          `).join('')}
          <li class="mobile-nav-section-title">Policies</li>
          <li><a href="#/policies/shipping" class="mobile-nav-link">🚚 Delivery &amp; COD Info</a></li>
          <li><a href="#/policies/refund" class="mobile-nav-link">🔄 7-Day Exchange Policy</a></li>
        </ul>
      </div>
      <div class="mobile-nav-footer">
        <div class="mobile-trust-strip">
          <span>✓ Cash on Delivery</span>
          <span>✓ Free Exchange</span>
        </div>
      </div>
    </div>
  `;
}

export function renderProductCard(product) {
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] || product.images[0];

  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-card-media">
        <!-- Badges -->
        <div class="product-badges">
          ${product.badge ? `<span class="badge badge-sale">${product.badge}</span>` : ''}
          ${product.isBestSeller ? `<span class="badge badge-bestseller">HOT</span>` : ''}
        </div>

        <!-- Product Image Link with Hover Swap -->
        <a href="#/products/${product.slug}" class="product-card-img-link">
          <img src="${primaryImg}" alt="${product.name}" class="product-card-img primary" loading="lazy" />
          <img src="${secondaryImg}" alt="${product.name}" class="product-card-img secondary" loading="lazy" />
        </a>

        <!-- Quick View Overlay -->
        <div class="product-card-actions">
          <button class="btn-quick-view" data-action="quickview" data-id="${product.id}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <span>Quick View</span>
          </button>
        </div>
      </div>

      <!-- Card Info -->
      <div class="product-card-info">
        <div class="product-card-cat">${product.categoryName}</div>
        <h3 class="product-card-title">
          <a href="#/products/${product.slug}">${product.name}</a>
        </h3>

        <!-- Rating Stars -->
        <div class="product-rating">
          <div class="rating-stars" aria-label="${product.rating} out of 5 stars">
            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span class="rating-count">(${product.reviewCount})</span>
        </div>

        <!-- Pricing & Simple Cart Logo Button -->
        <div class="product-card-price-row">
          <div class="card-prices-wrap">
            <span class="product-price">${formatPrice(product.price, state.currency)}</span>
            ${product.originalPrice ? `<span class="product-original-price">${formatPrice(product.originalPrice, state.currency)}</span>` : ''}
          </div>
          <button class="card-cart-btn" data-action="quickadd" data-id="${product.id}" aria-label="Add ${product.name} to cart" title="Add to Cart">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter() {
  return `
    <footer class="main-footer" id="main-footer">
      <!-- Trust Banner Bar -->
      <div class="footer-trust-strip">
        <div class="container footer-trust-grid">
          <div class="trust-pill-box">
            <div class="trust-icon">🚚</div>
            <div class="trust-content">
              <strong>Free Nationwide Delivery</strong>
              <p>On all orders across Pakistan</p>
            </div>
          </div>
          <div class="trust-pill-box">
            <div class="trust-icon">💵</div>
            <div class="trust-content">
              <strong>Cash on Delivery (COD)</strong>
              <p>Pay cash when package arrives</p>
            </div>
          </div>
          <div class="trust-pill-box">
            <div class="trust-icon">🔄</div>
            <div class="trust-content">
              <strong>7-Day Free Exchange</strong>
              <p>Hassle-free size & style swap</p>
            </div>
          </div>
          <div class="trust-pill-box">
            <div class="trust-icon">🛡️</div>
            <div class="trust-content">
              <strong>316L Stainless Steel</strong>
              <p>Tarnish-free & 100% waterproof</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="footer-main">
        <div class="container footer-grid">
          <!-- Col 1: Brand -->
          <div class="footer-col brand-col">
            <div class="brand-logo footer-logo">
              <img src="/logo-white.png" alt="ZERONE" class="brand-logo-img-footer" />
            </div>
            <p class="brand-mission">
              Modern streetwear accessories, tarnish-free stainless jewelry, and UV400 shades engineered for elevated everyday wear.
            </p>
            <div class="footer-social-links">
              <a href="https://instagram.com" target="_blank" rel="noopener" class="social-icon" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener" class="social-icon" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://wa.me/923000000000" target="_blank" rel="noopener" class="social-icon whatsapp-social" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              </a>
            </div>
          </div>

          <!-- Col 2: Shop Collections -->
          <div class="footer-col">
            <h4 class="footer-heading">Collections</h4>
            <ul class="footer-links">
              <li><a href="#/collections/all">All Products</a></li>
              ${CATEGORIES.map(cat => `
                <li><a href="#/collections/${cat.slug}">${cat.name}</a></li>
              `).join('')}
            </ul>
          </div>

          <!-- Col 3: Customer Care & Policies -->
          <div class="footer-col">
            <h4 class="footer-heading">Customer Care</h4>
            <ul class="footer-links">
              <li><a href="#/pages/contact">Contact Us & WhatsApp</a></li>
              <li><a href="#/policies/shipping">Free Delivery & COD Policy</a></li>
              <li><a href="#/policies/refund">7-Day Exchange Policy</a></li>
              <li><a href="#/policies/privacy">Privacy Policy</a></li>
              <li><a href="#/policies/terms">Terms of Service</a></li>
            </ul>
          </div>

          <!-- Col 4: Newsletter -->
          <div class="footer-col newsletter-col">
            <h4 class="footer-heading">Get 10% Off Your First Order</h4>
            <p class="newsletter-sub">Subscribe for VIP drops, flash restocks, and exclusive promo codes.</p>
            <form class="footer-newsletter-form" id="footer-newsletter-form">
              <input type="email" required placeholder="Enter your email address" class="newsletter-input" />
              <button type="submit" class="btn btn-primary newsletter-submit">Join</button>
            </form>
            <span class="newsletter-disclaimer">Instant 10% code: <strong>ZERONE10</strong></span>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <p class="copyright">&copy; ${new Date().getFullYear()} ZERONE STORE. All Rights Reserved. Built for high performance.</p>
          <div class="payment-partners">
            <span class="partner-badge">💵 Cash on Delivery</span>
            <span class="partner-badge">🚚 TCS Express</span>
            <span class="partner-badge">🐆 Leopards Courier</span>
          </div>
        </div>
      </div>
    </footer>

    <!-- Floating WhatsApp Instant COD Button -->
    <a href="https://wa.me/923000000000?text=Hi%20ZERONE,%20I%20want%20to%20order%20via%20WhatsApp!" target="_blank" rel="noopener" class="floating-whatsapp-btn" title="Order via WhatsApp" aria-label="Order via WhatsApp">
      <div class="whatsapp-pulse"></div>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
      <span class="whatsapp-tooltip">Order on WhatsApp</span>
    </a>
  `;
}

// Quick View Modal
export function renderQuickViewModal() {
  const isOpen = state.activeModal === 'quickview' && state.quickViewProduct;
  const product = state.quickViewProduct;

  if (!isOpen || !product) {
    return `<div id="quickview-modal-root"></div>`;
  }

  return `
    <div id="quickview-modal-root">
      <div class="modal-backdrop active" id="qv-backdrop"></div>
      <div class="quickview-modal active" id="qv-modal" role="dialog" aria-modal="true">
        <button class="modal-close-btn" id="close-qv-btn">&times;</button>
        <div class="qv-grid">
          <div class="qv-gallery">
            <img src="${product.images[0]}" alt="${product.name}" id="qv-main-img" class="qv-main-img" />
            <div class="qv-thumbnails">
              ${product.images.map((img, idx) => `
                <img src="${img}" alt="${product.name} thumb ${idx+1}" class="qv-thumb ${idx === 0 ? 'active' : ''}" data-src="${img}" />
              `).join('')}
            </div>
          </div>
          <div class="qv-info">
            <span class="qv-cat">${product.categoryName}</span>
            <h2 class="qv-title">${product.name}</h2>
            <div class="qv-rating">
              <span class="stars">${'★'.repeat(Math.floor(product.rating))}</span>
              <span class="count">${product.rating} (${product.reviewCount} reviews)</span>
            </div>
            <div class="qv-price-row">
              <span class="qv-price">${formatPrice(product.price, state.currency)}</span>
              ${product.originalPrice ? `<span class="qv-old-price">${formatPrice(product.originalPrice, state.currency)}</span>` : ''}
              ${product.badge ? `<span class="badge badge-sale">${product.badge}</span>` : ''}
            </div>
            <p class="qv-desc">${product.shortDescription}</p>

            ${product.variants && product.variants.length > 0 ? `
              <div class="qv-variants">
                <label class="variant-label">${product.variants[0].name}: <span id="qv-variant-selected">${product.variants[0].value}</span></label>
                <div class="variant-options-list">
                  ${product.variants.map((v, i) => `
                    <button class="variant-pill ${i === 0 ? 'active' : ''}" data-variant-id="${v.id || v.value}" data-variant-name="${v.name}" data-variant-value="${v.value}">${v.value}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="qv-actions">
              <div class="qty-stepper-lg">
                <button id="qv-qty-minus" class="qty-lg-btn">-</button>
                <span id="qv-qty-val" class="qty-lg-val">1</span>
                <button id="qv-qty-plus" class="qty-lg-btn">+</button>
              </div>
              <button class="btn btn-primary btn-block qv-add-btn" id="qv-add-to-cart">
                <span>Add to Cart</span> &bull; <span>${formatPrice(product.price, state.currency)}</span>
              </button>
            </div>

            <div class="qv-trust-strip">
              <span>✓ Free Delivery</span>
              <span>✓ Cash on Delivery (COD)</span>
              <span>✓ 7-Day Exchange</span>
            </div>
            <a href="#/products/${product.slug}" class="qv-full-details-link">View Full Product Specifications &amp; Reviews &rarr;</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Live Search Overlay
export function renderSearchModal() {
  const isOpen = state.activeModal === 'search';
  const recentSearches = ['Sunglasses', 'Cuban Chain', 'Onyx Ring', 'Braided Leather'];

  return `
    <div id="search-modal-root">
      <div class="search-backdrop ${isOpen ? 'active' : ''}" id="search-backdrop"></div>
      <div class="search-overlay ${isOpen ? 'active' : ''}" id="search-overlay" role="dialog" aria-modal="true">
        <div class="container search-inner">
          <div class="search-header-row">
            <div class="search-input-box">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" id="live-search-input" placeholder="Search accessories, rings, sunglasses, chains..." autocomplete="off" />
              <button class="search-clear-btn" id="search-clear-btn">&times;</button>
            </div>
            <button class="search-close-btn" id="search-close-btn">&times; Close</button>
          </div>

          <div class="search-tags-row">
            <span class="search-tags-label">Popular Searches:</span>
            ${recentSearches.map(tag => `
              <button class="search-tag-pill" data-query="${tag}">${tag}</button>
            `).join('')}
          </div>

          <div class="search-results-area" id="search-results-area">
            <div class="search-placeholder-msg">
              <p>Type keywords to search our entire inventory in real time...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Slide-in Wishlist Drawer
export function renderWishlistDrawer() {
  const isOpen = state.activeModal === 'wishlist';
  const items = state.wishlist;

  return `
    <div id="wishlist-drawer-root">
      <div class="modal-backdrop ${isOpen ? 'active' : ''}" id="wishlist-backdrop"></div>
      <div class="wishlist-drawer ${isOpen ? 'active' : ''}" id="wishlist-drawer" role="dialog" aria-modal="true">
        <div class="cart-header">
          <div class="cart-title-wrap">
            <h3 class="cart-title">Your Wishlist</h3>
            <span class="cart-badge">${items.length} ${items.length === 1 ? 'item' : 'items'}</span>
          </div>
          <button class="cart-close-btn" id="close-wishlist-btn">&times;</button>
        </div>

        <div class="wishlist-body">
          ${items.length === 0 ? `
            <div class="cart-empty-state">
              <div class="cart-empty-icon">❤️</div>
              <h4 class="cart-empty-title">Your Wishlist is Empty</h4>
              <p class="cart-empty-subtitle">Save your favorite accessories to purchase later or monitor price drops.</p>
              <a href="#/collections/all" class="btn btn-primary" id="wishlist-browse-btn">Explore Catalog</a>
            </div>
          ` : `
            <div class="wishlist-items-list">
              ${items.map(item => `
                <div class="wishlist-item" data-id="${item.id}">
                  <a href="#/products/${item.slug}">
                    <img src="${item.image}" alt="${item.name}" class="wishlist-item-img" />
                  </a>
                  <div class="wishlist-item-details">
                    <a href="#/products/${item.slug}" class="wishlist-item-name">${item.name}</a>
                    <div class="wishlist-item-price">${formatPrice(item.price, state.currency)}</div>
                    <div class="wishlist-actions-row">
                      <button class="btn btn-sm btn-primary wishlist-move-btn" data-action="movetocart" data-id="${item.id}">+ Move to Cart</button>
                      <button class="wishlist-remove-btn" data-action="removewish" data-id="${item.id}">Remove</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}
