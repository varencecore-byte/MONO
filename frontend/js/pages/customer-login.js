
(function () {
    const loginForm = document.getElementById("customer-login-form");

    if (!loginForm) return;

    const emailInput = document.getElementById("customer-email");
    const passwordInput = document.getElementById("customer-password");
    const errorElement = document.getElementById("customer-login-error");
    const loginButton = document.getElementById("customer-login-button");

    function showError(message) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
    }

    function clearError() {
        errorElement.textContent = "";
        errorElement.style.display = "none";
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        clearError();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!email || !password) {
            showError("Please complete all fields.");
            return;
        }

        loginButton.disabled = true;
        loginButton.textContent = "Signing In...";

        showError("Customer authentication is not connected yet.");

        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    });
})();
