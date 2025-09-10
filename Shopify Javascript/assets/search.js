class SearchComponent extends HTMLElement {
    constructor() {
        super();
        this.handleInput = this.handleInput.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleClickOutside = this.handleClickOutside.bind(this);
    }
    
    connectedCallback() {
        this.searchInput = this.querySelector('[data-search-input]');
        this.searchResults = this.querySelector('[data-search-results]');
        this.searchLoading = this.querySelector('[data-search-loading]');
        this.searchSuggestions = this.querySelector('[data-search-suggestions]');
        this.searchForm = this.querySelector('.search-form');
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        this.searchInput.addEventListener('input', this.handleInput);
        this.searchForm.addEventListener('submit', this.handleSubmit);
        this.searchSuggestions.addEventListener('click', this.handleSuggestionClick);
        document.addEventListener('click', this.handleClickOutside);
    }
    
    handleInput(event) {
        const query = event.target.value.trim();
        
        if (query.length < 2) {
            this.hideResults();
            return;
        }
        
        this.debounceSearch(query);
    }
    
    handleSubmit(event) {
        const query = this.searchInput.value.trim();
        if (!query) {
            event.preventDefault();
        }
    }
    
    handleSuggestionClick(event) {
        const searchItem = event.target.closest('.search-item');
        if (searchItem) {
            const productUrl = searchItem.dataset.productUrl;
            if (productUrl) {
                window.location.href = productUrl;
            }
        }
    }
    
    handleClickOutside(event) {
        if (!this.contains(event.target)) {
            this.hideResults();
        }
    }
    
    debounceSearch(query) {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.searchProducts(query);
        }, 300);
    }
    
    async searchProducts(query) {
        try {
            this.showLoading();
            
            const response = await fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product&resources[limit]=6`);
            
            if (!response.ok) {
                throw new Error('Search failed');
            }
            
            const data = await response.json();
            this.displayResults(data.resources.results.products);
            
        } catch (error) {
            console.error('Search error:', error);
            this.hideResults();
        }
    }
    
    displayResults(products) {
        this.hideLoading();
        
        if (products.length === 0) {
            this.searchSuggestions.innerHTML = '<div class="search-item"><p>No products found</p></div>';
        } else {
            this.searchSuggestions.innerHTML = products.map(product => this.createSearchItem(product)).join('');
        }
        
        this.showResults();
    }
    
    createSearchItem(product) {
        const imageUrl = product.image ? 
            product.image.replace(/\.(jpg|jpeg|png|gif|webp)/i, '_100x100.$1') : 
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjhGOUZBIi8+CjxwYXRoIGQ9Ik01MCA0MEw2MCA1MEw1MCA2MEw0MCA1MEw1MCA0MFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPHN2Zz4=';
        
        const price = this.formatMoney(product.price);
        
        return `
            <div class="search-item" data-product-url="${product.url}">
                <img src="${imageUrl}" 
                     alt="${product.title}" 
                     class="search-item-image"
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjhGOUZBIi8+CjxwYXRoIGQ9Ik01MCA0MEw2MCA1MEw1MCA2MEw0MCA1MEw1MCA0MFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPHN2Zz4='">
                <div class="search-item-details">
                    <h4 class="search-item-title">${product.title}</h4>
                    <p class="search-item-price">${price}</p>
                    ${product.vendor ? `<p class="search-item-vendor">${product.vendor}</p>` : ''}
                </div>
            </div>
        `;
    }
    
    showLoading() {
        this.searchLoading.style.display = 'flex';
        this.searchSuggestions.style.display = 'none';
        this.showResults();
    }
    
    hideLoading() {
        this.searchLoading.style.display = 'none';
        this.searchSuggestions.style.display = 'block';
    }
    
    showResults() {
        this.searchResults.style.display = 'block';
    }
    
    hideResults() {
        this.searchResults.style.display = 'none';
    }
    
    formatMoney(cents) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(cents / 100);
    }
}

customElements.define('search-component', SearchComponent);
