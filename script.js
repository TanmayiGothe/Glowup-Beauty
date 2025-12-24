function login(event) {
    event.preventDefault();
    document.getElementById("loginMsg").innerText =
        "Login successful! Redirecting...";
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
} 
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let name = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = name.includes(input) ? "block" : "none";
    });
}

// Get cart from localStorage or initialize empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item added to cart!");
}

// Display cart items
function displayCart() {
    let cartItems = document.getElementById("cartItems");
    let total = 0;

    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <p>${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button></p>
        `;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
} 
function placeOrder(event) {
    event.preventDefault();
    localStorage.removeItem("cart");
    document.getElementById("orderMsg").innerText =
        "Order placed successfully! 💖";
}


// Feedback form submission
function submitFeedback(event) {
    event.preventDefault();
    document.getElementById("successMsg").innerText =
        "Thank you for your feedback!";
}

// Load cart when cart page opens
displayCart();
