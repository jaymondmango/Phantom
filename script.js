// Checker for sign up
const user_name = document.getElementById("name");
let name_text = document.getElementById("name-check");

const user_username = document.getElementById("username");
let username_text = document.getElementById("username-check");

const user_email = document.getElementById("email");
let email_text = document.getElementById("email-check");

const user_password = document.getElementById("password");
let password_text = document.getElementById("password-check");

function valid_password() {
    let password = user_password.value;

    if (password.length > 7 && password.length < 21) {
        if (/\d/.test(password)) {
            if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                password_text.textContent = "";
            }
        }
    } else {
        password_text.textContent = "Password is invalid. Have the password length at at least 8, have a number, and have a special character.";
        document.querySelector("#password-check").style.color = "Red";
    }
}

function valid_username() {
    let username = user_username.value;

    if (username.length > 3 && username.length < 30) {
        if (/^[a-z0-9_-]+$/.test(username)) {
            username_text.textContent = "";
        }
    } else {       
        username_text.textContent = "Username is invalid. Make sure that the username is between the lengths of 3 and 29 (inclusive) letters, and the username contains only lowercase letters, numbers, and underscore or hyphen.";
        document.querySelector("#username-check").style.color = "Red";
    }
}

function valid_name() {
    let name = user_name.value;

    if (name.length > 3) {
        name_text.textContent = "";
    } else {
        name_text.textContent = "Please enter a valid name.";
        document.querySelector("#name-check").style.color = "Red";
    }
}

function valid_email() {
    let email = user_email.value;

    if (email.length > 1) {
        if (/@/.test(email) && /\./.test(email)) {
            email_text.textContent = "";
        }
    } else {
        email_text.textContent = "Email is invalid. Please include an @ symbol and a domain.";
        document.querySelector("#email-check").style.color = "Red";
    }
}

const button = document.querySelector("#submit-button");

if (button) {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        valid_username();
        valid_password();
        valid_name();
        valid_email();
});
}

// Learn More Button
function scrollToLearnMore() {
    document.getElementById("learn-more").scrollIntoView({
        behavior: "smooth"
    });
}

// Log In Pop Up
const openLogIn = document.getElementById("open-log-in");
const overlay = document.getElementById("overlay");

openLogIn.addEventListener("click", (event) => {
    event.preventDefault();
    overlay.style.display = "flex";
});

overlay.addEventListener("click", (event) => {
    event.preventDefault();
    if (event.target === overlay) {
        overlay.style.display = "none";
    }
});