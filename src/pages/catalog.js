import { state } from '../js/state.js';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';
import { renderProductCard } from '../js/components.js';

export function renderCatalogPage(params = {}) {
  const currentCategorySlug = params.category || 'all';
  const categoryInfo = CATEGORIES.find(c => c.slug === currentCategorySlug);
  
  const title = categoryInfo ? categoryInfo.name : 'All Accessories & Streetwear';
  const description = categoryInfo 
    ? categoryInfo.description 
    : 'Discover our entire collection of 316L stainless steel chains, signet rings, polarized sunglasses, and curated jewelry with nationwide Free Cash on Delivery.';

  return `
    <div class="page catalog-page">
      <!-- Collection Hero / Header Banner -->
      <div class="catalog-header-banner">
        <div class="container">
          <div class="catalog-breadcrumb">
            <a href="#/">Home</a>
            <span class="sep">/</span>
            <a href="#/collections/all">Collections</a>
            ${categoryInfo ? `<span class="sep">/</span> <span class="current">${categoryInfo.name}</span>` : '<span class="sep">/</span> <span class="current">All Products</span>'}
          </div>

          <h1 class="catalog-title">${title}</h1>
          <p class="catalog-desc">${description}</p>

          <!-- Category Pills Row -->
          <div class="category-filter-pills">
            <a href="#/collections/all" class="cat-pill-btn ${currentCategorySlug === 'all' ? 'active' : ''}">
              All Items (${PRODUCTS.length})
            </a>
            ${CATEGORIES.map(cat => `
              <a href="#/collections/${cat.slug}" class="cat-pill-btn ${currentCategorySlug === cat.slug ? 'active' : ''}">
                ${cat.name} (${PRODUCTS.filter(p => p.category === cat.slug).length})
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Main Catalog Layout -->
      <div class="container catalog-body-container">
        <!-- Filter & Sort Bar -->
        <div class="catalog-toolbar">
          <div class="catalog-count-wrap">
            <span id="catalog-item-count" class="catalog-item-count">Showing products</span>
          </div>

          <div class="catalog-controls">
            <!-- On Sale Filter Toggle -->
            <label class="toolbar-checkbox-label">
              <input type="checkbox" id="filter-sale-only" />
              <span>⚡ On Sale Only</span>
            </label>

            <!-- Price Range Filter Dropdown / Max Input -->
            <div class="toolbar-filter-dropdown">
              <select id="filter-price-range" class="toolbar-select" aria-label="Filter by Price">
                <option value="all">All Prices</option>
                <option value="under1500">Under Rs. 1,500</option>
                <option value="1500to2000">Rs. 1,500 - Rs. 2,000</option>
                <option value="above2000">Above Rs. 2,000</option>
              </select>
            </div>

            <!-- Sort By Selector -->
            <div class="toolbar-sort-dropdown">
              <label for="catalog-sort-select" class="sr-only">Sort by</label>
              <select id="catalog-sort-select" class="toolbar-select">
                <option value="bestselling">Sort: Best Selling</option>
                <option value="newest">Sort: Newest Drops</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Product Grid Container -->
        <div class="product-grid" id="catalog-product-grid">
          <!-- Dynamically populated via attachCatalogEvents -->
        </div>

        <!-- Empty State Container -->
        <div class="catalog-empty-state" id="catalog-empty-state" style="display: none;">
          <div class="cart-empty-icon">🔍</div>
          <h3>No matching accessories found</h3>
          <p>Try resetting your price or sale filters to view available items.</p>
          <button class="btn btn-primary" id="reset-filters-btn">Reset All Filters</button>
        </div>
      </div>
    </div>
  `;
}

export function initCatalogEvents(currentCategorySlug = 'all') {
  const grid = document.getElementById('catalog-product-grid');
  const emptyState = document.getElementById('catalog-empty-state');
  const countEl = document.getElementById('catalog-item-count');
  const sortSelect = document.getElementById('catalog-sort-select');
  const saleOnlyCheckbox = document.getElementById('filter-sale-only');
  const priceRangeSelect = document.getElementById('filter-price-range');
  const resetBtn = document.getElementById('reset-filters-btn');

  if (!grid) return;

  function filterAndSort() {
    let filtered = [...PRODUCTS];

    // Filter by category
    if (currentCategorySlug && currentCategorySlug !== 'all') {
      filtered = filtered.filter(p => p.category === currentCategorySlug);
    }

    // Filter by sale
    if (saleOnlyCheckbox && saleOnlyCheckbox.checked) {
      filtered = filtered.filter(p => p.discountPercent > 0 || p.originalPrice > p.price);
    }

    // Filter by price range
    if (priceRangeSelect && priceRangeSelect.value !== 'all') {
      const val = priceRangeSelect.value;
      if (val === 'under1500') {
        filtered = filtered.filter(p => p.price < 1500);
      } else if (val === '1500to2000') {
        filtered = filtered.filter(p => p.price >= 1500 && p.price <= 2000);
      } else if (val === 'above2000') {
        filtered = filtered.filter(p => p.price > 2000);
      }
    }

    // Sorting
    const sortVal = sortSelect ? sortSelect.value : 'bestselling';
    if (sortVal === 'bestselling') {
      filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) || b.reviewCount - a.reviewCount);
    } else if (sortVal === 'newest') {
      filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else if (sortVal === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Render Grid
    if (filtered.length === 0) {
      grid.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      if (countEl) countEl.textContent = 'No products found';
    } else {
      grid.style.display = 'grid';
      if (emptyState) emptyState.style.display = 'none';
      grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
      if (countEl) countEl.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;
    }
  }

  // Bind Listeners
  if (sortSelect) sortSelect.addEventListener('change', filterAndSort);
  if (saleOnlyCheckbox) saleOnlyCheckbox.addEventListener('change', filterAndSort);
  if (priceRangeSelect) priceRangeSelect.addEventListener('change', filterAndSort);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (saleOnlyCheckbox) saleOnlyCheckbox.checked = false;
      if (priceRangeSelect) priceRangeSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'bestselling';
      filterAndSort();
    });
  }

  // Initial Run
  filterAndSort();
}
