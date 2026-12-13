// ================= CHECKOUT =================

const form = document.querySelector("#checkoutForm");

const itemsBox = document.querySelector("#checkoutItems");

const subtotalBox =
    document.querySelector("#checkoutSubtotal");

const totalBox =
    document.querySelector("#checkoutTotal");


// ================= SHOW CART =================

function showCart() {

    const cart =
        JSON.parse(localStorage.getItem("homeAuraCart")) || [];

    itemsBox.innerHTML = "";

    let subtotal = 0;


    cart.forEach(function(item) {

        const price =
            Number(item.price.replace(/[₹,]/g, ""));

        const quantity =
            Number(item.quantity) || 1;

        const itemTotal =
            price * quantity;

        subtotal += itemTotal;


        const itemBox =
            document.createElement("div");

        itemBox.className = "checkout-item";


        itemBox.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="checkout-item-details">
                <h3>${item.name}</h3>
                <p>Quantity: ${quantity}</p>
            </div>

            <div class="checkout-item-price">
                ₹${itemTotal.toLocaleString("en-IN")}
            </div>
        `;


        itemsBox.appendChild(itemBox);

    });


    subtotalBox.textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    totalBox.textContent =
        "₹" + subtotal.toLocaleString("en-IN");
}


// ================= PLACE ORDER =================

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.querySelector("#fullName").value.trim();

    const phone =
        document.querySelector("#phone").value.trim();

    const email =
        document.querySelector("#email").value.trim();

    const address =
        document.querySelector("#address").value.trim();

    const city =
        document.querySelector("#city").value.trim();

    const pincode =
        document.querySelector("#pincode").value.trim();

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    // ================= SIMPLE VALIDATION =================

    if (
        name === "" ||
        phone === "" ||
        email === "" ||
        address === "" ||
        city === "" ||
        pincode === ""
    ) {

        alert("Please fill all the required details.");

        return;

    }


    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit mobile number.");

        return;

    }


    if (!/^[0-9]{6}$/.test(pincode)) {

        alert("Please enter a valid 6-digit pincode.");

        return;

    }


    if (!payment) {

        alert("Please select a payment method.");

        return;

    }


    // ================= ORDER ID =================

    const orderId =
        "HA" +
        Math.floor(
            100000 + Math.random() * 900000
        );


    // ================= SUCCESS BOX =================

    const popup =
        document.createElement("div");

    popup.className = "order-popup";


    popup.innerHTML = `

        <div class="order-popup-box">

            <div class="order-success-icon">
                <i class="fa-solid fa-check"></i>
            </div>

            <h2>
                Order Placed Successfully!
            </h2>

            <p>
                Thank you, ${name}!
            </p>

            <p>
                Your HomeAura order has been
                placed successfully.
            </p>

            <div class="order-number">

                Order ID:
                <strong>${orderId}</strong>

            </div>

            <p class="order-message">

                Your beautiful home decor pieces
                will be on their way soon.
                <br>
                We hope you enjoy your
                HomeAura experience!

            </p>

            <button
                type="button"
                class="order-close">

                Continue Shopping

            </button>

        </div>

    `;


    document.body.appendChild(popup);


    // ================= CLEAR CART =================

    localStorage.removeItem("homeAuraCart");


    // ================= BUTTON =================

    popup
        .querySelector(".order-close")
        .addEventListener("click", function() {

            window.location.href = "shop.html";

        });

});


// ================= LOAD CART =================

showCart();