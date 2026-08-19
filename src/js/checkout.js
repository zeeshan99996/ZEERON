import { state } from './state.js';
import { formatPrice, generateOrderId } from '../utils/formatters.js';
import { storage } from '../utils/storage.js';

export class CheckoutModal {
  constructor() {
    this.container = document.getElementById('checkout-modal-root');
    this.currentStep = 'form'; // 'form' | 'success'
    this.lastOrder = null;
    this.isSubmitting = false;
    this.init();
  }

  init() {
    state.subscribe((currentState, actionType) => {
      if (actionType === 'MODAL_OPENED' && currentState.activeModal === 'checkout') {
        this.currentStep = 'form';
        this.render();
      } else if (actionType === 'MODAL_CLOSED') {
        this.render();
      } else if (currentState.activeModal === 'checkout' && (actionType === 'CART_UPDATED' || actionType === 'CURRENCY_CHANGED')) {
        this.render();
      }
    });

    this.render();
  }

  render() {
    if (!this.container) return;

    const isOpen = state.activeModal === 'checkout';
    const cart = state.cart;
    const subtotal = state.getCartSubtotal();
    const discount = state.getDiscountAmount();
    const total = state.getCartTotal();

    this.container.innerHTML = `
      <div class="modal-backdrop ${isOpen ? 'active' : ''}" id="checkout-backdrop"></div>
      <div class="checkout-modal ${isOpen ? 'active' : ''}" id="checkout-modal" role="dialog" aria-modal="true" aria-label="Cash on Delivery Checkout">
        <button class="modal-close-btn" id="close-checkout-btn" aria-label="Close checkout">&times;</button>

        ${this.currentStep === 'form' ? `
          <div class="checkout-header">
            <div class="checkout-brand-bar">
              <span class="checkout-step-badge">Instant Checkout</span>
              <h2 class="checkout-title">Cash on Delivery (COD)</h2>
            </div>
            <p class="checkout-subtitle">Enter your delivery address below. Pay the courier in cash when your parcel arrives.</p>
          </div>

          <div class="checkout-content-grid">
            <!-- Form Side -->
            <div class="checkout-form-col">
              <form id="cod-checkout-form" class="checkout-form">
                <div class="form-section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  <span>1. Contact & Customer Details</span>
                </div>

                <div class="form-group">
                  <label for="checkout-name" class="form-label">Full Name <span class="required">*</span></label>
                  <input type="text" id="checkout-name" required placeholder="e.g. Muhammad Ali" class="form-input" />
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-phone" class="form-label">Phone Number (Active for SMS) <span class="required">*</span></label>
                    <input type="tel" id="checkout-phone" required placeholder="0300 1234567" pattern="[0-9+ -]{10,15}" class="form-input" />
                  </div>
                  <div class="form-group">
                    <label for="checkout-email" class="form-label">Email (Optional)</label>
                    <input type="email" id="checkout-email" placeholder="ali@example.com" class="form-input" />
                  </div>
                </div>

                <div class="form-section-title" style="margin-top: 1.25rem;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>2. Delivery Address</span>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="checkout-city" class="form-label">City <span class="required">*</span></label>
                    <select id="checkout-city" required class="form-select">
                      <option value="">Select City...</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Abbottabad">Abbottabad</option>
                      <option value="Other">Other City / District</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="checkout-area" class="form-label">Area / Sector / Landmark</label>
                    <input type="text" id="checkout-area" placeholder="e.g. DHA Phase 5 / Gulberg" class="form-input" />
                  </div>
                </div>

                <div class="form-group">
                  <label for="checkout-address" class="form-label">Full Street Address (House/Flat #) <span class="required">*</span></label>
                  <textarea id="checkout-address" required rows="2" placeholder="House #, Street #, Near landmark, Full details" class="form-textarea"></textarea>
                </div>

                <div class="form-group">
                  <label for="checkout-notes" class="form-label">Special Delivery Note (Optional)</label>
                  <input type="text" id="checkout-notes" placeholder="e.g. Please call before arriving or deliver after 2 PM" class="form-input" />
                </div>

                <!-- Payment Option Pill -->
                <div class="payment-method-box">
                  <div class="payment-radio-head">
                    <input type="radio" id="pay-cod" name="payment" checked />
                    <label for="pay-cod" class="payment-radio-label">
                      <strong>💵 Cash on Delivery (COD)</strong>
                      <span class="badge badge-success">No Prepayment Required</span>
                    </label>
                  </div>
                  <p class="payment-desc">Pay in cash directly to the TCS/Leopards courier rider when your package is handed over.</p>
                </div>

                <button type="submit" class="btn btn-primary btn-block checkout-submit-btn" id="confirm-order-btn" ${this.isSubmitting ? 'disabled' : ''}>
                  ${this.isSubmitting ? `
                    <span class="btn-spinner"></span>
                    <span>Processing Order...</span>
                  ` : `
                    <span>Confirm Order (Pay ${formatPrice(total, state.currency)} on Delivery)</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  `}
                </button>
              </form>
            </div>

            <!-- Summary Side -->
            <div class="checkout-summary-col">
              <div class="checkout-summary-card">
                <h4 class="summary-card-title">Order Summary (${cart.reduce((s, i) => s + i.quantity, 0)} Items)</h4>
                <div class="summary-items-list">
                  ${cart.map(item => `
                    <div class="summary-item">
                      <div class="summary-item-img-wrap">
                        <img src="${item.image}" alt="${item.name}" class="summary-item-img" />
                        <span class="summary-item-qty">${item.quantity}</span>
                      </div>
                      <div class="summary-item-info">
                        <div class="summary-item-name">${item.name}</div>
                        ${item.variant ? `<div class="summary-item-variant">${item.variant.value}</div>` : ''}
                      </div>
                      <div class="summary-item-price">${formatPrice(item.price * item.quantity, state.currency)}</div>
                    </div>
                  `).join('')}
                </div>

                <div class="summary-pricing-breakdown">
                  <div class="pricing-line">
                    <span>Subtotal</span>
                    <span>${formatPrice(subtotal, state.currency)}</span>
                  </div>
                  ${state.coupon ? `
                    <div class="pricing-line discount">
                      <span>Promo Discount (${state.coupon.code})</span>
                      <span>-${formatPrice(discount, state.currency)}</span>
                    </div>
                  ` : ''}
                  <div class="pricing-line">
                    <span>Nationwide Shipping</span>
                    <span class="free-tag">FREE</span>
                  </div>
                  <div class="pricing-line total-highlight">
                    <span>Total Cash to Pay</span>
                    <span class="total-amount">${formatPrice(total, state.currency)}</span>
                  </div>
                </div>

                <div class="checkout-guarantee-box">
                  <div class="guarantee-item">
                    <span class="g-icon">📦</span>
                    <div>
                      <strong>Free Luxury Gift Packaging</strong>
                      <p>Includes micro-fiber cloth & custom pouch</p>
                    </div>
                  </div>
                  <div class="guarantee-item">
                    <span class="g-icon">🔄</span>
                    <div>
                      <strong>7-Day Free Size Exchange</strong>
                      <p>Hassle-free doorstep swap if size does not fit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ` : `
          <!-- Success Confirmation Screen -->
          <div class="checkout-success-view">
            <div class="success-icon-wrap">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 class="success-title">Order Confirmed!</h2>
            <p class="success-subtitle">Thank you for shopping with <strong>ZERONE</strong>. Your order is being packed and prepared for priority dispatch.</p>

            <div class="success-order-box">
              <div class="success-row">
                <span class="label">Order Tracking ID</span>
                <span class="val highlight">${this.lastOrder ? this.lastOrder.id : 'ZER-98241'}</span>
              </div>
              <div class="success-row">
                <span class="label">Payment Method</span>
                <span class="val">Cash on Delivery (COD)</span>
              </div>
              <div class="success-row">
                <span class="label">Total Amount to Pay</span>
                <span class="val price">${this.lastOrder ? formatPrice(this.lastOrder.total, state.currency) : ''}</span>
              </div>
              <div class="success-row">
                <span class="label">Estimated Delivery</span>
                <span class="val">2 to 4 Business Days</span>
              </div>
              <div class="success-row">
                <span class="label">Shipping To</span>
                <span class="val address">${this.lastOrder ? `${this.lastOrder.customer.name}, ${this.lastOrder.customer.city}` : ''}</span>
              </div>
            </div>

            <div class="success-note">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>We have sent an SMS confirmation to <strong>${this.lastOrder ? this.lastOrder.customer.phone : ''}</strong>. Our dispatch team may contact you to confirm delivery timings.</span>
            </div>

            <div class="success-actions">
              <button class="btn btn-primary" id="success-continue-btn">Continue Shopping</button>
              <a href="https://wa.me/923000000000?text=Hi%20ZERONE,%20I%20just%20placed%20order%20${this.lastOrder ? this.lastOrder.id : ''}" target="_blank" class="btn btn-outline whatsapp-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                <span>WhatsApp Live Support</span>
              </a>
            </div>
          </div>
        `}
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const backdrop = document.getElementById('checkout-backdrop');
    const closeBtn = document.getElementById('close-checkout-btn');
    const form = document.getElementById('cod-checkout-form');
    const successContinue = document.getElementById('success-continue-btn');

    if (backdrop) backdrop.addEventListener('click', () => state.closeModal());
    if (closeBtn) closeBtn.addEventListener('click', () => state.closeModal());

    if (successContinue) {
      successContinue.addEventListener('click', () => {
        state.closeModal();
        window.location.hash = '#/collections/all';
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleOrderSubmission();
      });
    }
  }

  handleOrderSubmission() {
    const name = document.getElementById('checkout-name')?.value.trim();
    const phone = document.getElementById('checkout-phone')?.value.trim();
    const email = document.getElementById('checkout-email')?.value.trim() || '';
    const city = document.getElementById('checkout-city')?.value.trim();
    const area = document.getElementById('checkout-area')?.value.trim() || '';
    const address = document.getElementById('checkout-address')?.value.trim();
    const notes = document.getElementById('checkout-notes')?.value.trim() || '';

    if (!name || !phone || !city || !address) {
      state.showToast('Please fill all required delivery fields.', 'error');
      return;
    }

    this.isSubmitting = true;
    this.render();

    // Simulate order placement
    setTimeout(() => {
      const orderId = generateOrderId();
      const orderData = {
        id: orderId,
        date: new Date().toISOString(),
        items: [...state.cart],
        subtotal: state.getCartSubtotal(),
        discount: state.getDiscountAmount(),
        total: state.getCartTotal(),
        coupon: state.coupon ? state.coupon.code : null,
        paymentMethod: 'Cash on Delivery (COD)',
        customer: {
          name,
          phone,
          email,
          city,
          area,
          address,
          notes
        }
      };

      // Save order in history
      storage.saveOrder(orderData);
      this.lastOrder = orderData;
      this.isSubmitting = false;
      this.currentStep = 'success';

      // Clear the active cart
      state.clearCart();
      this.render();
      state.showToast(`🎉 Order ${orderId} placed successfully!`, 'success');
    }, 900);
  }
}
