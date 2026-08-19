import { state } from './state.js';
import { formatPrice } from '../utils/formatters.js';

export class CartDrawer {
  constructor() {
    this.container = document.getElementById('cart-drawer-root');
    this.init();
  }

  init() {
    state.subscribe((currentState, actionType) => {
      if (actionType === 'CART_UPDATED' || actionType === 'CURRENCY_CHANGED' || actionType === 'MODAL_OPENED' || actionType === 'MODAL_CLOSED') {
        this.render();
      }
    });

    this.render();
  }

  render() {
    if (!this.container) return;

    const cart = state.cart;
    const subtotal = state.getCartSubtotal();
    const discount = state.getDiscountAmount();
    const total = state.getCartTotal();
    const count = state.getCartCount();
    const isOpen = state.activeModal === 'cart';

    this.container.innerHTML = `
      <div class="cart-backdrop ${isOpen ? 'active' : ''}" id="cart-backdrop"></div>
      <div class="cart-drawer ${isOpen ? 'active' : ''}" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Cart">
        <!-- Header -->
        <div class="cart-header">
          <div class="cart-title-wrap">
            <h3 class="cart-title">Your Cart</h3>
            <span class="cart-badge">${count} ${count === 1 ? 'item' : 'items'}</span>
          </div>
          <button class="cart-close-btn" id="close-cart-btn" aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Body Items List -->
        <div class="cart-body">
          ${cart.length === 0 ? `
            <div class="cart-empty-state">
              <div class="cart-empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <h4 class="cart-empty-title">Your bag is empty</h4>
              <p class="cart-empty-subtitle">Explore our trending stainless steel accessories & statement shades.</p>
              <button class="btn btn-primary cart-empty-btn" id="cart-continue-shopping">
                Explore Best Sellers
              </button>
            </div>
          ` : `
            <div class="cart-items-list">
              ${cart.map(item => `
                <div class="cart-item" data-id="${item.cartItemId}">
                  <a href="#/products/${item.slug}" class="cart-item-img-link">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img" loading="lazy" />
                  </a>
                  <div class="cart-item-details">
                    <div class="cart-item-top">
                      <a href="#/products/${item.slug}" class="cart-item-name">${item.name}</a>
                      <button class="cart-item-remove-btn" data-action="remove" data-id="${item.cartItemId}" title="Remove item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                    ${item.variant ? `<div class="cart-item-variant">${item.variant.name}: <strong>${item.variant.value}</strong></div>` : ''}
                    <div class="cart-item-bottom">
                      <div class="cart-qty-stepper">
                        <button class="qty-btn qty-minus" data-action="decrease" data-id="${item.cartItemId}" aria-label="Decrease quantity">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-action="increase" data-id="${item.cartItemId}" aria-label="Increase quantity">+</button>
                      </div>
                      <div class="cart-item-price-wrap">
                        ${item.originalPrice ? `<span class="cart-item-old-price">${formatPrice(item.originalPrice * item.quantity, state.currency)}</span>` : ''}
                        <span class="cart-item-price">${formatPrice(item.price * item.quantity, state.currency)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Footer -->
        ${cart.length > 0 ? `
          <div class="cart-footer">
            <!-- Coupon Code Row -->
            <div class="cart-coupon-wrap">
              ${state.coupon ? `
                <div class="cart-active-coupon">
                  <div class="coupon-tag">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                    <span>${state.coupon.code} (-${state.coupon.discountPercent}%)</span>
                  </div>
                  <button class="coupon-remove-btn" id="remove-coupon-btn" title="Remove coupon">&times;</button>
                </div>
              ` : `
                <form class="cart-coupon-form" id="cart-coupon-form">
                  <input type="text" id="coupon-input" placeholder="Promo code (e.g. ZERONE10)" class="coupon-input" />
                  <button type="submit" class="coupon-apply-btn">Apply</button>
                </form>
              `}
            </div>

            <!-- Price Breakdown -->
            <div class="cart-breakdown">
              <div class="cart-breakdown-row">
                <span>Subtotal</span>
                <span>${formatPrice(subtotal, state.currency)}</span>
              </div>
              ${state.coupon ? `
                <div class="cart-breakdown-row discount-row">
                  <span>Discount (${state.coupon.code})</span>
                  <span>-${formatPrice(discount, state.currency)}</span>
                </div>
              ` : ''}
              <div class="cart-breakdown-row">
                <span>Delivery</span>
                <span class="free-shipping-tag">FREE (Nationwide COD)</span>
              </div>
              <div class="cart-breakdown-row total-row">
                <span>Estimated Total</span>
                <span class="cart-total-value">${formatPrice(total, state.currency)}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <button class="btn btn-primary btn-block cart-checkout-btn" id="cart-checkout-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
              <span>Order Cash on Delivery (COD)</span>
            </button>

            <!-- Trust Pills -->
            <div class="cart-trust-badges">
              <span>🛡️ 7-Day Exchange</span>
              <span>⚡ 2-4 Days Dispatch</span>
              <span>💵 Pay on Delivery</span>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const backdrop = document.getElementById('cart-backdrop');
    const closeBtn = document.getElementById('close-cart-btn');
    const continueBtn = document.getElementById('cart-continue-shopping');
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    const couponForm = document.getElementById('cart-coupon-form');
    const removeCouponBtn = document.getElementById('remove-coupon-btn');

    if (backdrop) backdrop.addEventListener('click', () => state.closeModal());
    if (closeBtn) closeBtn.addEventListener('click', () => state.closeModal());
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        state.closeModal();
        window.location.hash = '#/collections/all';
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        state.closeModal();
        state.openModal('checkout');
      });
    }

    if (couponForm) {
      couponForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('coupon-input');
        if (input && input.value) {
          const res = state.applyCoupon(input.value);
          if (!res.success) {
            state.showToast(res.message, 'error');
          }
        }
      });
    }

    if (removeCouponBtn) {
      removeCouponBtn.addEventListener('click', () => state.removeCoupon());
    }

    // Quantity buttons and remove action delegates
    const cartBody = this.container.querySelector('.cart-body');
    if (cartBody) {
      cartBody.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;

        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const item = state.cart.find(i => i.cartItemId === id);
        if (!item) return;

        if (action === 'increase') {
          state.updateCartQuantity(id, item.quantity + 1);
        } else if (action === 'decrease') {
          state.updateCartQuantity(id, item.quantity - 1);
        } else if (action === 'remove') {
          state.removeFromCart(id);
        }
      });
    }
  }
}
