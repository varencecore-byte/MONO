const productContainer = document.getElementById("featured-products");

function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);
}

function renderProducts() {
    if (!productContainer) return;

    productContainer.innerHTML = "";

    products.slice(0, 4).forEach(product => {
        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <a href="customer/product-detail.html?id=${product.id}"
                   class="product-link">
                    View Details
                </a>
            </div>
        `;

        productContainer.appendChild(productCard);
    });
}

renderProducts();