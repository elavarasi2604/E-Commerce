const searchInput = document.getElementById("searchInput");
let currentCategory = "all";

searchInput.addEventListener("input", () => {
  displayProducts(currentCategory, searchInput.value);
});



// 🔥 Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getAuth, 
    onAuthStateChanged, 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔥 Firebase configuration (SAME AS index.html)
const firebaseConfig = {
    apiKey: "AIzaSyC8MUZNnVwUGbocrPhGuGEZKLZM7iWMPiM",
    authDomain: "shopnow-41e7e.firebaseapp.com",
    projectId: "shopnow-41e7e",
    storageBucket: "shopnow-41e7e.firebasestorage.app",
    messagingSenderId: "440575913124",
    appId: "1:440575913124:web:e2c7800ae871f73af54a31"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🔐 Protect Home Page (Auth Guard)
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // If not logged in → redirect to login page
        window.location.href = "index.html";
    }
});

// 🚪 Logout functionality
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.href = "index.html";
    } catch (error) {
        alert("Logout failed: " + error.message);
    }
});


/* ---------------- PRODUCTS DATA ---------------- */

const products = [
    { id:1, name: "Smart Watch", price: "1,999", category: "electronics", img: "https://i.pinimg.com/736x/d5/38/d1/d538d17b7b6ea2130ceb006c4e117ed8.jpg" },
    { id:2, name: "Headphones", price: "999", category: "electronics", img: "https://i.pinimg.com/1200x/ba/e7/85/bae78594bec550c138b1af92a2f57642.jpg" },
    { id:3, name: "T-Shirt", price: "599", category: "fashion", img: "https://i.pinimg.com/1200x/0c/23/56/0c2356d9f738f780286bf0fdff4e82c1.jpg" },
    { id:4, name: "Jeans", price: "1,299", category: "fashion", img: "https://i.pinimg.com/736x/8d/2c/b0/8d2cb041dc8f468ab0b81181d83c0070.jpg" },
    { id:5, name: "Shoes", price: "2,499", category: "footwear", img: "https://i.pinimg.com/736x/83/35/20/833520c0956fa7e47e56c4beb38fd864.jpg" },
    { id:6, name: "Sandals", price: "899", category: "footwear", img: "https://i.pinimg.com/1200x/a2/0f/13/a20f13ef895b7b5e253124e844166cd2.jpg" },
    { id:7, name: "Sunglasses", price: "499", category: "accessories", img: "https://i.pinimg.com/1200x/61/94/90/619490ffcfdd6bbc7fc82b99ce56fd30.jpg" }
];

const productGrid = document.getElementById("productGrid");
const categories = document.querySelectorAll(".category");

/* ---------------- LOAD PRODUCTS ---------------- */

function displayProducts(category, searchText = "") {
  productGrid.innerHTML = "";

  let filteredProducts = products;

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(
      p => p.category === category
    );
  }

  if (searchText) {
    filteredProducts = filteredProducts.filter(
      p => p.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.img}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button>Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      addToCart(product.id);
    });

    productGrid.appendChild(card);
  });
}


function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}



function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
  });

  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
  }
}

// Run on page load
updateCartCount();



/* ---------------- CATEGORY CLICK ---------------- */

categories.forEach(cat => {
  cat.addEventListener("click", () => {
    categories.forEach(c => c.classList.remove("active"));
    cat.classList.add("active");

    currentCategory = cat.dataset.category;
    displayProducts(currentCategory, searchInput.value);
  });
});


/* Load all products initially */
displayProducts("all");

// ===== NAV ACTIVE LINK =====
const navLinks = document.querySelectorAll(".nav-link");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


// ===== STICKY HEADER ON SCROLL =====
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// ===== BREADCRUMB LOGIC =====
const breadcrumbPage = document.getElementById("breadcrumbPage");

if (breadcrumbPage) {
  const page = window.location.pathname.split("/").pop();

  if (page === "home.html") {
    breadcrumbPage.textContent = " / Home";
  } else if (page === "products.html") {
    breadcrumbPage.textContent = " / Products";
  } else if (page === "cart.html") {
    breadcrumbPage.textContent = " / Cart";
  }
}

function goToProducts(category){
  window.location.href = `products.html?category=${category}`;
}

