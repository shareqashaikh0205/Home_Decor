// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

// Remove browser's default validation
contactForm.setAttribute("novalidate", "true");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();


    // ================= VALIDATION =================

    if (name === "") {

        alert("Please enter your full name.");
        document.getElementById("name").focus();

        return;
    }


    if (email === "") {

        alert("Please enter your email address.");
        document.getElementById("email").focus();

        return;
    }


    // Email format
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");
        document.getElementById("email").focus();

        return;
    }


    // Phone is optional
    if (phone !== "" && !/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        document.getElementById("phone").focus();

        return;
    }


    if (subject === "") {

        alert("Please choose a subject.");
        document.getElementById("subject").focus();

        return;
    }


    if (message === "") {

        alert("Please enter your message.");
        document.getElementById("message").focus();

        return;
    }


    // ================= SUCCESS POPUP =================

    const popup = document.createElement("div");

    popup.className = "message-popup";


    popup.innerHTML = `

        <div class="message-popup-box">

            <div class="success-icon">
                <i class="fa-solid fa-check"></i>
            </div>

            <h2>Message Sent Successfully!</h2>

            <p>
                Thank you, ${name}!
                <br>
                Your message has been received successfully.
            </p>

            <p class="thank-you">
                We truly appreciate you reaching out to HomeAura.
                <br>
                We'll get back to you soon.
            </p>

            <button type="button" class="popup-close">
                Thank You
            </button>

        </div>

    `;


    // Put popup on screen
    document.body.appendChild(popup);


    // ================= CLOSE POPUP =================

    const closeButton =
        popup.querySelector(".popup-close");


    closeButton.addEventListener("click", function() {

        popup.remove();

    });


    // Clear form
    contactForm.reset();

});