import './styles/main.css';
import { state } from './js/state.js';
import { Router } from './js/router.js';
import { CartDrawer } from './js/cart.js';
import { CheckoutModal } from './js/checkout.js';
import { 
  renderHeader, 
  renderFooter, 
  renderQuickViewModal, 
  renderSearchModal, 
  renderWishlistDrawer 
} from './js/components.js';
import { renderHomePage, initHeroSlider, initCircleCategoriesSlider } from './pages/home.js';
import { renderCatalogPage, initCatalogEvents } from './pages/catalog.js';
import { renderProductDetailPage, initProductDetailEvents } from './pages/pdp.js';
import { renderContactPage, initContactEvents } from './pages/contact.js';
import { renderPolicyPage } from './pages/policies.js';
import { PRODUCTS } from './data/products.js';
import { formatPrice } from './utils/formatters.js';

class App {
  constructor() {
    this.appRoot = document.getElementById('app');
    this.cartDrawer = null;
    this.checkoutModal = null;
    this.init();
  }

  init() {
    // Initial Render of Shell
    this.renderShell();

    // Initialize Global Modals
    this.cartDrawer = new CartDrawer();
    this.checkoutModal = new CheckoutModal();

    // Initialize Routes
    this.initRouter();

    // Bind Global Interactive Events
    this.bindGlobalEvents();

    // Subscribe to State for Header / Shell updates
    state.subscribe((currentState, actionType) => {
      this.updateHeaderBadges();
      if (actionType === 'MODAL_OPENED' || actionType === 'MODAL_CLOSED') {
        this.renderModals();
      }
    });

    this.renderModals();
  }

  renderShell() {
    this.appRoot.innerHTML = `
      <div id="header-root">${renderHeader()}</div>
      <main id="main-content" role="main"></main>
      <div id="footer-root">${renderFooter()}</div>
      
      <!-- Modals and Drawers Roots -->
      <div id="cart-drawer-root"></div>
      <div id="checkout-modal-root"></div>
      <div id="quickview-modal-root"></div>
      <div id="search-modal-root"></div>
      <div id="wishlist-drawer-root"></div>
      <div id="toast-container"></div>
    `;
  }

  renderModals() {
    const qvRoot = document.getElementById('quickview-modal-root');
    const searchRoot = document.getElementById('search-modal-root');
    const wishRoot = document.getElementById('wishlist-drawer-root');

    if (qvRoot) {
      qvRoot.innerHTML = renderQuickViewModal();
      this.attachQuickViewEvents();
    }

    if (searchRoot) {
      searchRoot.innerHTML = renderSearchModal();
      this.attachSearchEvents();
    }

    if (wishRoot) {
      wishRoot.innerHTML = renderWishlistDrawer();
      this.attachWishlistEvents();
    }
  }

  updateHeaderBadges() {
    const cartCountEl = document.querySelector('.cart-count');
    const cartTotalEl = document.querySelector('.cart-btn-total');
    const wishCountEl = document.querySelector('.wishlist-count');

    const cCount = state.getCartCount();
    const wCount = state.wishlist.length;

    if (cartCountEl) {
      cartCountEl.textContent = cCount;
      cartCountEl.classList.toggle('visible', cCount > 0);
    }
    if (cartTotalEl) {
      cartTotalEl.textContent = formatPrice(state.getCartTotal(), state.currency);
    }
    if (wishCountEl) {
      wishCountEl.textContent = wCount;
      wishCountEl.classList.toggle('visible', wCount > 0);
    }
  }

  initRouter() {
    const routes = [
      {
        pattern: '/',
        handler: () => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderHomePage();
            this.initHomeEvents();
          }
        }
      },
      {
        pattern: '/collections/all',
        handler: () => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderCatalogPage({ category: 'all' });
            initCatalogEvents('all');
          }
        }
      },
      {
        pattern: '/collections/:category',
        handler: (params) => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderCatalogPage(params);
            initCatalogEvents(params.category);
          }
        }
      },
      {
        pattern: '/products/:slug',
        handler: (params) => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderProductDetailPage(params);
            const product = PRODUCTS.find(p => p.slug === params.slug) || PRODUCTS[0];
            initProductDetailEvents(product);
          }
        }
      },
      {
        pattern: '/pages/contact',
        handler: () => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderContactPage();
            initContactEvents();
          }
        }
      },
      {
        pattern: '/policies/:policy',
        handler: (params) => {
          const main = document.getElementById('main-content');
          if (main) {
            main.innerHTML = renderPolicyPage(params.policy);
          }
        }
      }
    ];

    new Router(routes);
  }

  initHomeEvents() {
    // Initialize Hero Category Slider
    initHeroSlider();
    // Initialize Animated Circular Categories Carousel
    initCircleCategoriesSlider();

    const featuredProduct = PRODUCTS.find(p => p.isFeaturedSpotlight) || PRODUCTS[0];
    let spotlightVariant = featuredProduct.variants && featuredProduct.variants.length > 0 ? featuredProduct.variants[0] : null;
    let spotlightQty = 1;

    // Spotlight Gallery Thumbnails
    const spotMainImg = document.getElementById('spotlight-main-img');
    const spotThumbs = document.querySelectorAll('.spotlight-thumb');
    spotThumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        spotThumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        if (spotMainImg && thumb.dataset.src) {
          spotMainImg.src = thumb.dataset.src;
        }
      });
    });

    // Spotlight Variant Options
    const spotVariantBtns = document.querySelectorAll('#spotlight-variant-options .variant-pill');
    const spotVariantLabel = document.getElementById('spotlight-variant-label');
    spotVariantBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        spotVariantBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const vVal = btn.dataset.variantValue;
        const vId = btn.dataset.variantId;
        spotlightVariant = { id: vId, value: vVal };
        if (spotVariantLabel) spotVariantLabel.textContent = vVal;
      });
    });

    // Spotlight Quantity Stepper
    const spotQtyVal = document.getElementById('spotlight-qty-val');
    const spotMinus = document.getElementById('spotlight-qty-minus');
    const spotPlus = document.getElementById('spotlight-qty-plus');

    if (spotMinus) {
      spotMinus.addEventListener('click', () => {
        if (spotlightQty > 1) {
          spotlightQty--;
          if (spotQtyVal) spotQtyVal.textContent = spotlightQty;
        }
      });
    }

    if (spotPlus) {
      spotPlus.addEventListener('click', () => {
        spotlightQty++;
        if (spotQtyVal) spotQtyVal.textContent = spotlightQty;
      });
    }

    // Spotlight Add to Cart
    const spotAddBtn = document.getElementById('spotlight-add-to-cart');
    if (spotAddBtn) {
      spotAddBtn.addEventListener('click', () => {
        state.addToCart(featuredProduct, spotlightVariant, spotlightQty, true);
      });
    }

    // Spotlight Instant COD Buy
    const spotInstantBtn = document.getElementById('spotlight-instant-cod');
    if (spotInstantBtn) {
      spotInstantBtn.addEventListener('click', () => {
        state.addToCart(featuredProduct, spotlightVariant, spotlightQty, false);
        state.openModal('checkout');
      });
    }

    // Home Newsletter Form
    const newsForm = document.getElementById('home-newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.showToast('🎉 You have unlocked 10% OFF! Use code ZERONE10 at checkout.', 'success');
        newsForm.reset();
      });
    }
  }

  bindGlobalEvents() {
    // Header & Mobile Nav Toggle
    document.addEventListener('click', (e) => {
      // Open Cart
      if (e.target.closest('#open-cart-btn')) {
        state.openModal('cart');
      }

      // Open Wishlist
      if (e.target.closest('#open-wishlist-btn')) {
        state.openModal('wishlist');
      }

      // Open Search
      if (e.target.closest('#open-search-btn')) {
        state.openModal('search');
      }

      // Mobile Menu Toggle
      if (e.target.closest('#mobile-menu-toggle')) {
        const drawer = document.getElementById('mobile-nav-drawer');
        if (drawer) drawer.classList.add('active');
      }

      // Mobile Menu Close
      if (e.target.closest('#mobile-nav-close')) {
        const drawer = document.getElementById('mobile-nav-drawer');
        if (drawer) drawer.classList.remove('active');
      }

      // Quick View Action
      const qvBtn = e.target.closest('[data-action="quickview"]');
      if (qvBtn) {
        const pId = qvBtn.dataset.id;
        const product = PRODUCTS.find(p => p.id === pId);
        if (product) {
          state.openModal('quickview', product);
        }
      }

      // Quick Add Action
      const qaBtn = e.target.closest('[data-action="quickadd"]');
      if (qaBtn) {
        const pId = qaBtn.dataset.id;
        const product = PRODUCTS.find(p => p.id === pId);
        if (product) {
          state.addToCart(product, null, 1, true);
        }
      }

      // Wishlist Heart Toggle Action
      const wishBtn = e.target.closest('[data-action="wishlist"]');
      if (wishBtn) {
        const pId = wishBtn.dataset.id;
        const product = PRODUCTS.find(p => p.id === pId);
        if (product) {
          state.toggleWishlist(product);
          const active = state.isInWishlist(product.id);
          wishBtn.classList.toggle('active', active);
          const svg = wishBtn.querySelector('svg');
          if (svg) {
            svg.setAttribute('fill', active ? '#ef4444' : 'none');
            svg.setAttribute('stroke', active ? '#ef4444' : 'currentColor');
          }
        }
      }
    });

    // Footer Newsletter
    const footerNews = document.getElementById('footer-newsletter-form');
    if (footerNews) {
      footerNews.addEventListener('submit', (e) => {
        e.preventDefault();
        state.showToast('Welcome to the VIP club! 10% code: ZERONE10', 'success');
        footerNews.reset();
      });
    }

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeModal) {
        state.closeModal();
      }
    });
  }

  attachQuickViewEvents() {
    const backdrop = document.getElementById('qv-backdrop');
    const closeBtn = document.getElementById('close-qv-btn');
    const product = state.quickViewProduct;

    if (!product) return;

    let selectedVariant = product.variants && product.variants.length > 0 ? product.variants[0] : null;
    let qty = 1;

    if (backdrop) backdrop.addEventListener('click', () => state.closeModal());
    if (closeBtn) closeBtn.addEventListener('click', () => state.closeModal());

    // Gallery Switch
    const mainImg = document.getElementById('qv-main-img');
    const thumbs = document.querySelectorAll('.qv-thumb');
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        if (mainImg) mainImg.src = thumb.dataset.src;
      });
    });

    // Variants
    const vBtns = document.querySelectorAll('.qv-variants .variant-pill');
    const vLabel = document.getElementById('qv-variant-selected');
    vBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        vBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedVariant = {
          id: btn.dataset.variantId,
          name: btn.dataset.variantName,
          value: btn.dataset.variantValue
        };
        if (vLabel) vLabel.textContent = selectedVariant.value;
      });
    });

    // Quantity
    const qtyVal = document.getElementById('qv-qty-val');
    const minus = document.getElementById('qv-qty-minus');
    const plus = document.getElementById('qv-qty-plus');

    if (minus) minus.addEventListener('click', () => { if (qty > 1) { qty--; qtyVal.textContent = qty; } });
    if (plus) plus.addEventListener('click', () => { qty++; qtyVal.textContent = qty; });

    // Add to Cart
    const addBtn = document.getElementById('qv-add-to-cart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        state.addToCart(product, selectedVariant, qty, true);
        state.closeModal();
      });
    }
  }

  attachSearchEvents() {
    const backdrop = document.getElementById('search-backdrop');
    const closeBtn = document.getElementById('search-close-btn');
    const clearBtn = document.getElementById('search-clear-btn');
    const input = document.getElementById('live-search-input');
    const resultsArea = document.getElementById('search-results-area');
    const tags = document.querySelectorAll('.search-tag-pill');

    if (backdrop) backdrop.addEventListener('click', () => state.closeModal());
    if (closeBtn) closeBtn.addEventListener('click', () => state.closeModal());

    if (clearBtn && input) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        if (state.activeModal === 'search') {
          input.focus();
        }
        if (resultsArea) {
          resultsArea.innerHTML = `<div class="search-placeholder-msg"><p>Type keywords to search our entire inventory in real time...</p></div>`;
        }
      });
    }

    const performSearch = (query) => {
      const q = (query || '').trim().toLowerCase();
      if (!q) {
        resultsArea.innerHTML = `<div class="search-placeholder-msg"><p>Type keywords to search our entire inventory in real time...</p></div>`;
        return;
      }

      const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.features.some(f => f.toLowerCase().includes(q))
      );

      if (matches.length === 0) {
        resultsArea.innerHTML = `
          <div class="search-placeholder-msg">
            <p>No accessories found matching "<strong>${query}</strong>". Try searching for <em>sunglasses</em>, <em>cuban chain</em>, or <em>signet ring</em>.</p>
          </div>
        `;
      } else {
        resultsArea.innerHTML = `
          <div class="search-results-grid">
            ${matches.map(p => `
              <a href="#/products/${p.slug}" class="search-result-item" data-action="close-search">
                <img src="${p.images[0]}" alt="${p.name}" />
                <div class="info">
                  <span class="title">${p.name}</span>
                  <span class="price">${formatPrice(p.price, state.currency)}</span>
                </div>
              </a>
            `).join('')}
          </div>
        `;

        resultsArea.querySelectorAll('[data-action="close-search"]').forEach(item => {
          item.addEventListener('click', () => {
            if (input) input.blur();
            state.closeModal();
          });
        });
      }
    };

    if (input) {
      input.addEventListener('input', (e) => performSearch(e.target.value));
      // Only focus if the search modal is actively open
      if (state.activeModal === 'search') {
        setTimeout(() => {
          if (state.activeModal === 'search') {
            input.focus();
          }
        }, 150);
      }
    }

    tags.forEach(tag => {
      tag.addEventListener('click', () => {
        const query = tag.dataset.query;
        if (input) {
          input.value = query;
          performSearch(query);
        }
      });
    });
  }

  attachWishlistEvents() {
    const backdrop = document.getElementById('wishlist-backdrop');
    const closeBtn = document.getElementById('close-wishlist-btn');
    const browseBtn = document.getElementById('wishlist-browse-btn');

    if (backdrop) backdrop.addEventListener('click', () => state.closeModal());
    if (closeBtn) closeBtn.addEventListener('click', () => state.closeModal());
    if (browseBtn) browseBtn.addEventListener('click', () => state.closeModal());

    const wishRoot = document.getElementById('wishlist-drawer-root');
    if (wishRoot) {
      wishRoot.addEventListener('click', (e) => {
        // Move to cart
        const moveBtn = e.target.closest('[data-action="movetocart"]');
        if (moveBtn) {
          const id = moveBtn.dataset.id;
          const product = PRODUCTS.find(p => p.id === id);
          if (product) {
            state.addToCart(product, null, 1, true);
            state.toggleWishlist(product);
          }
        }

        // Remove from wishlist
        const remBtn = e.target.closest('[data-action="removewish"]');
        if (remBtn) {
          const id = remBtn.dataset.id;
          const product = PRODUCTS.find(p => p.id === id);
          if (product) {
            state.toggleWishlist(product);
          }
        }
      });
    }
  }
}

// Bootstrap Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
