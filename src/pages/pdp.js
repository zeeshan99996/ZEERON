import { state } from '../js/state.js';
import { formatPrice } from '../utils/formatters.js';
import { PRODUCTS } from '../data/products.js';
import { renderProductCard } from '../js/components.js';

export function renderProductDetailPage(params = {}) {
  const slug = params.slug;
  const product = PRODUCTS.find(p => p.slug === slug) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallbackRelated = relatedProducts.length > 0 ? relatedProducts : PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  const isWishlisted = state.isInWishlist(product.id);
  const defaultVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;

  return `
    <div class="page pdp-page" data-product-id="${product.id}">
      <!-- PDP Breadcrumbs -->
      <div class="container pdp-breadcrumb-wrap">
        <div class="catalog-breadcrumb">
          <a href="#/">Home</a>
          <span class="sep">/</span>
          <a href="#/collections/all">Collections</a>
          <span class="sep">/</span>
          <a href="#/collections/${product.category}">${product.categoryName}</a>
          <span class="sep">/</span>
          <span class="current">${product.name}</span>
        </div>
      </div>

      <!-- Main Product Grid -->
      <div class="container pdp-main-container">
        <div class="pdp-layout-grid">
          <!-- Left: Image Gallery -->
          <div class="pdp-gallery-col">
            <div class="pdp-main-image-wrap">
              <div class="pdp-badges">
                ${product.badge ? `<span class="badge badge-sale">${product.badge}</span>` : ''}
                ${product.isBestSeller ? `<span class="badge badge-bestseller">BESTSELLER</span>` : ''}
              </div>

              <img src="${product.images[0]}" alt="${product.name}" id="pdp-active-img" class="pdp-active-img" />
            </div>

            <!-- Thumbnails Strip -->
            <div class="pdp-thumbnails-strip">
              ${product.images.map((img, idx) => `
                <button class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}" data-img-src="${img}" aria-label="View photo ${idx+1}">
                  <img src="${img}" alt="${product.name} thumbnail ${idx+1}" />
                </button>
              `).join('')}
            </div>

            <!-- Visual Trust Callout -->
            <div class="pdp-gallery-trust">
              <div class="pg-trust-item">
                <span class="icon">💎</span>
                <span>Original ZERONE Packaging</span>
              </div>
              <div class="pg-trust-item">
                <span class="icon">📷</span>
                <span>100% Real Product Shots</span>
              </div>
            </div>
          </div>

          <!-- Right: Product Information & Purchase Form -->
          <div class="pdp-info-col">
            <div class="pdp-category-tag">${product.categoryName}</div>
            <h1 class="pdp-title">${product.name}</h1>

            <!-- Ratings and Live Urgency -->
            <div class="pdp-rating-row">
              <div class="rating-stars">${'★'.repeat(Math.floor(product.rating))}</div>
              <span class="rating-number">${product.rating}</span>
              <a href="#reviews-section" class="rating-link">(${product.reviewCount} customer reviews)</a>
              <span class="stock-status-pill">✓ In Stock &bull; Dispatches Today</span>
            </div>

            <!-- Pricing Box -->
            <div class="pdp-price-box">
              <div class="price-main-line">
                <span class="pdp-current-price" id="pdp-price-display">${formatPrice(product.price, state.currency)}</span>
                ${product.originalPrice ? `
                  <span class="pdp-strikethrough-price">${formatPrice(product.originalPrice, state.currency)}</span>
                  <span class="pdp-savings-badge">Save ${product.discountPercent}% OFF</span>
                ` : ''}
              </div>
              <div class="pdp-tax-cod-tag">
                <span>Inclusive of all taxes &bull; <strong>Free Delivery Nationwide</strong></span>
              </div>
            </div>

            <!-- Short Description -->
            <p class="pdp-short-desc">${product.shortDescription}</p>

            <!-- Product Variants (Color, Size, Finish) -->
            ${product.variants && product.variants.length > 0 ? `
              <div class="pdp-variants-wrapper">
                <div class="variant-header-row">
                  <span class="variant-label-title">${product.variants[0].name}:</span>
                  <strong class="variant-selected-value" id="pdp-selected-variant-label">${product.variants[0].value}</strong>
                </div>
                <div class="pdp-variant-pills" id="pdp-variant-group">
                  ${product.variants.map((v, i) => `
                    <button class="variant-pill-option ${i === 0 ? 'active' : ''}" 
                            data-variant-id="${v.id}" 
                            data-variant-name="${v.name}" 
                            data-variant-value="${v.value}">
                      ${v.value}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Quantity Selector & Action Buttons -->
            <div class="pdp-purchase-actions">
              <div class="pdp-quantity-wrap">
                <label for="pdp-qty-val" class="sr-only">Quantity</label>
                <div class="qty-stepper-lg">
                  <button class="qty-lg-btn" id="pdp-qty-minus" aria-label="Decrease quantity">-</button>
                  <span class="qty-lg-val" id="pdp-qty-val">1</span>
                  <button class="qty-lg-btn" id="pdp-qty-plus" aria-label="Increase quantity">+</button>
                </div>
              </div>

              <div class="pdp-btn-group">
                <button class="btn btn-primary btn-lg pdp-add-cart-btn" id="pdp-add-to-cart-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                  <span>Add to Cart</span>
                </button>

                <button class="btn btn-dark btn-lg pdp-instant-buy-btn" id="pdp-instant-buy-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                  <span>Order with Cash on Delivery (COD)</span>
                </button>
              </div>
            </div>

            <!-- Value Proposition Badges -->
            <div class="pdp-value-props">
              <div class="vp-box">
                <span class="vp-icon">🚚</span>
                <div>
                  <strong>Free Express Delivery</strong>
                  <p>2-4 business days across Pakistan</p>
                </div>
              </div>
              <div class="vp-box">
                <span class="vp-icon">💵</span>
                <div>
                  <strong>Cash on Delivery (COD)</strong>
                  <p>Pay cash when package reaches your door</p>
                </div>
              </div>
              <div class="vp-box">
                <span class="vp-icon">🔄</span>
                <div>
                  <strong>7-Day Free Exchange</strong>
                  <p>Hassle-free size or design replacement</p>
                </div>
              </div>
            </div>

            <!-- Accordion Details -->
            <div class="pdp-accordions">
              <!-- Item 1: Full Description -->
              <div class="accordion-item open" id="acc-desc">
                <button class="accordion-header" aria-expanded="true">
                  <span>Product Details &amp; Craftsmanship</span>
                  <span class="accordion-icon">&minus;</span>
                </button>
                <div class="accordion-content">
                  <p>${product.fullDescription}</p>
                  <ul class="pdp-features-bullets">
                    ${product.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <!-- Item 2: Technical Specifications -->
              <div class="accordion-item" id="acc-specs">
                <button class="accordion-header" aria-expanded="false">
                  <span>Materials &amp; Dimensions</span>
                  <span class="accordion-icon">+</span>
                </button>
                <div class="accordion-content">
                  <table class="specs-table">
                    <tbody>
                      ${Object.entries(product.specifications).map(([key, value]) => `
                        <tr>
                          <th>${key}</th>
                          <td>${value}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Item 3: Shipping & Exchange Policy -->
              <div class="accordion-item" id="acc-shipping">
                <button class="accordion-header" aria-expanded="false">
                  <span>Free Delivery &amp; 7-Day Exchange</span>
                  <span class="accordion-icon">+</span>
                </button>
                <div class="accordion-content">
                  <p><strong>Shipping:</strong> We dispatch all orders within 24 hours. Transit times are 2-3 days for Karachi, Lahore, and Islamabad, and 3-5 days nationwide.</p>
                  <p><strong>Exchanges:</strong> If your ring or chain size does not fit, message our WhatsApp support (+92 300 0000000) within 7 days for a free swap.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Customer Reviews & Rating Breakdown Section -->
      <section class="section pdp-reviews-section" id="reviews-section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-subtitle">Verified Customer Feedback</span>
              <h2 class="section-title">Reviews for ${product.name}</h2>
            </div>
          </div>

          <div class="reviews-breakdown-grid">
            <div class="rating-overview-card">
              <div class="big-score">${product.rating}</div>
              <div class="big-stars">${'★'.repeat(Math.floor(product.rating))}</div>
              <div class="total-reviews-count">Based on ${product.reviewCount} verified orders</div>
              <div class="score-bars-list">
                <div class="score-bar-row">
                  <span>5 ★</span>
                  <div class="bar-bg"><div class="bar-fill" style="width: 90%;"></div></div>
                  <span>90%</span>
                </div>
                <div class="score-bar-row">
                  <span>4 ★</span>
                  <div class="bar-bg"><div class="bar-fill" style="width: 8%;"></div></div>
                  <span>8%</span>
                </div>
                <div class="score-bar-row">
                  <span>3 ★</span>
                  <div class="bar-bg"><div class="bar-fill" style="width: 2%;"></div></div>
                  <span>2%</span>
                </div>
              </div>
            </div>

            <!-- Reviews List -->
            <div class="reviews-comments-col">
              <div class="comments-list">
                ${product.reviews.map(rev => `
                  <div class="comment-item">
                    <div class="comment-header">
                      <div class="author-info">
                        <strong>${rev.author}</strong>
                        ${rev.verified ? `<span class="verified-badge">✓ Verified Buyer</span>` : ''}
                      </div>
                      <span class="comment-date">${rev.date}</span>
                    </div>
                    <div class="comment-stars">${'★'.repeat(rev.rating)}</div>
                    <p class="comment-text">"${rev.comment}"</p>
                  </div>
                `).join('')}
              </div>

              <!-- Write a Review Box -->
              <div class="add-review-box">
                <h4>Write a Customer Review</h4>
                <form id="write-review-form" class="review-form">
                  <div class="form-row">
                    <input type="text" placeholder="Your Name" required class="form-input" id="rev-name" />
                    <select class="form-select" id="rev-rating">
                      <option value="5">★★★★★ (5 Stars)</option>
                      <option value="4">★★★★☆ (4 Stars)</option>
                      <option value="3">★★★☆☆ (3 Stars)</option>
                    </select>
                  </div>
                  <textarea placeholder="Share your thoughts on the quality, sizing, and delivery..." required rows="3" class="form-textarea" id="rev-comment"></textarea>
                  <button type="submit" class="btn btn-secondary btn-sm">Submit Review</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Products Row -->
      <section class="section related-products-section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-subtitle">Complete The Look</span>
              <h2 class="section-title">You May Also Like</h2>
            </div>
            <a href="#/collections/${product.category}" class="section-link">View More in ${product.categoryName} &rarr;</a>
          </div>

          <div class="product-grid">
            ${fallbackRelated.map(p => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- Sticky Mobile Add to Cart Bar -->
      <div class="mobile-sticky-pdp-bar" id="mobile-sticky-pdp-bar">
        <div class="sticky-pdp-content">
          <img src="${product.images[0]}" alt="${product.name}" class="sticky-pdp-img" />
          <div class="sticky-pdp-info">
            <span class="sticky-pdp-title">${product.name}</span>
            <span class="sticky-pdp-price">${formatPrice(product.price, state.currency)}</span>
          </div>
        </div>
        <button class="btn btn-primary sticky-pdp-btn" id="sticky-pdp-add-btn">
          <span>+ Add to Cart</span>
        </button>
      </div>
    </div>
  `;
}

export function initProductDetailEvents(product) {
  let selectedVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;
  let quantity = 1;

  // Sticky Mobile Add to Cart Button
  const stickyBtn = document.getElementById('sticky-pdp-add-btn');
  if (stickyBtn) {
    stickyBtn.addEventListener('click', () => {
      state.addToCart(product, selectedVariant, quantity, true);
    });
  }

  // Image Thumbnail Switching
  const mainImg = document.getElementById('pdp-active-img');
  const thumbs = document.querySelectorAll('.pdp-thumb-btn');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const src = thumb.dataset.imgSrc;
      if (mainImg && src) {
        mainImg.src = src;
      }
    });
  });

  // Variant Selection
  const variantBtns = document.querySelectorAll('#pdp-variant-group .variant-pill-option');
  const variantLabel = document.getElementById('pdp-selected-variant-label');

  variantBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      variantBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const vName = btn.dataset.variantName;
      const vVal = btn.dataset.variantValue;
      const vId = btn.dataset.variantId;

      selectedVariant = { id: vId, name: vName, value: vVal };
      if (variantLabel) {
        variantLabel.textContent = vVal;
      }
    });
  });

  // Quantity Stepper
  const qtyValEl = document.getElementById('pdp-qty-val');
  const minusBtn = document.getElementById('pdp-qty-minus');
  const plusBtn = document.getElementById('pdp-qty-plus');

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        if (qtyValEl) qtyValEl.textContent = quantity;
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      quantity++;
      if (qtyValEl) qtyValEl.textContent = quantity;
    });
  }

  // Add to Cart
  const addCartBtn = document.getElementById('pdp-add-to-cart-btn');
  if (addCartBtn) {
    addCartBtn.addEventListener('click', () => {
      state.addToCart(product, selectedVariant, quantity, true);
    });
  }

  // Instant Buy with COD
  const instantBuyBtn = document.getElementById('pdp-instant-buy-btn');
  if (instantBuyBtn) {
    instantBuyBtn.addEventListener('click', () => {
      state.addToCart(product, selectedVariant, quantity, false);
      state.openModal('checkout');
    });
  }

  // Wishlist toggle
  const wishBtn = document.getElementById('pdp-wishlist-btn');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      state.toggleWishlist(product);
      const active = state.isInWishlist(product.id);
      wishBtn.classList.toggle('active', active);
      const svg = wishBtn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', active ? '#ef4444' : 'none');
        svg.setAttribute('stroke', active ? '#ef4444' : 'currentColor');
      }
    });
  }

  // Accordion Logic
  const accordions = document.querySelectorAll('.accordion-item');
  accordions.forEach(acc => {
    const header = acc.querySelector('.accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = acc.classList.contains('open');
        acc.classList.toggle('open', !isOpen);
        header.setAttribute('aria-expanded', !isOpen);
        const icon = header.querySelector('.accordion-icon');
        if (icon) {
          icon.textContent = !isOpen ? '−' : '+';
        }
      });
    }
  });

  // Review Form Submit
  const reviewForm = document.getElementById('write-review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rev-name')?.value;
      state.showToast(`Thank you, ${name || 'customer'}! Your review has been submitted.`, 'success');
      reviewForm.reset();
    });
  }
}
