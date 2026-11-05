const form = document.getElementById("reg-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

// Submit Event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const usernameValid = validateUsername();
    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    const confirmPasswordValid = validateConfirmPassword();

    if (
        usernameValid &&
        emailValid &&
        passwordValid &&
        confirmPasswordValid
    ) {
        alert("Registration Successful!");
        form.reset();

        // Hide all error messages after reset
        document.querySelectorAll("small").forEach(small => {
            small.style.visibility = "hidden";
            small.textContent = "";
        });

        document.querySelectorAll("input").forEach(input => {
            input.style.borderColor = "#ccc";
        });
    }
});

// ==========================
// Username Validation
// ==========================
function validateUsername() {

    const value = username.value.trim();

    if (value === "") {
        setError(username, "Username is required");
        return false;
    }

    if (value.length < 3) {
        setError(username, "Username must be at least 3 characters");
        return false;
    }

    if (value.length > 20) {
        setError(username, "Username must not exceed 20 characters");
        return false;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        setError(username, "Only letters, numbers and underscores are allowed");
        return false;
    }

    setSuccess(username);
    return true;
}

// ==========================
// Email Validation
// ==========================
function validateEmail() {

    const value = email.value.trim();

    if (value === "") {
        setError(email, "Email is required");
        return false;
    }

    if (!isEmail(value)) {
        setError(email, "Enter a valid email");
        return false;
    }

    setSuccess(email);
    return true;
}

// ==========================
// Password Validation
// ==========================
function validatePassword() {

    const value = password.value;

    if (value === "") {
        setError(password, "Password is required");
        return false;
    }

    if (value.length < 8) {
        setError(password, "Password must be at least 8 characters");
        return false;
    }

    if (!/[A-Z]/.test(value)) {
        setError(password, "Must contain an uppercase letter");
        return false;
    }

    if (!/[a-z]/.test(value)) {
        setError(password, "Must contain a lowercase letter");
        return false;
    }

    if (!/[0-9]/.test(value)) {
        setError(password, "Must contain a number");
        return false;
    }

    setSuccess(password);
    return true;
}

// ==========================
// Confirm Password Validation
// ==========================
function validateConfirmPassword() {

    const value = confirmPassword.value;

    if (value === "") {
        setError(confirmPassword, "Confirm your password");
        return false;
    }

    if (value !== password.value) {
        setError(confirmPassword, "Passwords do not match");
        return false;
    }

    setSuccess(confirmPassword);
    return true;
}

// ==========================
// Display Error
// ==========================
function setError(input, message) {

    const small = input.nextElementSibling;

    small.textContent = message;
    small.style.visibility = "visible";

    input.style.borderColor = "red";
}

// ==========================
// Display Success
// ==========================
function setSuccess(input) {

    const small = input.nextElementSibling;

    small.textContent = "";
    small.style.visibility = "hidden";

    input.style.borderColor = "green";
}

// ==========================
// Email Checker
// ==========================
function isEmail(email) {

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

// ==========================
// Real-Time Validation
// ==========================
username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);
/*const form = document.getElementById("reg-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");


// Runs when the Register button is clicked
form.addEventListener("submit", function (e) {
    e.preventDefault();

    checkInputs();
    
    if(isRequiredValid) {
        const isUsernameValid = checklength(username, 3, 15);
        const isEmailValid = checkEmail(email);
        const isPasswordValid = checklength(password, 6, 25);
        const isConfirmPasswordValid = checklength(confirmPassword, 6, 25);
    }
      let valid = true;

    if (!isUsernameValid) {
    setError(username, "Username is required");
    valid = false;
    }



   if (valid) {
    alert("Registration Successful!");
    form.submit();
    }
    
});



/*function checklength(input, min, max) {
    if (input.value.length < min) {
        setError(input, `${getFieldName(input)} must be at least ${min} characters`);
        return false;
    } else if (input.value.length > max) {
        setError(input, `${getFieldName(input)} must be at most ${max} characters`);
        return false;
    } else {
        setSuccess(input);
        return true;
    }
}*/

// Validate all inputs
function checkInputs() {

    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();

    // Username
    /*if (usernameValue === "") {
        setError(username, "Username is required");
    } else {
        setSuccess(username);
    }*/
   function validateUsername() {

    const value = username.value.trim();

    if (value === "") {
        setError(username, "Username is required");
    }
    else if (value.length < 3) {
        setError(username, "Username must be at least 3 characters");
    }
    else if (value.length > 20) {
        setError(username, "Username must not exceed 20 characters");
    }
    else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        setError(username, "Only letters, numbers and underscores are allowed");
    }
    else {
        setSuccess(username);
    }

   }

    // Email
    if (emailValue === "") {
        setError(email, "Email is required");
    } else if (!isEmail(emailValue)) {
        setError(email, "Email is not valid");
    } else {
        setSuccess(email);
    }

    // Password
    /*if (passwordValue === "") {
        setError(password, "Password is required");
    } else if (passwordValue.length < 6) {
        setError(password, "Password must be at least 6 characters");
    } else {
        setSuccess(password);
    }*/function validatePassword() {

    const value = password.value;

    if (value === "") {
        setError(password, "Password is required");
    }
    else if (value.length < 8) {
        setError(password, "Password must be at least 8 characters");
    }
    else if (!/[A-Z]/.test(value)) {
        setError(password, "Must contain an uppercase letter");
    }
    else if (!/[a-z]/.test(value)) {
        setError(password, "Must contain a lowercase letter");
    }
    else if (!/[0-9]/.test(value)) {
        setError(password, "Must contain a number");
    }
    else {
        setSuccess(password);
    }

    }

    // Confirm Password
    if (confirmPasswordValue === "") {
        setError(confirmPassword, "Confirm your password");
    } else if (confirmPasswordValue !== passwordValue) {
        setError(confirmPassword, "Passwords do not match");
    } else {
        setSuccess(confirmPassword);
    }

}

// Display an error
/*function setError(input, message) {

    const small = input.nextElementSibling;

    small.innerText = message;
    small.style.visibility = "visible";

    input.style.borderColor = "red";
}*/

function setError(input,message){

    const small=input.nextElementSibling;

    small.textContent=message;
    small.style.visibility="visible";

    input.style.borderColor="red";
}

function setSuccess(input){

    const small=input.nextElementSibling;

    small.style.visibility="hidden";

    input.style.borderColor="green";
}

function isEmail(email){

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


// Display success
function setSuccess(input) {

    const small = input.nextElementSibling;

    small.style.visibility = "hidden";

    input.style.borderColor = "green";
}

// Check email format
function isEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

function setSuccess(input) {

    const small = input.nextElementSibling;

    small.textContent = "";
    small.style.visibility = "hidden";

    input.style.borderColor = "green";
    
}