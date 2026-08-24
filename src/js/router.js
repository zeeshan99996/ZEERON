import { state } from './state.js';

export class Router {
  constructor(routes) {
    this.routes = routes;
    this.init();
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());

    // Intercept clicks on links with data-nav or href starting with #
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link && !link.getAttribute('download') && link.getAttribute('target') !== '_blank') {
        const hash = link.getAttribute('href');
        if (hash.startsWith('#/')) {
          // If a modal or mobile menu is open, close it
          state.closeModal();
          const mobileMenu = document.getElementById('mobile-nav-drawer');
          if (mobileMenu) mobileMenu.classList.remove('active');
        }
      }
    });
  }

  handleRoute() {
    const hash = window.location.hash || '#/';
    const path = hash.replace(/^#/, '') || '/';
    
    // Blur any active element (prevents keyboard from popping up on navigation)
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    state.currentRoute = path;
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Match route
    let matched = false;
    for (const route of this.routes) {
      const match = this.matchRoute(route.pattern, path);
      if (match) {
        state.routeParams = match.params;
        route.handler(match.params);
        matched = true;
        break;
      }
    }

    if (!matched) {
      // Default fallback to Home
      const defaultRoute = this.routes.find(r => r.pattern === '/');
      if (defaultRoute) {
        state.routeParams = {};
        defaultRoute.handler({});
      }
    }

    // Update active nav highlights
    this.updateActiveNavLinks(path);
  }

  matchRoute(pattern, path) {
    const patternParts = pattern.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);

    if (patternParts.length !== pathParts.length) {
      return null;
    }

    const params = {};
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        const paramName = patternParts[i].slice(1);
        params[paramName] = decodeURIComponent(pathParts[i]);
      } else if (patternParts[i] !== pathParts[i]) {
        return null;
      }
    }

    return { params };
  }

  updateActiveNavLinks(path) {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const linkPath = href.replace(/^#/, '');
      
      if (linkPath === path || (linkPath === '/' && (path === '/' || path === '')) || (linkPath.length > 2 && path.startsWith(linkPath))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  navigate(path) {
    window.location.hash = path.startsWith('/') ? `#${path}` : `#/${path}`;
  }
}
