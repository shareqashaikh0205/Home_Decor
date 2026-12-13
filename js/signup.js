const usernameEL = document.querySelector("#username");

const emailEL = document.querySelector("#email");

const passwordEL = document.querySelector("#password");

const confirmPasswordEL = document.querySelector("#confirmpassword");

const form = document.querySelector("#sign-up");


// ================= REQUIRED =================

const isRequired = value => value.trim() !== "";


// ================= LENGTH =================

const isBetween = (length, min, max) =>
    length < min || length > max ? false : true;


// ================= USERNAME =================

const isUsernameValid = username => {

    const re = /^[A-Za-z ]+$/;

    return re.test(username);

};


// ================= EMAIL =================

const isEmailValid = email => {

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return re.test(email);

};


// ================= PASSWORD =================

const isPasswordValid = password => {

    const re =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return re.test(password);

};


// ================= SHOW ERROR =================

const showError = (input, message) => {

    const formField = input.parentElement;

    formField.classList.remove("success");

    formField.classList.add("error");

    const error = formField.querySelector("small");

    error.textContent = message;

};


// ================= SHOW SUCCESS =================

const showSuccess = input => {

    const formField = input.parentElement;

    formField.classList.remove("error");

    formField.classList.add("success");

    const error = formField.querySelector("small");

    error.textContent = "";

};


// ================= CHECK USERNAME =================

const checkUsername = () => {

    const username = usernameEL.value.trim();

    const min = 3;

    const max = 25;


    if (!isRequired(username)) {

        showError(usernameEL, "Username cannot be blank");

        return false;

    }


    if (!isUsernameValid(username)) {

        showError(
            usernameEL,
            "Username can contain only letters and spaces"
        );

        return false;

    }


    if (!isBetween(username.length, min, max)) {

        showError(
            usernameEL,
            `Username must be between ${min} and ${max} characters`
        );

        return false;

    }


    showSuccess(usernameEL);

    return true;

};


// ================= CHECK EMAIL =================

const checkEmail = () => {

    const email = emailEL.value.trim();


    if (!isRequired(email)) {

        showError(emailEL, "Email cannot be blank");

        return false;

    }


    if (!isEmailValid(email)) {

        showError(
            emailEL,
            "Please enter a valid email address"
        );

        return false;

    }


    showSuccess(emailEL);

    return true;

};


// ================= CHECK PASSWORD =================

const checkPassword = () => {

    const password = passwordEL.value;


    if (!isRequired(password)) {

        showError(
            passwordEL,
            "Password cannot be blank"
        );

        return false;

    }


    if (!isPasswordValid(password)) {

        showError(
            passwordEL,
            "Password must contain at least 8 characters, uppercase, lowercase, number and special character"
        );

        return false;

    }


    showSuccess(passwordEL);

    return true;

};


// ================= CHECK CONFIRM PASSWORD =================

const checkConfirmPassword = () => {

    const confirmPassword = confirmPasswordEL.value;

    const password = passwordEL.value;


    if (!isRequired(confirmPassword)) {

        showError(
            confirmPasswordEL,
            "Confirm Password cannot be blank"
        );

        return false;

    }


    if (password !== confirmPassword) {

        showError(
            confirmPasswordEL,
            "Passwords do not match"
        );

        return false;

    }


    showSuccess(confirmPasswordEL);

    return true;

};


// ================= FORM SUBMIT =================

form.addEventListener("submit", function(e) {

    e.preventDefault();


    const usernameValid = checkUsername();

    const emailValid = checkEmail();

    const passwordValid = checkPassword();

    const confirmPasswordValid = checkConfirmPassword();


    const isFormValid =
        usernameValid &&
        emailValid &&
        passwordValid &&
        confirmPasswordValid;


    if (isFormValid) {

        alert("Welcome to HomeAura! Account created successfully!");
}

        form.reset();


        document
            .querySelectorAll("#sign-up .success")
            .forEach(field => {

                field.classList.remove("success");

            });

    }

);


// ================= LIVE VALIDATION =================

form.addEventListener("input", function(e) {

    switch (e.target.id) {


        case "username":

            checkUsername();

            break;


        case "email":

            checkEmail();

            break;


        case "password":

            checkPassword();


            if (confirmPasswordEL.value !== "") {

                checkConfirmPassword();

            }

            break;


        case "confirmpassword":

            checkConfirmPassword();

            break;

    }
    if (nameValid && emailValid && passwordValid && confirmPasswordValid) {
    alert("Account created successfully!");
}

});