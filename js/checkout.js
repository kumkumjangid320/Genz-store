let cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

let total = 0;

if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
}

cart.forEach(function(item) {

    let subtotal = item.price * item.quantity;
    total += subtotal;

    checkoutItems.innerHTML += `
        <div class="cart-product">
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ₹${subtotal}</p>
        </div>
    `;

});

checkoutTotal.textContent = "Total: ₹" + total;

const customerForm = document.getElementById("customer-form");

customerForm.addEventListener("submit", function(event) {

    event.preventDefault();
    const name = document.getElementById("customer-name").value.trim();

const email = document.getElementById("customer-email").value.trim();

const address = document.getElementById("customer-address").value.trim();
if (name === "" || email === "" || address === "") {
    alert("Please fill all customer details!");
    return;
}
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    alert("Please enter a valid email address!");
    return;
}
const namePattern = /^[A-Za-z ]+$/;

if (!namePattern.test(name)) {
    alert("Please enter a valid name!");
    return;
}
if (address.length < 10) {
    alert("Please enter a complete delivery address!");
    return;
}
localStorage.removeItem("cart");
    alert("Your order has been placed successfully!");
    window.location.href = "order-success.html";

});
