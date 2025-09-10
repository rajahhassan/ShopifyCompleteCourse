 class customComponent extends HTMLElement {
    constructor() {
        super();
        this.color = this.getAttribute('color');
    }

    connectedCallback() {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                const self = this;
                const welcomeText = document.getElementById('welcome-text');
               self.querySelector('h1').style.color =self.color;
            }, 1000);
        });
    }
 }

 customElements.define('custom-component', customComponent);

 