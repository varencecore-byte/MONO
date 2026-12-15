
document.addEventListener("DOMContentLoaded", function () {

    const productContainer = document.getElementById("featured-products");

    if (!productContainer) return;

    // LOAD LATEST PRODUCTS
    function getLatestProducts() {
        try {
            const savedProducts = localStorage.getItem("monoProducts");

            if (savedProducts === null) return [];

            const parsedProducts = JSON.parse(savedProducts);

            if (!Array.isArray(parsedProducts)) return [];

            return parsedProducts.filter(product =>
                product &&
                product.status !== "inactive" &&
                product.status !== "deleted"
            );

        } catch (error) {
            console.error("MONO: Failed to load products.", error);
            return [];
        }
    }

    // FORMAT PRICE
    function formatPrice(price) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(Number(price) || 0);
    }

    // PREVENT HTML INJECTION
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // RENDER PRODUCTS
    function renderProducts() {
        const latestProducts = getLatestProducts();

        productContainer.innerHTML = "";

        const featuredProducts = latestProducts.slice(0, 4);

        if (featuredProducts.length === 0) {
            productContainer.innerHTML = `
                <p class="empty-products">
                    No products available at the moment.
                </p>
            `;
            return;
        }

        featuredProducts.forEach(product => {
            const productCard = document.createElement("article");

            productCard.className = "product-card";

            const productId = encodeURIComponent(product.id);
            const productName = escapeHTML(product.name);
            const productImage = escapeHTML(
                product.image ||
                "https://placehold.co/600x600?text=No+Image"
            );
            const productCategory = escapeHTML(product.category);

            productCard.innerHTML = `
                <div class="product-image">
                    <img
                        src="${productImage}"
                        alt="${productName}"
                        loading="lazy"
                    >
                </div>

                <div class="product-info">
                    <span class="product-category">
                        ${productCategory}
                    </span>

                    <h3>${productName}</h3>

                    <p class="product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <a
                        href="customer/product-detail.html?id=${productId}"
                        class="product-link"
                    >
                        View Details
                    </a>
                </div>
            `;

            productContainer.appendChild(productCard);
        });
    }

    // SYNC WHEN DATA CHANGES IN ANOTHER TAB
    window.addEventListener("storage", function (event) {
        if (event.key === "monoProducts") {
            renderProducts();
        }
    });

    // INITIALIZE
    renderProducts();

});
