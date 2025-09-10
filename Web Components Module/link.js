class CustomLink extends HTMLAnchorElement {
    constructor() {
        super();
        this.addEventListener("click", (e) => {
            if(!confirm("Are you sure you want to visit this link?")) {
                e.preventDefault();
            }
        });
    }
}

export default CustomLink;