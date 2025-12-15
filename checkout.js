import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* ---------- ORDER SUMMARY ---------- */
const summaryItems = document.getElementById("summaryItems");
const totalAmount = document.getElementById("totalAmount");

const cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

summaryItems.innerHTML = "";

cart.forEach(item => {
  const div = document.createElement("div");
  div.className = "summary-item";
  div.innerHTML = `
    <span>${item.name} × ${item.quantity}</span>
    <span>₹${item.price * item.quantity}</span>
  `;
  summaryItems.appendChild(div);
  total += item.price * item.quantity;
});

totalAmount.textContent = `₹${total}`;

/* ---------- PLACE ORDER ---------- */
document.querySelector(".checkout-form").addEventListener("submit", async e => {
  e.preventDefault();

  /* Check login */
  const user = window.auth.currentUser;
  if (!user) {
    alert("Please login to place order");
    return;
  }

  /* Check cart */
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  /* Get form values */
  const name = document.querySelector('input[placeholder="Full Name"]').value;
  const address = document.querySelector('input[placeholder="Address"]').value;
  const city = document.querySelector('input[placeholder="City"]').value;
  const pincode = document.querySelector('input[placeholder="Pincode"]').value;
  const paymentMethod =
    document.querySelector('input[name="payment"]:checked').nextElementSibling.innerText;

  try {
    const docRef = await addDoc(collection(window.db, "orders"), {
      userId: user.uid,
      name,
      address,
      city,
      pincode,
      paymentMethod,
      items: cart,
      total,
      status: "Pending",   // ✅ ADD THIS
      createdAt: serverTimestamp()
    });


    console.log("ORDER SAVED:", docRef.id);

    /* Clear cart */
    localStorage.removeItem("cart");

    /* Redirect */
    window.location.href = "success.html";

  } catch (err) {
    console.error("FIRESTORE ERROR:", err);
    alert(err.message);
  }
});
