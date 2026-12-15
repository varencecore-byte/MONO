
document.addEventListener("DOMContentLoaded", function () {
    const headerActions = document.getElementById("header-actions");

    if (!headerActions) return;

    function updateNavbar() {
        const isLoggedIn = localStorage.getItem("monoCustomerLoggedIn") === "true";

        if (isLoggedIn) {
            headerActions.innerHTML = `
                <a href="customer/profile.html" class="btn btn-secondary">
                    My Account
                </a>
                <button class="btn btn-primary" id="customer-logout">
                    Logout
                </button>
            `;

            document.getElementById("customer-logout")
                .addEventListener("click", function () {
                    localStorage.removeItem("monoCustomerLoggedIn");
                    localStorage.removeItem("monoCustomerUsername");
                    updateNavbar();
                });
        } else {
            headerActions.innerHTML = `
                <a href="customer/login.html" class="btn btn-secondary">
                    Login
                </a>
                <a href="customer/register.html" class="btn btn-primary">
                    Sign Up
                </a>
            `;
        }
    }

    updateNavbar();
});
