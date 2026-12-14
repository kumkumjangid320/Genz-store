
document.addEventListener("DOMContentLoaded", function () {

    // Cart Array
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // HTML Elements
    const cartDisplay = document.querySelector(".cart-count");
    const cartButtons = document.querySelectorAll(".product-card button");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");

    // Update Cart Count
    function updateCartCount() {

        let totalItems = cart.reduce(function(sum, item) {
            return sum + item.quantity;
        }, 0);

        if (cartDisplay) {
            cartDisplay.textContent = `Cart (${totalItems})`;
        }
    }

    // Display Cart Products
    function displayCart() {

        if (!cartItems || !cartTotal) return;

        cartItems.innerHTML = "";

        if (checkoutBtn) {
            checkoutBtn.disabled = cart.length === 0;
        }

        let total = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty!</p>";
        }

        cart.forEach(function(item) {

            let subtotal = item.price * item.quantity;
            total += subtotal;

            cartItems.innerHTML += `
                <div class="cart-product">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity('${item.name}', -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity('${item.name}', 1)">+</button>
                    </div>

                    <p>Subtotal: ₹${subtotal}</p>

                    <button onclick="removeItem('${item.name}')">Remove</button>
                </div>
                <hr>
            `;
        });

        cartTotal.textContent = "Total: ₹" + total;
    }

    // Remove Item
    window.removeItem = function(name) {

        cart = cart.filter(function(item) {
            return item.name !== name;
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();
        displayCart();
    };

    // Change Quantity
    window.changeQuantity = function(name, change) {

        const product = cart.find(function(item) {
            return item.name === name;
        });

        if (product) {

            product.quantity += change;

            if (product.quantity <= 0) {
                cart = cart.filter(function(item) {
                    return item.name !== name;
                });
            }
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();
        displayCart();
    };

    // Add to Cart Buttons
    cartButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const card = button.closest(".product-card");

            const name = card.querySelector("h3").textContent;

            const price = Number(
                card.querySelector("p").textContent.replace(/[₹,]/g, "")
            );

            const existingProduct = cart.find(function(item) {
                return item.name === name;
            });

            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();
            displayCart();

            alert(name + " added to cart!");
        });
    });

    // Initial Display
    updateCartCount();
    displayCart();

    // Checkout Button
    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", function() {

            if (cart.length === 0) {
                alert("Your cart is empty!");
            } else {
                window.location.href = "checkout.html";
            }
        });
    }

    // Product Search
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");

    function searchProducts() {

        const searchValue = searchInput.value.trim().toLowerCase();

        const products = document.querySelectorAll(".product-card");

        products.forEach(function(product) {

            const productName = product.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(searchValue)) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });
    }

    // Search Button Click
    if (searchBtn && searchInput) {

        searchBtn.addEventListener("click", searchProducts);
        searchInput.addEventListener("input", searchProducts);

        // Search Using Enter Key
        searchInput.addEventListener("keyup", function(event) {

            if (event.key === "Enter") {
                searchProducts();
            }
        });
    }

});
