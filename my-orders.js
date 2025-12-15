import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const ordersList = document.getElementById("ordersList");

onAuthStateChanged(window.auth, async (user) => {
  if (!user) {
    alert("Please login to view orders");
    window.location.href = "index.html";
    return;
  }

  try {
    const q = query(
      collection(window.db, "orders"),
      where("userId", "==", user.uid)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      ordersList.innerHTML = "<p>No orders found.</p>";
      return;
    }

    ordersList.innerHTML = "";

    snapshot.forEach(docSnap => {
      const order = docSnap.data();

      const div = document.createElement("div");
      div.className = "order-card";

      div.innerHTML = `
        <h4>Order ID: ${docSnap.id}</h4>

        <p>
          <b>Status:</b>
          <span class="status ${order.status}">
            ${order.status}
          </span>
        </p>

        <p><b>Total:</b> ₹${order.total}</p>
        <p><b>Payment:</b> ${order.paymentMethod || "N/A"}</p>
        <p><b>Date:</b> ${
          order.createdAt
            ? order.createdAt.toDate().toLocaleString()
            : "N/A"
        }</p>

        <hr>

        ${order.items.map(item =>
          `<p>${item.name} × ${item.quantity}</p>`
        ).join("")}

        ${
          order.status === "Pending"
            ? `<button class="cancel-btn" data-id="${docSnap.id}">
                 Cancel Order
               </button>`
            : ""
        }
      `;

      ordersList.appendChild(div);
    });

  } catch (err) {
    console.error("LOAD ORDERS ERROR:", err);
    ordersList.innerHTML = "<p>Failed to load orders.</p>";
  }
});

/* ✅ CANCEL ORDER HANDLER */
document.addEventListener("click", async (e) => {
  if (e.target.classList.contains("cancel-btn")) {
    const orderId = e.target.dataset.id;

    if (confirm("Cancel this order?")) {
      await deleteDoc(doc(window.db, "orders", orderId));
      alert("Order cancelled");
      location.reload();
    }
  }
});
