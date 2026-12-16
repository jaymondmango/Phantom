const user_password = document.getElementById("password");
let password_text = document.getElementById("password-check");

const user_name = document.getElementById("username");
let username_text = document.getElementById("username-check");

function valid_password() {
    let password = user_password.value;

    if (password.length > 7 && password.length < 21) {
        if (/\d/.test(password)) {
            if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                password_text.textContent = "Password is valid.";
            }
        }
    } else {
        password_text.textContent = "Password is invalid. Have the password length at at least 8, have a number, and have a special character";
    }
}

function valid_username() {
    let username = user_name.value;

    if (username.length > 3 && username.length < 30) {
        if (/^[a-z0-9_-]+$/.test(username)) {
            username_text.textContent = "Username is valid.";
        }
    } else {
        username_text.textContent = "Username is invalid. Make sure that the username is between the lengths of 3 and 29 (inclusive) letters, and the username contains only lowercase letters, numbers, and underscore or hyphen.";
    }
}

const button = document.querySelector("#submit-button");

button.addEventListener("click", (event) => {
    event.preventDefault();
    valid_username();
    valid_password();
});