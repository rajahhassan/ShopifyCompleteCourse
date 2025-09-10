class CartItems extends HTMLElement {
    constructor() {
        super();
    }

    render() {
        if (window.cart.items.length === 0) {
            this.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            return;
        }

        this.innerHTML = `
            <div class="cart-items-container">
                ${window.cart.items.map((item, index) => `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p class="item-price">$${item.price}</p>
                        </div>
                        <div class="quantity-controls">
                            <button class="qty-btn minus" data-id="${item.id}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <div class="item-total">
                            $${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button class="remove-btn" data-id="${item.id}">×</button>
                    </div>
                `).join('')}
            </div>
        `;

        // Add event listeners
        this.addEventListeners();
    }

    addEventListeners() {
        // Quantity increase/decrease buttons
        this.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                const isPlus = e.target.classList.contains('plus');
                this.updateQuantity(itemId, isPlus ? 1 : -1);
            });
        });

        // Remove buttons
        this.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = e.target.getAttribute('data-id');
                this.removeItem(itemId);
            });
        });
    }

    updateQuantity(itemId, change) {
        const item = window.cart.items.find(item => item.id === itemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeItem(itemId);
            } else {
                this.render();
                window.updateCart();
            }
        }
    }

    removeItem(itemId) {
        window.cart.items = window.cart.items.filter(item => item.id !== itemId);
        this.render();
        window.updateCart();
    }
}
export default CartItems;