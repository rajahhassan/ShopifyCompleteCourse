class WebComponent extends HTMLElement {
  constructor() {
    super();
    
    // Create Shadow DOM
    this.attachShadow({ mode: "open" });

    // Get text attribute value
    const textContent = this.getAttribute("text") || "Default Text";

    // Add CSS styles and HTML to Shadow DOM
    this.shadowRoot.innerHTML = `
      <style>
        .container {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          font-family: Arial, sans-serif;
          color: white;
        }
        
        .text {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 15px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .button {
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 16px;
          font-weight: bold;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        
        .button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
          background: linear-gradient(45deg, #ee5a24, #ff6b6b);
        }
        
        .button:active {
          transform: translateY(0);
        }
        
        .slot-content {
          margin-top: 15px;
          padding: 10px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 5px;
          border-left: 4px solid #ff6b6b;
        }
      </style>
      
      <div class="container">
        <div class="text">${textContent}</div>
        <button class="button">Trigger Special Event</button>
      <div>
      <slot name="slot-1">
                <p>This is a slot 1</p>
      </slot>
      </div>

      <div>
      <slot name="slot-2">
        <p>This is a slot 2</p>
      </slot>
      </div>
      </div>
    `;



    const template = this.querySelector("template").content.cloneNode(true);
    this.shadowRoot.appendChild(template);
  }

  connectedCallback() {
    // Add event listener to button in Shadow DOM
    this.shadowRoot.querySelector("button").addEventListener("click", this.triggerSpecialEvent.bind(this));
  }


  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "text") {
      // Update the text in Shadow DOM
      const textElement = this.shadowRoot.querySelector(".text");
      if (textElement) {
        textElement.textContent = newValue;
      }
    }
  }


  disconnectedCallback() {
    console.log("Web Component disconnected");
  }



  static get observedAttributes() {
    return ["text"];
  }


  triggerSpecialEvent() {
    const specialEvent = new Event("special");
    this.dispatchEvent(specialEvent);
  }
}

customElements.define("web-component", WebComponent);
