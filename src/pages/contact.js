import { FAQS } from '../data/policies.js';
import { state } from '../js/state.js';

export function renderContactPage() {
  return `
    <div class="page contact-page">
      <!-- Contact Hero Banner -->
      <div class="catalog-header-banner">
        <div class="container">
          <div class="catalog-breadcrumb">
            <a href="#/">Home</a>
            <span class="sep">/</span>
            <span class="current">Contact Us &amp; FAQ</span>
          </div>
          <h1 class="catalog-title">Customer Support &amp; Direct Ordering</h1>
          <p class="catalog-desc">Have a question regarding ring sizing, parcel tracking, or placing an instant WhatsApp order? Our fulfillment team is available 7 days a week.</p>
        </div>
      </div>

      <div class="container contact-container">
        <!-- Contact Grid -->
        <div class="contact-grid">
          <!-- Col 1: Direct Channels -->
          <div class="contact-info-card">
            <h3 class="card-heading">Direct Contact Channels</h3>
            
            <div class="contact-methods-list">
              <!-- WhatsApp Card -->
              <a href="https://wa.me/923168037221?text=Hi%20ZERONE,%20I%20have%20an%20inquiry%20about%20my%20order" target="_blank" rel="noopener" class="contact-method-item whatsapp-box">
                <div class="cm-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                </div>
                <div class="cm-content">
                  <strong>WhatsApp Instant Support</strong>
                  <span>+92 316 8037221 &bull; Fast Replies in minutes</span>
                  <span class="cm-badge">Recommended for Quick Order</span>
                </div>
              </a>

              <!-- Email Card -->
              <a href="mailto:zeeronstoreofficial@gmail.com" class="contact-method-item">
                <div class="cm-icon">✉️</div>
                <div class="cm-content">
                  <strong>Email Inquiries</strong>
                  <span>zeeronstoreofficial@gmail.com</span>
                  <span class="subtext">Replies within 12-24 hours</span>
                </div>
              </a>

              <!-- Hours & Location -->
              <div class="contact-method-item">
                <div class="cm-icon">📍</div>
                <div class="cm-content">
                  <strong>Operations & Dispatch Hub</strong>
                  <span>Sabzwari Town, Multan, Pakistan</span>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div class="contact-socials-box">
              <h4>Follow Our Socials</h4>
              <div class="contact-social-links">
                <a href="https://tiktok.com" target="_blank" rel="noopener" class="contact-social-icon" aria-label="TikTok" title="TikTok">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43c1.7-1.31 2.47-3.46 2.47-5.63V8.8a8.28 8.28 0 0 0 4.84 1.54V6.9a4.85 4.85 0 0 1-1.58-.21z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener" class="contact-social-icon" aria-label="Facebook" title="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener" class="contact-social-icon" aria-label="Instagram" title="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Col 2: Send Message Form -->
          <div class="contact-form-card">
            <h3 class="card-heading">Send Us a Message</h3>
            <p class="form-subtext">Fill in your information and our support team will reach out via WhatsApp or SMS.</p>
            
            <form id="contact-message-form" class="contact-main-form">
              <div class="form-group">
                <label for="contact-name" class="form-label">Full Name <span class="required">*</span></label>
                <input type="text" id="contact-name" required placeholder="Your full name" class="form-input" />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="contact-phone" class="form-label">Phone Number (WhatsApp) <span class="required">*</span></label>
                  <input type="tel" id="contact-phone" required placeholder="0300 1234567" class="form-input" />
                </div>
                <div class="form-group">
                  <label for="contact-order-id" class="form-label">Order ID (If applicable)</label>
                  <input type="text" id="contact-order-id" placeholder="e.g. ZER-98241" class="form-input" />
                </div>
              </div>

              <div class="form-group">
                <label for="contact-subject" class="form-label">Subject <span class="required">*</span></label>
                <select id="contact-subject" class="form-select">
                  <option value="General Inquiry">General Question / Ring Sizing</option>
                  <option value="Track Order">Track My COD Order</option>
                  <option value="Exchange Request">7-Day Free Exchange Request</option>
                  <option value="Bulk Order">Wholesale / Corporate Bulk Order</option>
                </select>
              </div>

              <div class="form-group">
                <label for="contact-message" class="form-label">Your Message <span class="required">*</span></label>
                <textarea id="contact-message" required rows="4" placeholder="How can we assist you today?" class="form-textarea"></textarea>
              </div>

              <button type="submit" class="btn btn-primary btn-block">
                <span>Send Message</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </div>

        <!-- FAQ Section -->
        <section class="section faq-section">
          <div class="section-header centered">
            <span class="section-subtitle">Got Questions?</span>
            <h2 class="section-title">Frequently Asked Questions</h2>
          </div>

          <div class="faq-accordion-list">
            ${FAQS.map((faq, index) => `
              <div class="accordion-item ${index === 0 ? 'open' : ''}">
                <button class="accordion-header" aria-expanded="${index === 0 ? 'true' : 'false'}">
                  <span>${faq.q}</span>
                  <span class="accordion-icon">${index === 0 ? '&minus;' : '+'}</span>
                </button>
                <div class="accordion-content">
                  <p>${faq.a}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

export function initContactEvents() {
  const form = document.getElementById('contact-message-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value || 'Customer';
      state.showToast(`Thank you, ${name}! Your inquiry has been received. Our team will contact you shortly.`, 'success');
      form.reset();
    });
  }

  // FAQ accordions
  const accordions = document.querySelectorAll('.faq-accordion-list .accordion-item');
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
}
