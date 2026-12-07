// ===================================
// MYEXAMPILOT - REGISTRATION JAVASCRIPT
// ===================================

// Get the registration form
const registerForm = document.getElementById("registerForm");

// Get the password fields
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");
// Get the password visibility buttons
const toggleRegisterPassword = document.getElementById("toggleRegisterPassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

// Get the registration button
const registerButton = registerForm.querySelector(".register-button");

// Get the Terms and Privacy checkbox
const agreeTerms = document.getElementById("agreeTerms");

// Get the registration message element
const registerMessage = document.getElementById("registerMessage");

// Function to display registration messages
function showRegisterMessage(message, type) {
    registerMessage.textContent = message;
    registerMessage.className = `register-message ${type}`;
}

// Function to clear registration messages
function clearRegisterMessage() {
    registerMessage.textContent = "";
    registerMessage.className = "register-message";
}

// Clear the message when the user starts editing the form
registerForm.addEventListener("input", function() {
    clearRegisterMessage();
});

// Listen for registration form submission
registerForm.addEventListener("submit", function(event) {
    
    // Prevent the page from refreshing
event.preventDefault();
// Clear any previous registration message
clearRegisterMessage();

// Check whether the passwords match
if (registerPassword.value !== confirmPassword.value) {
    showRegisterMessage("Passwords do not match.", "error");
    return;
}

// Check whether the Terms and Privacy checkbox is selected
if (!agreeTerms.checked) {
    showRegisterMessage(
        "Please agree to the Terms of Service and Privacy Policy.",
        "error"
    );
    return;
}

// Display a temporary message when all checks pass
showRegisterMessage(
    "Your information looks good! Registration will be available once the server is connected.",
    "success"
);

});

// Show or hide the registration password
toggleRegisterPassword.addEventListener("click", function() {

    if (registerPassword.type === "password") {
        registerPassword.type = "text";
    } else {
        registerPassword.type = "password";
        toggleRegisterPassword.setAttribute("aria-label", "Hide password");
    }

});

// Show or hide the registration password
toggleConfirmPassword.addEventListener("click", function() {

    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
    } else {
        confirmPassword.type = "password";
        toggleConfirmPassword.setAttribute("aria-label", "Hide password");
    }

});
