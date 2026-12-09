const productPrices = {
    "Croissants": 125,
    "Sourdough": 220,
    "Garlic Bread": 45,
    "Cookies": 25,
    "Cinnamon Rolls": 99,
    "Blueberry Muffins": 75,
    "Chocolate Cupcakes": 55,
    "Banana Bread": 75,
    "Apple Turnovers": 120,
    "Cheese Bread Rolls": 40,
    "Strawberry Shortcake": 245,
    "Sausage Rolls": 85
};

const productSelect = document.getElementById("product");
const quantityInput = document.getElementById("quantity");

// Only run if the order form exists on this page
if (productSelect && quantityInput) {

    // Create a place to show the total
    const totalDisplay = document.createElement("p");
    totalDisplay.id = "order-total";
    totalDisplay.style.fontWeight = "bold";
    totalDisplay.style.fontSize = "18px";
    totalDisplay.style.color = "#a0522d";
    totalDisplay.style.marginTop = "5px";

    // Insert it right after the quantity field
    quantityInput.closest(".form-group").after(totalDisplay);

    function updateTotal() {
        const price = productPrices[productSelect.value] || 0;
        const qty = parseInt(quantityInput.value) || 0;
        const total = price * qty;

        if (total > 0) {
            totalDisplay.textContent = "Total: ₱" + total.toFixed(2);
        } else {
            totalDisplay.textContent = "";
        }
    }

    productSelect.addEventListener("change", updateTotal);
    quantityInput.addEventListener("input", updateTotal);
}














const pickupDate = document.getElementById("pickup-date");

if (pickupDate) {
    // Build today's date as YYYY-MM-DD
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = year + "-" + month + "-" + day;

    // Set the earliest allowed date to today
    pickupDate.min = todayString;
}