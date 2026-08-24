import { POLICIES } from '../data/policies.js';
import { storage } from '../utils/storage.js';
import { formatPrice } from '../utils/formatters.js';
import { state } from '../js/state.js';

export function renderPolicyPage(policyKey = 'shipping') {
  // Normalize alias
  if (policyKey === 'shipping-policy' || policyKey === 'shipping') policyKey = 'shipping';
  else if (policyKey === 'refund-policy' || policyKey === 'refund' || policyKey === 'exchange') policyKey = 'refund';
  else if (policyKey === 'privacy-policy' || policyKey === 'privacy') policyKey = 'privacy';
  else if (policyKey === 'terms-of-service' || policyKey === 'terms') policyKey = 'terms';

  const policy = POLICIES[policyKey] || POLICIES.shipping;

  return `
    <div class="page policy-page">
      <div class="catalog-header-banner">
        <div class="container">
          <div class="catalog-breadcrumb">
            <a href="#/">Home</a>
            <span class="sep">/</span>
            <span class="current">Policies</span>
          </div>
          <h1 class="catalog-title">${policy.title}</h1>
          <p class="catalog-desc">Last updated: ${policy.lastUpdated} &bull; ZERONE Official Store Policy</p>

          <!-- Policy Tab Links -->
          <div class="category-filter-pills policy-pills">
            <a href="#/policies/shipping" class="cat-pill-btn ${policyKey === 'shipping' ? 'active' : ''}">🚚 Shipping &amp; Delivery</a>
            <a href="#/policies/refund" class="cat-pill-btn ${policyKey === 'refund' ? 'active' : ''}">🔄 7-Day Exchange</a>
            <a href="#/policies/privacy" class="cat-pill-btn ${policyKey === 'privacy' ? 'active' : ''}">🔒 Privacy Policy</a>
            <a href="#/policies/terms" class="cat-pill-btn ${policyKey === 'terms' ? 'active' : ''}">📜 Terms of Service</a>
          </div>
        </div>
      </div>

      <div class="container policy-body-container">
        <div class="policy-card-wrap">
          <div class="policy-content">
            ${policy.sections.map(sec => `
              <div class="policy-section-block">
                <h2 class="policy-section-heading">${sec.heading}</h2>
                <div class="policy-section-text">${sec.content.replace(/\n/g, '<br/>')}</div>
              </div>
            `).join('')}
          </div>

          <div class="policy-contact-box">
            <h3>Need further assistance?</h3>
            <p>Our dedicated support specialists are ready to help you with exchange requests, delivery updates, and sizing inquiries.</p>
            <div class="policy-cta-row">
              <a href="https://wa.me/923168037221" target="_blank" class="btn btn-primary">WhatsApp Customer Care</a>
              <a href="#/pages/contact" class="btn btn-secondary">Contact Form</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
