const user_password = document.getElementById("password");
const x = document.getElementById("password-check");

function valid_password() {
    if (password.length > 8) {
        if (/\d/.test(user_password)) {
            if (/[!@#$%^&*(),.?":{}|<>]/.test(user_password)) {
                x.textContent = "Password is valid.";
            }
        }
    }
    x.textContent = "Password is invalid. Make sure there is a special character, a number, and that it is longer than 8 characters";
}