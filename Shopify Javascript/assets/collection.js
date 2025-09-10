class CollectionPage extends HTMLElement {
    constructor() {
        super();
        this.handleSortChange = this.handleSortChange.bind(this);
    }
    
    connectedCallback() {
        this.sortSelect = this.querySelector('.sort-select');
        this.initEventListeners();
    }
    
    initEventListeners() {
        if (this.sortSelect) {
            this.sortSelect.addEventListener('change', this.handleSortChange);
        }
    }
    
    handleSortChange(event) {
        const sortValue = event.target.value;
        const currentUrl = new URL(window.location);
        
        // Update the sort parameter
        currentUrl.searchParams.set('sort_by', sortValue);
        
        // Redirect to the new URL
        window.location.href = currentUrl.toString();
    }
}

customElements.define('collection-page', CollectionPage);
