
const totalProductsElement = document.getElementById("total-products");
const totalOrdersElement = document.getElementById("total-orders");
const pendingOrdersElement = document.getElementById("pending-orders");
const totalRevenueElement = document.getElementById("total-revenue");

const recentOrdersElement = document.getElementById("recent-orders");
const bestProductsElement = document.getElementById("best-selling-products");
const salesChartElement = document.getElementById("sales-chart");
const emptyMessage = document.getElementById("dashboard-empty");

function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);
}

function getOrders() {
    return JSON.parse(localStorage.getItem("monoOrders") || "[]");
}

function getRevenue(orders) {
    return orders
        .filter(order => order.status !== "Cancelled")
        .reduce((total, order) => total + order.total, 0);
}

function renderStatistics() {
    const orders = getOrders();

    totalProductsElement.textContent = products.length;
    totalOrdersElement.textContent = orders.length;

    pendingOrdersElement.textContent = orders.filter(
        order => order.status === "Pending"
    ).length;

    totalRevenueElement.textContent = formatPrice(
        getRevenue(orders)
    );
}

function renderRecentOrders() {
    const orders = [...getOrders()]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    recentOrdersElement.innerHTML = "";
    emptyMessage.hidden = orders.length !== 0;

    orders.forEach(order => {
        const row = document.createElement("tr");

        const statusClass = order.status.toLowerCase();

        row.innerHTML = `
            <td>${order.orderId}</td>
            <td>${order.customer.name}</td>
            <td>${new Date(order.date).toLocaleDateString("id-ID")}</td>
            <td>${formatPrice(order.total)}</td>
            <td>
                <span class="status-label ${statusClass}">
                    ${order.status}
                </span>
            </td>
        `;

        recentOrdersElement.appendChild(row);
    });
}

function renderSalesChart() {
    const orders = getOrders();
    const today = new Date();
    const days = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setHours(0, 0, 0, 0);
        date.setDate(today.getDate() - i);

        const nextDate = new Date(date);
        nextDate.setDate(date.getDate() + 1);

        const revenue = orders
            .filter(order => {
                const orderDate = new Date(order.date);

                return order.status !== "Cancelled" &&
                    orderDate >= date &&
                    orderDate < nextDate;
            })
            .reduce((total, order) => total + order.total, 0);

        days.push({
            label: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            revenue
        });
    }

    const maxRevenue = Math.max(
        ...days.map(day => day.revenue),
        1
    );

    salesChartElement.innerHTML = days.map(day => {
        const height = (day.revenue / maxRevenue) * 100;

        return `
            <div class="chart-column">
                <div
                    class="chart-bar"
                    style="height: ${height}%"
                    title="${formatPrice(day.revenue)}"
                ></div>
                <span>${day.label}</span>
            </div>
        `;
    }).join("");
}

function renderBestSellingProducts() {
    const sales = {};

    getOrders()
        .filter(order => order.status !== "Cancelled")
        .forEach(order => {
            order.items.forEach(item => {
                if (!sales[item.productId]) {
                    sales[item.productId] = {
                        name: item.name,
                        quantity: 0
                    };
                }

                sales[item.productId].quantity += item.quantity;
            });
        });

    const bestSelling = Object.values(sales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    if (bestSelling.length === 0) {
        bestProductsElement.innerHTML = `
            <div class="dashboard-empty">
                No sales data available yet.
            </div>
        `;
        return;
    }

    bestProductsElement.innerHTML = bestSelling.map(item => `
        <div class="best-product">
            <div class="best-product-info">
                <strong>${item.name}</strong>
                <small>${item.quantity} units sold</small>
            </div>

            <span>${item.quantity}</span>
        </div>
    `).join("");
}

function renderDashboardDate() {
    document.getElementById("dashboard-date").textContent =
        new Date().toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

function renderDashboard() {
    renderDashboardDate();
    renderStatistics();
    renderRecentOrders();
    renderSalesChart();
    renderBestSellingProducts();
}

renderDashboard();
