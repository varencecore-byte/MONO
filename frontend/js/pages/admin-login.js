
(function () {
    const loginForm = document.getElementById("admin-login-form");

    if (!loginForm) return;

    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");
    const errorElement = document.getElementById("login-error");
    const loginButton = document.getElementById("login-button");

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

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            showError("Please complete all fields.");
            return;
        }

        loginButton.disabled = true;
        loginButton.textContent = "Signing In...";

        showError("Admin authentication service is not connected yet.");

        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    });
})();
