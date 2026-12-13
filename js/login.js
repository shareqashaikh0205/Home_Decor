const emailEL = document.querySelector("#email");

const passwordEL = document.querySelector("#password");

const form = document.querySelector("#Login");


const isRequired = value => value.trim() !== "";



const isEmailValid = email => {

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return re.test(email);

};


const isPasswordValid = password => {

    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return re.test(password);

};




const showError = (input, message) => {

    const formField = input.parentElement;

    formField.classList.remove("success");

    formField.classList.add("error");

    const error = formField.querySelector("small");

    error.textContent = message;

}; 



const showSuccess = input => {

    const formField = input.parentElement;

    formField.classList.remove("error");

    formField.classList.add("success");

    const error = formField.querySelector("small");

    error.textContent = "";

};



const checkEmail = () => {

    const email = emailEL.value.trim();


    if (!isRequired(email)) {

        showError(emailEL, "Email cannot be blank");

        return false;

    }


    if (!isEmailValid(email)) {

        showError(emailEL, "Please enter a valid email address");

        return false;

    }


    showSuccess(emailEL);

    return true;

};




const checkPassword = () => {

    const password = passwordEL.value;


    if (!isRequired(password)) {

        showError(passwordEL, "Password cannot be blank");

        return false;

    }


    if (!isPasswordValid(password)) {

        showError(
            passwordEL,
            "Password must contain 8 characters, uppercase, lowercase, a number and a special character (@$!%*?&)"
        );

        return false;

    }


    showSuccess(passwordEL);

    return true;

};



form.addEventListener("submit", function (e) {

    e.preventDefault();


    const emailValid = checkEmail();

    const passwordValid = checkPassword();


    if (emailValid && passwordValid) {

        alert("Login Successful!");

    }

});


form.addEventListener("input", function (e) {

    if (e.target.id === "email") {

        checkEmail();

    }


    if (e.target.id === "password") {

        checkPassword();

    }
    if (emailValid && passwordValid) {
    alert("Login Successful!");
}

});
