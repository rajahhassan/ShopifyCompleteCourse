class ProductElement extends HTMLElement {
    constructor() {
        super();
        this.id = this.getAttribute('id');
        this.image = this.getAttribute('image');
        this.name = this.getAttribute('name');
        this.price = this.getAttribute('price');
        this.description = this.getAttribute('description');
        this.quantity = this.getAttribute('quantity');
        this.innerHTML = `
            <div class="product">
              <img src="${this.image}" alt="${this.name}">
              <h2>${this.name}</h2>
              <div class="price">$${this.price}</div>
              <div class="description">${this.description}</div>
              <div class="quantity">Qty: ${this.quantity}</div>
              <button class="add-to-cart">Add to Cart</button>
            </div>
        `;
        const addToCartButton = this.querySelector('.add-to-cart');
        addToCartButton.addEventListener('click', () => {
            // Add visual feedback
            addToCartButton.textContent = 'Added!';
            addToCartButton.disabled = true;
            addToCartButton.style.background = '#27ae60';
            
            // Add item to cart
            const cartItem = {
                id: this.id,
                name: this.name,
                price: parseFloat(this.price),
                quantity: parseInt(this.quantity),
                image: this.image
            };
            
            // Check if item already exists in cart
            const existingItem = window.cart.items.find(item => item.id === this.id);
            if (existingItem) {
                existingItem.quantity += parseInt(this.quantity);
            } else {
                window.cart.items.push(cartItem);
            }
            
            // Simple cart update
            updateCart();
            
            // Reset button after 2 seconds
            setTimeout(() => {
                addToCartButton.textContent = 'Add to Cart';
                addToCartButton.disabled = false;
                addToCartButton.style.background = '';
            }, 2000);
            
            console.log('Cart updated:', window.cart.items);
        });
    }
}
export default ProductElement;