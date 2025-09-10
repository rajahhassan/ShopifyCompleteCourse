document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.main-product__thumbnail img').forEach(img => {
        img.addEventListener('click', () => {
            document.querySelector('.main-product__thumbnail.active img').classList.remove('active');
            img.parentNode.classList.add('active');
            document.querySelector('.main-product__featured-image img').src = img.src;
        });
    });

    document.getElementById('decrement').addEventListener('click', (e) => {
        e.preventDefault();
        let quantity = document.querySelector('.main-product__quantity-input');
        if (parseInt(quantity.value) > 0) {
            quantity.value = parseInt(quantity.value) - 1;
        }
    });

    document.getElementById('increment').addEventListener('click', (e) => {
        e.preventDefault();
        let quantity = document.querySelector('.main-product__quantity-input');
        quantity.value = parseInt(quantity.value) + 1;
    });

    let variants = [
        {id: 1, color: 'brown', size: 'small'},
        {id: 2, color: 'brown', size: 'medium'},
        {id: 3, color: 'brown', size: 'large'},
        {id: 4, color: 'brown', size: 'x-large'},
        {id: 5, color: 'green', size: 'small'},
        {id: 6, color: 'green', size: 'medium'},
        {id: 7, color: 'green', size: 'large'},
        {id: 8, color: 'green', size: 'x-large'},
        {id: 9, color: 'navy', size: 'small'},
        {id: 10, color: 'navy', size: 'medium'},
        {id: 11, color: 'navy', size: 'large'},
        {id: 12, color: 'navy', size: 'x-large'},
    ];

    let currentVariant = {
        id: 1,
        color: 'brown',
        size: 'small',
    };

    function updateVariantDisplay() {
        const variantDisplay = document.querySelector('.current-variant');
        if (variantDisplay) {
            variantDisplay.textContent = currentVariant.id;
        }
    }

    function findValidVariant(color, size) {
        return variants.find(variant => 
            variant.color === color && variant.size === size
        );
    }

    function handleVariantSelection(name, value) {
        let newColor = currentVariant.color;
        let newSize = currentVariant.size;

        if (name === 'color') {
            newColor = value;
        } else if (name === 'size') {
            newSize = value;
        }

        const validVariant = findValidVariant(newColor, newSize);
        
        if (validVariant) {
            currentVariant = validVariant;
            updateVariantDisplay();
            console.log('Selected variant:', currentVariant);
        } else {
            console.warn('Invalid variant combination:', newColor, newSize);
            
            let fallbackVariant;
            if (name === 'color') {
                fallbackVariant = variants.find(v => v.color === newColor);
            } else {
                fallbackVariant = variants.find(v => v.size === newSize);
            }
            
            if (fallbackVariant) {
                currentVariant = fallbackVariant;
                updateVariantDisplay();
                
                if (name === 'color') {
                    document.querySelector(`input[name="size"][value="${fallbackVariant.size}"]`).checked = true;
                } else {
                    document.querySelector(`input[name="color"][value="${fallbackVariant.color}"]`).checked = true;
                }
                
                console.log('Fallback variant selected:', currentVariant);
            }
        }
    }

    const apiEndpoint = 'https://fakestoreapi.com/products';

    let cart = [];
    let cartTotal = 0;

    function addToCart(variant, quantity) {
        const existingItem = cart.find(item => item.variant.id === variant.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                variant: variant,
                quantity: quantity,
                price: 260,
                addedAt: new Date()
            });
        }
        
        cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        updateCartDisplay();
        showCartMessage('Item added to cart successfully!', 'success');
        
        console.log('Cart updated:', cart);
        console.log('Cart total:', cartTotal);
    }

    function updateCartDisplay() {
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        console.log(`Items in cart: ${cartCount}`);
    }

    function showCartMessage(message, type = 'info') {
        const noticeElement = document.querySelector('.atc-notice');
        if (noticeElement) {
            noticeElement.textContent = message;
            noticeElement.className = `atc-notice ${type}`;
            
            setTimeout(() => {
                noticeElement.textContent = '';
                noticeElement.className = 'atc-notice';
            }, 3000);
        }
    }

    function fetchProductAndAddToCart(variant, quantity) {
        const addToCartBtn = document.querySelector('.main-product__add-to-cart');
        const originalText = addToCartBtn.textContent;
        addToCartBtn.textContent = 'Adding...';
        addToCartBtn.disabled = true;

        fetch(`${apiEndpoint}/${variant.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Product not found');
                }
                return response.json();
            })
            .then(data => {
                console.log('Product data:', data);
                addToCart(variant, quantity);
                addToCartBtn.textContent = originalText;
                addToCartBtn.disabled = false;
            })
            .catch(error => {
                console.error('Error fetching product:', error);
                addToCart(variant, quantity);
                addToCartBtn.textContent = originalText;
                addToCartBtn.disabled = false;
                showCartMessage('Product added to cart (offline mode)', 'warning');
            });
    }

    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            e.preventDefault();
            handleVariantSelection(e.target.name, e.target.value);
        });
    });

    document.querySelector('.main-product__add-to-cart').addEventListener('click', (e) => {
        e.preventDefault();
        
        const quantityInput = document.querySelector('.main-product__quantity-input');
        const quantity = parseInt(quantityInput.value) || 1;
        
        if (quantity <= 0) {
            showCartMessage('Please select a valid quantity', 'error');
            return;
        }
        
        if (!currentVariant) {
            showCartMessage('Please select a variant', 'error');
            return;
        }
        
        fetchProductAndAddToCart(currentVariant, quantity);
    });

    updateVariantDisplay();
    console.log('Initial variant:', currentVariant);
});