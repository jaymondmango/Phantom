function valid_password(password) {
    x = getElementById("password-check");
    password = document.getElementById("password").value;  
    if (password.length > 8) {
        if (/\d/.test(password)) {
            if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                x.innerHTML = "Password is valid.";
            }
        }
    }
    x.innerHTML = "Password is invalid. Make sure there is a special character, a number, and that it is longer than 8 characters"
}

valid_password(document.getElementById("password").value);