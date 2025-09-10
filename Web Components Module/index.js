import CustomButton from "./button.js";
import CustomLink from "./link.js";

customElements.define("custom-button", CustomButton, {extends: "button"});
customElements.define("custom-link", CustomLink, {extends: "a"});