// Get all Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".product-card button");


// Add click event to every button
addToCartButtons.forEach((button) => {

    button.addEventListener("click", function () {

        // Get product card
        const productCard = this.closest(".product-card");

        // Get product details
        const productName = productCard.querySelector("h3").textContent;
        const productPrice = productCard.querySelector(".price").textContent;
        const productImage = productCard.querySelector("img").getAttribute("src");


        // Get existing cart
        let cart = JSON.parse(localStorage.getItem("cart")) || [];


        // Check if product already exists
        const existingProduct = cart.find(
            item => item.name === productName
        );


        if (existingProduct) {

            // Increase quantity
            existingProduct.quantity++;

        } else {

            // Add new product
            cart.push({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });

        }


        // Save cart
        localStorage.setItem("cart", JSON.stringify(cart));


        // Button message
        this.textContent = "Added ✓";


        // Change back after 1 second
        setTimeout(() => {
            this.textContent = "Add to Cart";
        }, 1000);

    });

});
// ================= NEWSLETTER SUBSCRIPTION =================

const subscribeForm = document.querySelector("form");

if (subscribeForm) {

    subscribeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you for subscribing to HomeAura! You will receive our latest updates and offers.");

        subscribeForm.querySelector("input").value = "";

    });

}