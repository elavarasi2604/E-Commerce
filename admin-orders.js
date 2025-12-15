import {
  collection,
  getDocs,
  updateDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const ADMIN_EMAIL = "admin@shopnow.com";
const ordersList = document.getElementById("ordersList");

onAuthStateChanged(window.auth, async (user) => {
  if (!user || user.email !== ADMIN_EMAIL) {
    alert("Admin access only");
    window.location.href = "index.html";
    return;
  }

  const snapshot = await getDocs(collection(window.db, "orders"));

  ordersList.innerHTML = "";

  snapshot.forEach(docSnap => {
    const order = docSnap.data();

    const div = document.createElement("div");
    div.className = "order-card";

    div.innerHTML = `
      <h4>Order ID: ${docSnap.id}</h4>
      <p>User ID: ${order.userId}</p>
      <p>Total: ₹${order.total}</p>
      <p>Status: <b>${order.status}</b></p>

      ${order.items.map(item =>
        `<p>${item.name} × ${item.quantity}</p>`
      ).join("")}

      ${
        order.status === "Pending"
          ? `<button class="deliver-btn" data-id="${docSnap.id}">
               Mark as Delivered
             </button>`
          : ""
      }
    `;

    ordersList.appendChild(div);
  });
});

/* UPDATE STATUS */
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("deliver-btn")) {
    const orderId = e.target.dataset.id;

    await updateDoc(doc(window.db, "orders", orderId), {
      status: "Delivered"
    });

    alert("Order marked as Delivered");
    location.reload();
  }
});
