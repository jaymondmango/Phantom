const user_password = document.getElementById("password");
let x = document.getElementById("password-check");

function valid_password() {
    let password = user_password.value;

    if (password.length > 7) {
        if (/\d/.test(password)) {
            if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                x.textContent = "Password is valid.";
            }
        }
    } else {
        x.textContent = "Password is invalid.";
    }
}

const button = document.querySelector("#submit-button");

button.addEventListener("click", (event) => {
    event.preventDefault();
    valid_password();
});