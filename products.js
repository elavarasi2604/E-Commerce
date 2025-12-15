/* ===== READ CATEGORY FROM URL (HOME → PRODUCTS) ===== */
const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category") || "all";

/* ===== DOM ELEMENTS ===== */
const productGrid = document.getElementById("productGrid");
const categories = document.querySelectorAll(".category");
const cartCountEl = document.getElementById("cartCount");

/* ===== PRODUCT DATA ===== */
const products = [
  { id: 1, name: "Smart Watch", price: 1999, category: "electronics", img: "https://i.pinimg.com/736x/d5/38/d1/d538d17b7b6ea2130ceb006c4e117ed8.jpg" },
  { id: 2, name: "Headphones", price: 999, category: "electronics", img: "https://i.pinimg.com/1200x/ba/e7/85/bae78594bec550c138b1af92a2f57642.jpg" },
  { id: 3, name: "T-Shirt", price: 599, category: "fashion", img: "https://i.pinimg.com/1200x/0c/23/56/0c2356d9f738f780286bf0fdff4e82c1.jpg" },
  { id: 4, name: "Shoes", price: 2499, category: "footwear", img: "https://i.pinimg.com/736x/83/35/20/833520c0956fa7e47e56c4beb38fd864.jpg" }
];

/* ===== DISPLAY PRODUCTS ===== */
function displayProducts(category = "all") {
  productGrid.innerHTML = "";

  const filtered =
    category === "all"
      ? products
      : products.filter(p => p.category === category);

  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.img}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button>Add to Cart</button>
    `;

    /* 🔥 ADD TO CART BUTTON */
    card.querySelector("button").addEventListener("click", () => {
      addToCart(product);
    });

    productGrid.appendChild(card);
  });
}

/* ===== ADD TO CART LOGIC ===== */
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Product added to cart 🛒");
}

/* ===== UPDATE CART COUNT ===== */
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = 0;

  cart.forEach(item => {
    count += item.quantity;
  });

  if (cartCountEl) {
    cartCountEl.textContent = count;
  }
}

/* ===== CATEGORY CLICK HANDLING ===== */
categories.forEach(cat => {
  cat.addEventListener("click", () => {
    categories.forEach(c => c.classList.remove("active"));
    cat.classList.add("active");
    displayProducts(cat.dataset.category);
  });
});

/* ===== AUTO-ACTIVATE CATEGORY FROM URL ===== */
categories.forEach(cat => {
  if (cat.dataset.category === selectedCategory) {
    cat.classList.add("active");
  }
});

/* ===== ACTIVE NAV MENU ===== */
const navLinks = document.querySelectorAll(".nav-link");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

/* ===== INITIAL LOAD ===== */
displayProducts(selectedCategory);
updateCartCount();
