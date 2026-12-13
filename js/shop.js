// ================= DYNAMIC PRODUCT SEARCH =================

const searchInput = document.querySelector("#productSearch");
const searchButton = document.querySelector("#searchButton");
const searchResults = document.querySelector("#searchResults");

const products = document.querySelectorAll(".product");


// ================= SEARCH FUNCTION =================

function searchProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    // Clear old search results
    searchResults.innerHTML = "";

    // If search box is empty
    if (searchText === "") {
        return;
    }

    let found = false;


    // Check every product
    products.forEach(function(product) {

        const productName =
            product.querySelector("h3").textContent;

        const productDescription =
            product.querySelector("p").textContent;

        const productPrice =
            product.querySelector("h4").textContent;

        const productImage =
            product.querySelector("img").getAttribute("src");


        // Convert product information to lowercase
        const productText =
            (productName + " " + productDescription).toLowerCase();


        // Check search
        if (productText.includes(searchText)) {

            found = true;


            // Create new product card
            const resultProduct =
                document.createElement("div");

            resultProduct.className =
                "product search-product";


            // Add product information
            resultProduct.innerHTML = `

                <img src="${productImage}" alt="${productName}">

                <h3>${productName}</h3>

                <p>${productDescription}</p>

                <h4>${productPrice}</h4>

                <button>Add to Cart</button>

            `;


            // Show searched product
            searchResults.appendChild(resultProduct);


            // Add Cart button
            const cartButton =
                resultProduct.querySelector("button");


            cartButton.addEventListener("click", function() {

                addProductToCart(
                    productName,
                    productDescription,
                    productPrice,
                    productImage,
                    cartButton
                );

            });

        }

    });


    // ================= NO RESULT =================

    if (found === false) {

        searchResults.innerHTML = `

            <p class="no-result">
                No products found for "${searchText}"
            </p>

        `;

    }

}


// ================= SEARCH WHILE TYPING =================

searchInput.addEventListener("input", function() {

    searchProducts();

});


// ================= SEARCH BUTTON =================

searchButton.addEventListener("click", function() {

    searchProducts();

});


// ================= ORIGINAL PRODUCTS ADD TO CART =================

const addToCartButtons =
    document.querySelectorAll(".product button");


addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const product =
            button.closest(".product");


        const productName =
            product.querySelector("h3").textContent;


        const productDescription =
            product.querySelector("p").textContent;


        const productPrice =
            product.querySelector("h4").textContent;


        const productImage =
            product.querySelector("img").getAttribute("src");


        addProductToCart(
            productName,
            productDescription,
            productPrice,
            productImage,
            button
        );

    });

});


// ================= ADD PRODUCT TO CART =================

function addProductToCart(
    productName,
    productDescription,
    productPrice,
    productImage,
    button
) {

    // Get existing cart
    let cart =
        JSON.parse(localStorage.getItem("homeAuraCart")) || [];


    // Check if product already exists
    const existingProduct =
        cart.find(function(item) {

            return item.name === productName;

        });


    // If product already exists
    if (existingProduct) {

        existingProduct.quantity =
            existingProduct.quantity + 1;

    }

    // If product is new
    else {

        cart.push({

            name: productName,

            description: productDescription,

            price: productPrice,

            image: productImage,

            quantity: 1

        });

    }


    // Save cart
    localStorage.setItem(
        "homeAuraCart",
        JSON.stringify(cart)
    );


    // Button feedback
    button.textContent = "Added ✓";


    setTimeout(function() {

        button.textContent = "Add to Cart";

    }, 1000);

}