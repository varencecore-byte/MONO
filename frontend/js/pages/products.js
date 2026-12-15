
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // MONO - CUSTOMER PRODUCT CATALOG
    // ==========================================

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


    // ==========================================
    // GET LATEST ADMIN PRODUCTS
    // ==========================================

    function getCatalogProducts() {

        try {

            const savedProducts = localStorage.getItem("monoProducts");

            if (savedProducts === null) {
                return [];
            }

            const parsedProducts = JSON.parse(savedProducts);

            if (!Array.isArray(parsedProducts)) {
                console.error("MONO: Invalid product data.");
                return [];
            }

            return parsedProducts.filter(product =>
                product &&
                product.status !== "inactive" &&
                product.status !== "deleted"
            );

        } catch (error) {

            console.error("MONO: Unable to load products:", error);
            return [];

        }

    }


    // ==========================================
    // HELPERS
    // ==========================================

    function formatPrice(price) {

        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }).format(Number(price) || 0);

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


    // ==========================================
    // LOAD CATEGORIES
    // ==========================================

    function loadCategories() {

        const currentCategory = categoryFilter.value;
        const products = getCatalogProducts();

        const categories = [
            ...new Set(
                products
                    .map(product => product.category)
                    .filter(Boolean)
            )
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

        categoryFilter.value = categories.includes(currentCategory)
            ? currentCategory
            : "all";

    }


    // ==========================================
    // RENDER CATALOG
    // ==========================================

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


        // SORTING

        if (sorting === "low-high") {
            filteredProducts.sort((a, b) =>
                Number(a.price) - Number(b.price)
            );
        }

        if (sorting === "high-low") {
            filteredProducts.sort((a, b) =>
                Number(b.price) - Number(a.price)
            );
        }

        if (sorting === "name") {
            filteredProducts.sort((a, b) =>
                String(a.name || "").localeCompare(String(b.name || ""))
            );
        }


        // CLEAR CATALOG

        catalogContainer.innerHTML = "";

        productCount.textContent =
            `Showing ${filteredProducts.length} products`;

        emptyState.hidden = filteredProducts.length !== 0;

        if (filteredProducts.length === 0) return;


        // PRODUCT CARDS

        filteredProducts.forEach(product => {

            const card = document.createElement("article");

            card.className = "catalog-product";

            const productImage = escapeHTML(
                product.image ||
                "https://placehold.co/600x600?text=No+Image"
            );

            const productName = escapeHTML(product.name);
            const productCategory = escapeHTML(product.category);
            const productPrice = formatPrice(product.price);
            const productId = encodeURIComponent(product.id);

            card.innerHTML = `

                <div class="catalog-product-image">

                    <img
                        src="${productImage}"
                        alt="${productName}"
                        loading="lazy"
                    >

                </div>

                <div class="catalog-product-info">

                    <span>${productCategory}</span>

                    <h3>${productName}</h3>

                    <p class="catalog-product-price">
                        ${productPrice}
                    </p>

                    <a href="product-detail.html?id=${productId}">
                        View Details
                    </a>

                </div>

            `;

            catalogContainer.appendChild(card);

        });

    }


    // ==========================================
    // EVENTS
    // ==========================================

    searchInput.addEventListener("input", renderCatalog);

    categoryFilter.addEventListener("change", renderCatalog);

    sortFilter.addEventListener("change", renderCatalog);


    // ==========================================
    // CROSS-TAB SYNCHRONIZATION
    // ==========================================

    window.addEventListener("storage", function (event) {

        if (event.key === "monoProducts") {
            loadCategories();
            renderCatalog();
        }

    });


    // ==========================================
    // INITIALIZE
    // ==========================================

    loadCategories();
    renderCatalog();

});
