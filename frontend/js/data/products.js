
const defaultProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 450000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Premium wireless headphones for everyday listening.",
        stock: 25
    },
    {
        id: 2,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 650000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        description: "Minimal sneakers with a timeless design.",
        stock: 18
    },
    {
        id: 3,
        name: "Modern Backpack",
        category: "Accessories",
        price: 320000,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "A practical backpack for everyday activities.",
        stock: 30
    },
    {
        id: 4,
        name: "Minimalist Chair",
        category: "Home & Living",
        price: 890000,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
        description: "A comfortable chair with a clean modern design.",
        stock: 12
    }
];

// LOAD PRODUCT DATA

let products = [...defaultProducts];

function loadProducts() {
    try {
        const savedProducts = localStorage.getItem("monoProducts");

        if (savedProducts !== null) {
            const parsedProducts = JSON.parse(savedProducts);

            if (Array.isArray(parsedProducts)) {
                products = parsedProducts;
            }
        } else {
            saveProducts(defaultProducts);
        }

    } catch (error) {
        console.error("Unable to load products:", error);
    }

    return products;
}

// SAVE PRODUCT DATA

function saveProducts(updatedProducts) {
    if (!Array.isArray(updatedProducts)) {
        console.error("Product data must be an array.");
        return false;
    }

    try {
        localStorage.setItem(
            "monoProducts",
            JSON.stringify(updatedProducts)
        );

        products = updatedProducts;

        return true;

    } catch (error) {
        console.error("Unable to save products:", error);
        return false;
    }
}

// GET ALL PRODUCTS

function getProducts() {
    return loadProducts();
}

// GET PRODUCT BY ID

function getProductById(productId) {
    return loadProducts().find(
        product => Number(product.id) === Number(productId)
    ) || null;
}

// SHARE FUNCTIONS

window.products = products;
window.loadProducts = loadProducts;
window.saveProducts = saveProducts;
window.getProducts = getProducts;
window.getProductById = getProductById;

// INITIALIZE

loadProducts();
window.products = products;
