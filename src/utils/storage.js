const CART_KEY = 'zerone_cart_v1';
const WISHLIST_KEY = 'zerone_wishlist_v1';
const RECENT_SEARCHES_KEY = 'zerone_recent_searches_v1';
const ORDERS_KEY = 'zerone_orders_v1';

export const storage = {
  getCart() {
    try {
      const data = localStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load cart from storage', e);
      return [];
    }
  },

  setCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  },

  getWishlist() {
    try {
      const data = localStorage.getItem(WISHLIST_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load wishlist', e);
      return [];
    }
  },

  setWishlist(wishlist) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist', e);
    }
  },

  getRecentSearches() {
    try {
      const data = localStorage.getItem(RECENT_SEARCHES_KEY);
      return data ? JSON.parse(data) : ['Sunglasses', 'Cuban Chain', 'Onyx Ring', 'Leather Bracelet'];
    } catch (e) {
      return ['Sunglasses', 'Cuban Chain', 'Onyx Ring', 'Leather Bracelet'];
    }
  },

  addRecentSearch(term) {
    if (!term || !term.trim()) return;
    try {
      let searches = this.getRecentSearches();
      searches = [term.trim(), ...searches.filter(s => s.toLowerCase() !== term.toLowerCase().trim())].slice(0, 6);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
    } catch (e) {
      console.error('Failed to save recent search', e);
    }
  },

  saveOrder(order) {
    try {
      const orders = this.getOrders();
      orders.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 10)));
    } catch (e) {
      console.error('Failed to save order', e);
    }
  },

  getOrders() {
    try {
      const data = localStorage.getItem(ORDERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }
};
