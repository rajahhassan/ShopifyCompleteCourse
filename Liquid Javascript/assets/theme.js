/**
 * Theme JavaScript - Simple cart and basic functionality
 */

class ThemeApp {
  constructor() {
    this.init();
  }

  /**
   * Initialize the theme application
   */
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  /**
   * Setup theme functionality
   */
  setup() {
    this.setupCart();
    this.setupAccessibility();
  }

  /**
   * Setup cart functionality
   */
  setupCart() {
    // Cart quantity updates
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-cart-update]')) {
        e.preventDefault();
        this.updateCartQuantity(e.target);
      }
      
      if (e.target.matches('[data-cart-remove]')) {
        e.preventDefault();
        this.removeFromCart(e.target);
      }
      
      if (e.target.matches('[data-cart-clear]')) {
        e.preventDefault();
        this.clearCart();
      }
    });

    // Add to cart forms
    document.addEventListener('submit', (e) => {
      if (e.target.matches('[data-cart-form]')) {
        e.preventDefault();
        this.addToCart(e.target);
      }
    });
  }

  /**
   * Update cart quantity
   */
  updateCartQuantity(button) {
    const form = button.closest('form');
    const formData = new FormData(form);
    
    fetch('/cart/update.js', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      location.reload();
    })
    .catch(error => {
      console.error('Error updating cart:', error);
    });
  }

  /**
   * Remove item from cart
   */
  removeFromCart(button) {
    const itemKey = button.dataset.cartRemove;
    
    fetch('/cart/change.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: itemKey,
        quantity: 0
      })
    })
    .then(response => response.json())
    .then(data => {
      location.reload();
    })
    .catch(error => {
      console.error('Error removing from cart:', error);
    });
  }

  /**
   * Clear entire cart
   */
  clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
      fetch('/cart/clear.js', {
        method: 'POST'
      })
      .then(response => response.json())
      .then(data => {
        location.reload();
      })
      .catch(error => {
        console.error('Error clearing cart:', error);
      });
    }
  }

  /**
   * Add item to cart
   */
  addToCart(form) {
    console.log('Add to cart clicked', form);
    const formData = new FormData(form);
    
    // Log form data for debugging
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
    
    fetch('/cart/add.js', {
      method: 'POST',
      body: formData
    })
    .then(response => {
      console.log('Cart add response:', response);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      console.log('Cart add success:', data);
      // Show success message
      this.showNotification('Item added to cart!', 'success');
      
      // Update cart count
      this.updateCartCount();
    })
    .catch(error => {
      console.error('Error adding to cart:', error);
      this.showNotification('Error adding item to cart', 'error');
    });
  }

  /**
   * Update cart count in header
   */
  updateCartCount() {
    fetch('/cart.js')
    .then(response => response.json())
    .then(data => {
      const cartCount = document.querySelector('[data-cart-count]');
      if (cartCount) {
        cartCount.textContent = data.item_count;
      }
    });
  }

  /**
   * Show notification
   */
  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  /**
   * Setup accessibility features
   */
  setupAccessibility() {
    // Skip to main content functionality
    const skipLink = document.querySelector('.skip-to-main');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(skipLink.getAttribute('href'));
        if (target) {
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Focus management for keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });
  }
}

/**
 * Simple utility functions
 */
const ThemeUtils = {
  /**
   * Get query parameters from URL
   */
  getQueryParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
  },

  /**
   * Format currency
   */
  formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  },

  /**
   * Smooth scroll to element
   */
  smoothScrollTo(target) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

/**
 * Initialize theme when DOM is ready
 */
const themeApp = new ThemeApp();

/**
 * Add simple CSS for keyboard navigation and notifications
 */
const style = document.createElement('style');
style.textContent = `
  .keyboard-navigation *:focus {
    outline: 2px solid #007bff !important;
    outline-offset: 2px !important;
  }
  
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 4px;
    color: white;
    font-weight: 500;
    z-index: 1000;
    animation: slideInRight 0.3s ease-out;
  }
  
  .notification--success {
    background-color: #28a745;
  }
  
  .notification--error {
    background-color: #dc3545;
  }
  
  .notification--info {
    background-color: #17a2b8;
  }
  
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
