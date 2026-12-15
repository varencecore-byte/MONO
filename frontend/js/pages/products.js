
document.addEventListener("DOMContentLoaded", () => {
    const catalogContainer = document.getElementById("catalog-products");
    const searchInput = document.getElementById("product-search");
    const categoryFilter = document.getElementById("category-filter");
    const sortFilter = document.getElementById("sort-filter");
    const productCount = document.getElementById("product-count");
    const emptyState = document.getElementById("empty-state");

    if (
        !catalogContainer ||
        !searchInput ||
        !categoryFilter ||
        !sortFilter ||
        !productCount ||
        !emptyState
    ) return;

    function getCatalogProducts() {
        if (typeof getProducts === "function") {
            return getProducts();
        }

        if (typeof products !== "undefined") {
            return products;
        }

        try {
            return JSON.parse(localStorage.getItem("monoProducts")) || [];
        } catch (error) {
            console.error("Unable to load products:", error);
            return [];
        }
    }

    function formatPrice(price) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(price);
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function loadCategories() {
        const currentCategory = categoryFilter.value;
        const products = getCatalogProducts();

        const categories = [
            ...new Set(products.map(product => product.category).filter(Boolean))
        ].sort();

        categoryFilter.innerHTML = `
            <option value="all">All Categories</option>
        `;

        categories.forEach(category => {
            const option = document.createElement("option");

            option.value = category;
            option.textContent = category;

            categoryFilter.appendChild(option);
        });

        if (categories.includes(currentCategory)) {
            categoryFilter.value = currentCategory;
        }
    }

    function renderCatalog() {
        const products = getCatalogProducts();

        const keyword = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        const sorting = sortFilter.value;

        let filteredProducts = products.filter(product => {
            const name = String(product.name || "").toLowerCase();
            const category = String(product.category || "").toLowerCase();

            const matchesSearch =
                name.includes(keyword) ||
                category.includes(keyword);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        if (sorting === "low-high") {
            filteredProducts.sort((a, b) => a.price - b.price);
        }

        if (sorting === "high-low") {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        if (sorting === "name") {
            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        catalogContainer.innerHTML = "";

        productCount.textContent =
            `Showing ${filteredProducts.length} products`;

        emptyState.hidden = filteredProducts.length !== 0;

        filteredProducts.forEach(product => {
            const card = document.createElement("article");

            card.className = "catalog-product";

            card.innerHTML = `
                <div class="catalog-product-image">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                    >
                </div>

                <div class="catalog-product-info">
                    <span>${escapeHTML(product.category)}</span>

                    <h3>${escapeHTML(product.name)}</h3>

                    <p class="catalog-product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <a href="product-detail.html?id=${encodeURIComponent(product.id)}">
                        View Details
                    </a>
                </div>
            `;

            catalogContainer.appendChild(card);
        });
    }

    searchInput.addEventListener("input", renderCatalog);

    categoryFilter.addEventListener("change", renderCatalog);

    sortFilter.addEventListener("change", renderCatalog);

    loadCategories();
    renderCatalog();
});
