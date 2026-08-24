# ZERONE — Modern E-Commerce Storefront

A high-converting, lightning-fast fashion accessories e-commerce storefront for **ZERONE**, specializing in 316L stainless steel jewelry, Cuban link chains, black onyx signet rings, and UV400 polarized sunglasses.

![ZERONE Storefront](https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=80)

---

## ⚡ Key Features

- **Brand & Aesthetics**: Clean, modern obsidian-and-white streetwear aesthetic with the signature geometric 'Z' monogram.
- **Conversion-Optimized Cash on Delivery (COD)**: 1-click frictionless COD modal checkout with live street address validation, city selection, and real-time order tracking generation.
- **Slide-out Cart Drawer**: Dynamic line items, quantity adjustments, item removals, coupon codes (`ZERONE10`, `SAVE20`), and animated Free Gift / Free Delivery progress meter.
- **Full Catalog & Filtering**: 5 core categories (Sunglasses, Rings, Bracelets, Chains & Necklaces, Women's Jewelry), price range filters, on-sale toggles, and multi-parameter sorting.
- **Interactive Product Detail Pages (PDP)**: High-resolution multi-view gallery, active thumbnail selector, size/finish variant pills, quantity stepper, stock availability badges, craftsmanship accordions, and customer reviews with verified buyer stamps.
- **Live Search Overlay**: Instant real-time search with popular search tags and auto-suggestions.
- **Wishlist & Storage Persistence**: Saves customer wishlist and cart items locally across browser sessions.
- **WhatsApp Direct Order Integration**: Sticky floating WhatsApp button and custom order message templates.
- **Policies & Trust**: Comprehensive Shipping & COD policy, 7-Day Hassle-Free Exchange policy, Privacy policy, and Terms of Service.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in `/dist`.

---

## 📂 Project Architecture

```
ZERONE STORE/
├── index.html                   # HTML entry point with Google Fonts & SEO tags
├── package.json                 # Project dependencies & build scripts
├── vite.config.js               # Vite build configuration
├── src/
│   ├── main.js                  # Main application orchestrator & routing setup
│   ├── data/
│   │   ├── products.js          # Complete catalog dataset (16 curated products)
│   │   ├── categories.js        # 5 curated accessory categories
│   │   └── policies.js          # Store policies & FAQ dataset
│   ├── js/
│   │   ├── state.js             # Reactive centralized state store
│   │   ├── router.js            # Client-side hash router
│   │   ├── cart.js              # Slide-out cart drawer component
│   │   ├── checkout.js          # 1-Click COD checkout modal & confirmation
│   │   └── components.js        # Header, footer, product card, quick view, search
│   ├── pages/
│   │   ├── home.js              # Homepage sections (Hero, Categories, Spotlight, Promos, Grid)
│   │   ├── catalog.js           # Collections & Catalog view with filters & sort
│   │   ├── pdp.js               # Product Detail Page with gallery & reviews
│   │   ├── contact.js           # Contact page, WhatsApp CTA & FAQ accordion
│   │   └── policies.js          # Legal & policy views
│   ├── styles/
│   │   ├── variables.css        # Color palette, tokens & typography
│   │   ├── base.css             # CSS reset, utilities, buttons & toasts
│   │   ├── header.css           # Announcement bar & navigation
│   │   ├── hero.css             # Hero banner & promo layouts
│   │   ├── products.css         # Product card & grid styles
│   │   ├── pdp.css              # Product Detail Page styling
│   │   ├── cart.css             # Cart drawer styles
│   │   ├── checkout.css         # Cash on Delivery modal styles
│   │   ├── pages.css            # Catalog, contact, policies & footer
│   │   ├── modals.css           # Quick view & search overlay
│   │   ├── responsive.css       # Mobile ergonomics & breakpoints
│   │   └── main.css             # Aggregated stylesheet
│   └── utils/
│       ├── formatters.js        # Currency formatting & order ID generators
│       └── storage.js           # LocalStorage wrapper
└── dist/                        # Production build output
```

---

## 🎁 Included Promo Codes

- `ZERONE10` / `SALE10` / `COD10` — 10% instant discount
- `SAVE20` / `ZERONE20` — 20% VIP discount

---

## 📱 WhatsApp Configuration

To update the WhatsApp support number, search for `923168037221` in:
- `src/js/components.js`
- `src/js/checkout.js`
- `src/pages/contact.js`
- `src/pages/policies.js`

Configured with business WhatsApp number: `+92 316 8037221` (`https://wa.me/923168037221`).
