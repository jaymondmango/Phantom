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
                password_text.textContent = "Password is valid.";
                document.querySelector("#password-check").style.color = "Green";
                document.querySelector("#password-check").style.fontsize = "0.5rem";
            }
        }
    } else {
        password_text.textContent = "Password is invalid. Have the password length at at least 8, have a number, and have a special character";
        document.querySelector("#password-check").style.color = "Red";
    }
}

function valid_username() {
    let username = user_username.value;

    if (username.length > 3 && username.length < 30) {
        if (/^[a-z0-9_-]+$/.test(username)) {
            username_text.textContent = "Username is valid.";
            document.querySelector("#username-check").style.color = "Green";
        }
    } else {       
        username_text.textContent = "Username is invalid. Make sure that the username is between the lengths of 3 and 29 (inclusive) letters, and the username contains only lowercase letters, numbers, and underscore or hyphen.";
        document.querySelector("#username-check").style.color = "Red";
    }
}

function valid_name() {
    let name = user_name.value;

    if (name.length > 1) {
        name_text.textContent = "Name is valid.";
        document.querySelector("#name-check").style.color = "Green";
    } else {
        name_text.textContent = "Name is invalid.";
        document.querySelector("#name-check").style.color = "Red";
    }
}

function valid_email() {
    let email = user_email.value;

    if (email.length > 1) {
        email_text.textContent = "Email is valid";
        document.querySelector("#email-check").style.color = "Green";
    } else {
        email_text.textContent = "Email is invalid";
        document.querySelector("#email-check").style.color = "Red";
    }
}

const button = document.querySelector("#submit-button");

button.addEventListener("click", (event) => {
    event.preventDefault();
    valid_username();
    valid_password();
    valid_name();
    valid_email();
});