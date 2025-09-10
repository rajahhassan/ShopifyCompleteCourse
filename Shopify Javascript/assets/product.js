class ProductPage extends HTMLElement {
    constructor() {
        super();
        this.handleVariantChange = this.handleVariantChange.bind(this);
    }
    
    connectedCallback() {
        this.formElements = this.querySelectorAll('form');
        this.handle = this.getAttribute('handle');
        this.initVariantSelectors();
    }
    
    initVariantSelectors() {
        this.variantSelects = this.querySelectorAll('.variant-select');
        this.variantSelects.forEach(select => {
            select.addEventListener('change', this.handleVariantChange);
        });
    }
    
    handleVariantChange(event) {
        const select = event.target;
        const selectedOption = select.options[select.selectedIndex];
        const price = selectedOption.dataset.price;
        const isAvailable = selectedOption.dataset.available === 'true';
        const variantId = select.value;
        
        this.updatePrice(price);
        this.updateVariantId(variantId);
        this.updateAddToCartButton(isAvailable);
    }
    
    updatePrice(price) {
        const priceElement = this.querySelector('.product-price');
        if (priceElement) {
            priceElement.textContent = price;
        }
    }
    
    updateVariantId(variantId) {
        const variantInput = this.querySelector('.variant-id-input');
        if (variantInput) {
            variantInput.value = variantId;
        }
    }
    
    updateAddToCartButton(isAvailable) {
        const button = this.querySelector('.add-to-cart-btn');
        if (button) {
            button.disabled = !isAvailable;
            button.textContent = isAvailable ? 'Add to cart' : 'Sold out';
        }
    }
}

customElements.define('product-page', ProductPage);