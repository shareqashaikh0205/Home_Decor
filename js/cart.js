// ================= CART PAGE =================

// Cart data is saved from shop.js using this name
const cartStorage = "homeAuraCart";


// Get cart section
const cartContainer = document.querySelector(".cart-items");


// Get order summary elements
const summaryRows =
    document.querySelectorAll(".cart-summary .summary-row");

const totalRow =
    document.querySelector(".cart-summary .total-row");


// ================= DISPLAY CART =================

function displayCart() {

    // Get products from localStorage 
    let cart =
        JSON.parse(localStorage.getItem(cartStorage)) || [];


    // Clear the sample products from HTML
    cartContainer.innerHTML = "";


    // ================= CART HEADING =================

    const heading = document.createElement("h2");

    heading.textContent = "Your Items";

    cartContainer.appendChild(heading);


    // ================= EMPTY CART =================

    if (cart.length === 0) {

        const emptyMessage =
            document.createElement("div");

        emptyMessage.className = "empty-cart-message";

        emptyMessage.innerHTML = `

            <i class="fa-solid fa-cart-shopping"></i>

            <h3>Your Cart is Empty</h3>

            <p>
                You haven't added any products yet.
            </p>

            <a href="shop.html">
                Continue Shopping
            </a>

        `;


        cartContainer.appendChild(emptyMessage);


        addContinueShopping();

        updateOrderSummary();

        return;
    }


    // ================= DISPLAY PRODUCTS =================

    cart.forEach(function(item, index) {


        const cartItem =
            document.createElement("div");


        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <img 
                src="${item.image}" 
                alt="${item.name}"
            >


            <div class="item-details">

                <h3>${item.name}</h3>

                <p>
                    ${item.description}
                </p>


                <div class="quantity">

                    <button class="minus">
                        −
                    </button>


                    <span>
                        ${item.quantity}
                    </span>


                    <button class="plus">
                        +
                    </button>

                </div>

            </div>


            <div class="item-price">

                <h3>
                    ${item.price}
                </h3>


                <button class="remove">

                    <i class="fa-regular fa-trash-can"></i>

                    Remove

                </button>

            </div>

        `;


        // Add product to cart page
        cartContainer.appendChild(cartItem);



        // ================= PLUS BUTTON =================

        const plusButton =
            cartItem.querySelector(".plus");


        plusButton.addEventListener("click", function() {

            item.quantity++;

            localStorage.setItem(
                cartStorage,
                JSON.stringify(cart)
            );

            displayCart();

        });



        // ================= MINUS BUTTON =================

        const minusButton =
            cartItem.querySelector(".minus");


        minusButton.addEventListener("click", function() {

            if (item.quantity > 1) {

                item.quantity--;

            }

            else {

                // If quantity is 1 and user clicks minus,
                // remove the product
                cart.splice(index, 1);

            }


            localStorage.setItem(
                cartStorage,
                JSON.stringify(cart)
            );


            displayCart();

        });



        // ================= REMOVE BUTTON =================

        const removeButton =
            cartItem.querySelector(".remove");


        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);


            localStorage.setItem(
                cartStorage,
                JSON.stringify(cart)
            );


            displayCart();

        });

    });


    // ================= CONTINUE SHOPPING =================

    addContinueShopping();


    // ================= UPDATE SUMMARY =================

    updateOrderSummary();

}



// ================= CONTINUE SHOPPING =================

function addContinueShopping() {

    const space = document.createElement("div");
    space.style.height = "40px";

    cartContainer.appendChild(space);

    const continueShopping = document.createElement("a");

    continueShopping.href = "shop.html";
    continueShopping.className = "continue-shopping";

    continueShopping.innerHTML = `
        <i class="fa-solid fa-arrow-left"></i>
        Continue Shopping
    `;

    cartContainer.appendChild(continueShopping);
}

// ================= ORDER SUMMARY =================

function updateOrderSummary() {

    const cart =
        JSON.parse(localStorage.getItem(cartStorage)) || [];


    let subtotal = 0;


    // Calculate total price
    cart.forEach(function(item) {

        // Convert ₹1,499 into 1499
        const price =
            parseInt(
                item.price.replace(/[₹,]/g, "")
            );


        const quantity =
            parseInt(item.quantity) || 1;


        subtotal =
            subtotal + (price * quantity);

    });


    // Delivery is free
    const delivery = 0;


    // Discount
    const discount = 0;


    // Final total
    const total =
        subtotal + delivery - discount;



    // ================= SUBTOTAL =================

    if (summaryRows[0]) {

        summaryRows[0]
            .querySelector("span:last-child")
            .textContent =
            "₹" + subtotal.toLocaleString("en-IN");

    }



    // ================= DELIVERY =================

    if (summaryRows[1]) {

        summaryRows[1]
            .querySelector("span:last-child")
            .textContent =
            "Free";

    }



    // ================= DISCOUNT =================

    if (summaryRows[2]) {

        summaryRows[2]
            .querySelector("span:last-child")
            .textContent =
            "₹" + discount.toLocaleString("en-IN");

    }



    // ================= TOTAL =================

    if (totalRow) {

        totalRow
            .querySelector("span:last-child")
            .textContent =
            "₹" + total.toLocaleString("en-IN");

    }

}



// ================= LOAD CART =================

displayCart();

const checkoutButton = document.querySelector(".checkout-btn");

checkoutButton.addEventListener("click", function() {

    const cart =
        JSON.parse(localStorage.getItem("homeAuraCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    window.location.href = "checkout.html";
});