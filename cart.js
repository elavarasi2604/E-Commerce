const cartItemsDiv = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* Display Cart */
function displayCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty 🛒</p>";
        totalPriceEl.textContent = 0;
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}">
                <div class="cart-details">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>

                    <div class="qty-box">
                        <button onclick="decreaseQty(${item.id})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQty(${item.id})">+</button>
                    </div>
                </div>

                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
    });

    totalPriceEl.textContent = total;
}

/* Remove Item */
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

/* Load cart on page load */
displayCart();


function increaseQty(id) {
  cart.forEach(item => {
    if (item.id === id) item.quantity++;
  });
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQty(id) {
  cart = cart.map(item => {
    if (item.id === id) item.quantity--;
    return item;
  }).filter(item => item.quantity > 0);

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
