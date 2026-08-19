import { storage } from '../utils/storage.js';
import { PRODUCTS } from '../data/products.js';

class StoreState {
  constructor() {
    this.cart = storage.getCart();
    this.wishlist = storage.getWishlist();
    this.currency = 'PKR';
    this.currentRoute = '/';
    this.routeParams = {};
    this.coupon = null; // { code: 'ZERONE10', discountPercent: 10 }
    this.activeModal = null; // 'cart', 'checkout', 'quickview', 'search', 'wishlist'
    this.quickViewProduct = null;
    this.subscribers = [];
  }

  subscribe(listener) {
    this.subscribers.push(listener);
    return () => {
      this.subscribers = this.subscribers.filter(l => l !== listener);
    };
  }

  notify(actionType, payload) {
    this.subscribers.forEach(listener => {
      try {
        listener(this, actionType, payload);
      } catch (err) {
        console.error('State subscriber error:', err);
      }
    });
  }

  // --- Cart Actions ---
  addToCart(product, variant = null, quantity = 1, openDrawer = true) {
    const selectedVariant = variant || (product.variants && product.variants.length > 0 ? product.variants[0] : null);
    const cartItemId = `${product.id}-${selectedVariant ? selectedVariant.id || selectedVariant.value : 'default'}`;

    const existingIndex = this.cart.findIndex(item => item.cartItemId === cartItemId);
    
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        cartItemId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images && product.images[0] ? product.images[0] : '',
        variant: selectedVariant,
        quantity: quantity
      });
    }

    storage.setCart(this.cart);
    this.notify('CART_UPDATED', { product, quantity });

    this.showToast(`Added to cart: ${product.name}`, 'success');

    if (openDrawer) {
      this.openModal('cart');
    }
  }

  updateCartQuantity(cartItemId, newQty) {
    if (newQty <= 0) {
      this.removeFromCart(cartItemId);
      return;
    }

    const item = this.cart.find(i => i.cartItemId === cartItemId);
    if (item) {
      item.quantity = newQty;
      storage.setCart(this.cart);
      this.notify('CART_UPDATED', { cartItemId, newQty });
    }
  }

  removeFromCart(cartItemId) {
    const item = this.cart.find(i => i.cartItemId === cartItemId);
    this.cart = this.cart.filter(i => i.cartItemId !== cartItemId);
    storage.setCart(this.cart);
    this.notify('CART_UPDATED', { cartItemId });
    if (item) {
      this.showToast(`Removed from cart: ${item.name}`, 'info');
    }
  }

  clearCart() {
    this.cart = [];
    this.coupon = null;
    storage.setCart(this.cart);
    this.notify('CART_UPDATED', {});
  }

  getCartSubtotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getDiscountAmount() {
    if (!this.coupon) return 0;
    const subtotal = this.getCartSubtotal();
    return Math.round((subtotal * this.coupon.discountPercent) / 100);
  }

  getCartTotal() {
    const subtotal = this.getCartSubtotal();
    const discount = this.getDiscountAmount();
    return Math.max(0, subtotal - discount);
  }

  applyCoupon(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (cleanCode === 'ZERONE10' || cleanCode === 'SALE10' || cleanCode === 'COD10') {
      this.coupon = { code: cleanCode, discountPercent: 10 };
      this.notify('CART_UPDATED', { coupon: this.coupon });
      this.showToast(`Promo code ${cleanCode} applied! 10% discount added.`, 'success');
      return { success: true, message: '10% discount applied successfully!' };
    } else if (cleanCode === 'SAVE20' || cleanCode === 'ZERONE20') {
      this.coupon = { code: cleanCode, discountPercent: 20 };
      this.notify('CART_UPDATED', { coupon: this.coupon });
      this.showToast(`VIP code ${cleanCode} applied! 20% discount added.`, 'success');
      return { success: true, message: '20% discount applied successfully!' };
    } else {
      return { success: false, message: 'Invalid promo code. Try "ZERONE10"' };
    }
  }

  removeCoupon() {
    this.coupon = null;
    this.notify('CART_UPDATED', {});
    this.showToast('Coupon removed', 'info');
  }

  // --- Wishlist Actions ---
  toggleWishlist(product) {
    const exists = this.wishlist.some(p => p.id === product.id);
    if (exists) {
      this.wishlist = this.wishlist.filter(p => p.id !== product.id);
      this.showToast(`Removed from wishlist`, 'info');
    } else {
      this.wishlist.push({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0],
        category: product.category
      });
      this.showToast(`Added to wishlist! ❤️`, 'success');
    }
    storage.setWishlist(this.wishlist);
    this.notify('WISHLIST_UPDATED', { product, exists: !exists });
  }

  isInWishlist(productId) {
    return this.wishlist.some(p => p.id === productId);
  }

  // --- Modal Management ---
  openModal(modalName, payload = null) {
    this.activeModal = modalName;
    if (modalName === 'quickview') {
      this.quickViewProduct = payload;
    }
    document.body.classList.add('modal-open');
    this.notify('MODAL_OPENED', { modal: modalName, payload });
  }

  closeModal() {
    const prev = this.activeModal;
    this.activeModal = null;
    this.quickViewProduct = null;
    document.body.classList.remove('modal-open');
    this.notify('MODAL_CLOSED', { prev });
  }

  // --- Currency Management ---
  setCurrency(code) {
    this.currency = code;
    this.notify('CURRENCY_CHANGED', { currency: code });
  }

  // --- Toast Notification System ---
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `zerone-toast zerone-toast--${type}`;
    
    let iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
    }

    toast.innerHTML = `
      <div class="zerone-toast-icon">${iconSvg}</div>
      <div class="zerone-toast-message">${message}</div>
      <button class="zerone-toast-close" aria-label="Close">&times;</button>
    `;

    toast.querySelector('.zerone-toast-close').addEventListener('click', () => {
      toast.classList.add('zerone-toast--out');
      setTimeout(() => toast.remove(), 250);
    });

    container.appendChild(toast);

    // Auto remove after 3.5 seconds
    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.add('zerone-toast--out');
        setTimeout(() => toast.remove(), 250);
      }
    }, 3500);
  }
}

export const state = new StoreState();
