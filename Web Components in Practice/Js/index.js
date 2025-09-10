import ProductElement from './product.js';
import CartItems from './cart-items.js';

// Register the custom elements
customElements.define('product-element', ProductElement);
customElements.define('cart-items', CartItems);

window.cart = {
    items: [],
};

// Simple cart update function
window.updateCart = function() {
    const cartDisplay = document.getElementById('cart-display');
    const cartItemsElement = document.querySelector('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Show cart if it has items
    if (window.cart.items.length > 0) {
        cartDisplay.style.display = 'block';
        
        // Update cart items component
        if (cartItemsElement) {
            cartItemsElement.render();
        }
        
        // Calculate and update total
        const total = window.cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    } else {
        cartDisplay.style.display = 'none';
    }
}