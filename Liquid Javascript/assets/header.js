/**
 * Header JavaScript Module
 * Simple mobile menu functionality
 * 
 * Features:
 * - Mobile menu toggle with hamburger animation
 * - Click outside to close functionality
 * - Basic accessibility support
 */

class HeaderController {
  constructor() {
    this.init();
  }

  /**
   * Initialize header functionality
   */
  init() {
    this.bindEvents();
    this.setupAccessibility();
  }

  /**
   * Bind event listeners
   */
  bindEvents() {
    this.initMobileMenu();
    this.initClickOutside();
  }

  /**
   * Initialize mobile menu toggle functionality
   */
  initMobileMenu() {
    const mobileToggle = document.querySelector('[data-mobile-menu-toggle]');
    const nav = document.querySelector('.header__nav');
    
    if (!mobileToggle || !nav) {
      console.warn('Mobile menu elements not found');
      return;
    }

    mobileToggle.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleMobileMenu(mobileToggle, nav);
    });

    // Close mobile menu when clicking on nav links
    const navLinks = nav.querySelectorAll('.header__nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        this.closeMobileMenu(mobileToggle, nav);
      });
    });
  }

  /**
   * Toggle mobile menu open/closed state
   */
  toggleMobileMenu(toggle, nav) {
    const isActive = nav.getAttribute('data-active') === 'true';
    
    if (isActive) {
      this.closeMobileMenu(toggle, nav);
    } else {
      this.openMobileMenu(toggle, nav);
    }
  }

  /**
   * Open mobile menu
   */
  openMobileMenu(toggle, nav) {
    nav.setAttribute('data-active', 'true');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    
    // Add animation class
    nav.classList.add('header__nav--opening');
    setTimeout(() => {
      nav.classList.remove('header__nav--opening');
    }, 300);
  }

  /**
   * Close mobile menu
   */
  closeMobileMenu(toggle, nav) {
    nav.setAttribute('data-active', 'false');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    
    // Add animation class
    nav.classList.add('header__nav--closing');
    setTimeout(() => {
      nav.classList.remove('header__nav--closing');
    }, 300);
  }

  /**
   * Close menu when clicking outside
   */
  initClickOutside() {
    document.addEventListener('click', (e) => {
      const nav = document.querySelector('.header__nav');
      const mobileToggle = document.querySelector('[data-mobile-menu-toggle]');
      
      if (nav && nav.getAttribute('data-active') === 'true') {
        if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
          this.closeMobileMenu(mobileToggle, nav);
        }
      }
    });
  }

  /**
   * Setup basic accessibility
   */
  setupAccessibility() {
    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const nav = document.querySelector('.header__nav');
        const mobileToggle = document.querySelector('[data-mobile-menu-toggle]');
        if (nav && nav.getAttribute('data-active') === 'true') {
          this.closeMobileMenu(mobileToggle, nav);
        }
      }
    });
  }

  /**
   * Update cart count
   */
  updateCartCount(count) {
    const cartCount = document.querySelector('[data-cart-count]');
    if (cartCount) {
      cartCount.textContent = count;
      cartCount.classList.add('header__cart-count--updated');
      setTimeout(() => {
        cartCount.classList.remove('header__cart-count--updated');
      }, 300);
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    const nav = document.querySelector('.header__nav');
    const mobileToggle = document.querySelector('[data-mobile-menu-toggle]');
    
    // Close mobile menu on desktop
    if (window.innerWidth > 768 && nav && nav.getAttribute('data-active') === 'true') {
      this.closeMobileMenu(mobileToggle, nav);
    }
  }
}

/**
 * Initialize header when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  window.headerController = new HeaderController();
  
  // Handle window resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      window.headerController.handleResize();
    }, 250);
  });
  
  // Add basic CSS animations
  const style = document.createElement('style');
  style.textContent = `
    .header__nav--opening {
      animation: slideInLeft 0.3s ease-out;
    }
    
    .header__nav--closing {
      animation: slideOutLeft 0.3s ease-in;
    }
    
    .header__cart-count--updated {
      animation: pulse 0.3s ease-out;
    }
    
    @keyframes slideInLeft {
      from { transform: translateX(-100%); }
      to { transform: translateX(0); }
    }
    
    @keyframes slideOutLeft {
      from { transform: translateX(0); }
      to { transform: translateX(-100%); }
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }
  `;
  document.head.appendChild(style);
});

/**
 * Export for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HeaderController };
}