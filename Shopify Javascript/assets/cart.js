class CartPage extends HTMLElement {
    constructor() {
        super();
        this.handleQuantityChange = this.handleQuantityChange.bind(this);
        this.handleQuantityInput = this.handleQuantityInput.bind(this);
        this.handleRemoveItem = this.handleRemoveItem.bind(this);
    }
    
    connectedCallback() {
        this.initEventListeners();
    }
    
    initEventListeners() {
        // Quantity button listeners
        this.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', this.handleQuantityChange);
        });
        
        // Quantity input listeners
        this.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', this.handleQuantityInput);
        });
        
        // Remove button listeners
        this.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', this.handleRemoveItem);
        });
    }
    
    handleQuantityChange(event) {
        const btn = event.target;
        const action = btn.dataset.action;
        const quantityInput = btn.parentElement.querySelector('.quantity-input');
        const currentQuantity = parseInt(quantityInput.value);
        
        let newQuantity = currentQuantity;
        
        if (action === 'increase') {
            newQuantity = currentQuantity + 1;
        } else if (action === 'decrease' && currentQuantity > 1) {
            newQuantity = currentQuantity - 1;
        }
        
        if (newQuantity !== currentQuantity) {
            quantityInput.value = newQuantity;
            this.updateCartItem(quantityInput.dataset.itemKey, newQuantity);
        }
    }
    
    handleQuantityInput(event) {
        const input = event.target;
        const newQuantity = parseInt(input.value);
        const itemKey = input.dataset.itemKey;
        
        if (newQuantity >= 1) {
            this.updateCartItem(itemKey, newQuantity);
        } else {
            input.value = 1;
        }
    }
    
    handleRemoveItem(event) {
        const btn = event.target.closest('.remove-btn');
        const itemKey = btn.dataset.itemKey;
        
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            this.removeCartItem(itemKey);
        }
    }
    
    getItemLineNumber(itemKey) {
        // Find the line number by looking at the cart item's position in the DOM
        const cartItems = this.querySelectorAll('.cart-item');
        for (let i = 0; i < cartItems.length; i++) {
            if (cartItems[i].dataset.itemKey === itemKey) {
                return i + 1; // Shopify uses 1-based indexing
            }
        }
        return 1; // Fallback to first item
    }
    
    async updateCartItem(itemKey, quantity) {
        try {
            const response = await fetch('/cart/change.js', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify({
                    line: this.getItemLineNumber(itemKey),
                    quantity: quantity
                })
            });
            
            if (response.ok) {
                const cartData = await response.json();
                this.updateCartDisplay(cartData);
                this.showNotification('Cart updated successfully!');
            } else {
                throw new Error('Failed to update cart');
            }
        } catch (error) {
            console.error('Error updating cart:', error);
            this.showNotification('Error updating cart. Please try again.', 'error');
        }
    }
    
    async removeCartItem(itemKey) {
        try {
            const response = await fetch('/cart/change.js', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify({
                    line: this.getItemLineNumber(itemKey),
                    quantity: 0
                })
            });
            
            if (response.ok) {
                const cartData = await response.json();
                this.updateCartDisplay(cartData);
                this.showNotification('Item removed from cart!');
            } else {
                throw new Error('Failed to remove item');
            }
        } catch (error) {
            console.error('Error removing item:', error);
            this.showNotification('Error removing item. Please try again.', 'error');
        }
    }
    
    updateCartDisplay(cartData) {
        // Update item counts and totals
        const subtotalElement = this.querySelector('.subtotal');
        const itemCountElement = this.querySelector('.summary-row:last-of-type span:last-child');
        
        if (subtotalElement) {
            subtotalElement.textContent = this.formatMoney(cartData.total_price);
        }
        
        if (itemCountElement) {
            itemCountElement.textContent = `Items: ${cartData.item_count}`;
        }
        
        // Update line totals for each item
        cartData.items.forEach(item => {
            const cartItem = this.querySelector(`[data-item-key="${item.key}"]`);
            if (cartItem) {
                const lineTotal = cartItem.querySelector('.line-total');
                if (lineTotal) {
                    lineTotal.textContent = this.formatMoney(item.line_price);
                }
            }
        });
        
        // If cart is empty, reload the page to show empty state
        if (cartData.item_count === 0) {
            window.location.reload();
        }
    }
    
    formatMoney(cents) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(cents / 100);
    }
    
    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `cart-notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '4px',
            color: 'white',
            fontWeight: '600',
            zIndex: '9999',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease'
        });
        
        if (type === 'success') {
            notification.style.backgroundColor = '#28a745';
        } else {
            notification.style.backgroundColor = '#dc3545';
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

customElements.define('cart-page', CartPage);
