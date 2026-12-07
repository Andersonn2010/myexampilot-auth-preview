// Login Page: Show/Hide Password

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        togglePassword.setAttribute("aria-label", "Show password");
    }

});

// Login Form Feedback

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

const loginButton = document.querySelector(".login-button");
const buttonText = loginButton.querySelector(".button-text");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Start loading state
    loginButton.disabled = true;
    loginButton.setAttribute("aria-busy", "true");
    buttonText.textContent = "Logging in...";

    // Clear password
    passwordInput.value = "";

    // Simulate login processing
    setTimeout(function () {

        loginMessage.textContent = "Login is not connected to the server yet.";
        loginMessage.style.display = "block";
        loginMessage.style.backgroundColor = "#FEF3C7";
        loginMessage.style.color = "#92400E";
        loginMessage.style.border = "1px solid #FCD34D";

        // Restore login button
        loginButton.disabled = false;
        loginButton.removeAttribute("aria-busy");
        buttonText.textContent = "Log In";

    }, 1500);
});

// Clear Login Message When User Edits Form

loginForm.addEventListener("input", function () {
    loginMessage.textContent = "";
    loginMessage.style.display = "none";
});