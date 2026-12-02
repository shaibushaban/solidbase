// ============================================================================
// SOLIDBASE MATERIALS GH — Shared Cart, Request Modal & Navigation
// ============================================================================

const Cart = {
  items() {
    return SBStore.getCart();
  },
  save(items) {
    SBStore.saveCart(items);
    renderCart();
  },
  add(id) {
    const items = this.items();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.items();
    if (qty <= 0) delete items[id];
    else items[id] = qty;
    this.save(items);
  },
  clear() {
    SBStore.saveCart({});
    renderCart();
  },
  count() {
    return Object.values(this.items()).reduce((a, b) => a + b, 0);
  },
  entries() {
    const products = SBStore.getProducts();
    return Object.entries(this.items())
      .map(([id, qty]) => ({ product: products.find(p => p.id === Number(id)), qty }))
      .filter(e => e.product);
  },
  total() {
    return this.entries().reduce((sum, e) => sum + e.product.price * e.qty, 0);
  }
};

function renderCart() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = Cart.count();
  });

  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!list || !totalEl) return;

  const entries = Cart.entries();
  if (entries.length === 0) {
    list.innerHTML = `<p class="cart-empty">Your cart is empty. Add building materials to begin.</p>`;
    totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = entries.map(({ product: p, qty }) => `
    <li class="cart-item">
      <div class="cart-thumb">${productMedia(p)}</div>
      <div class="cart-info">
        <strong>${p.name}</strong>
        <span>${formatPrice(p.price)} each</span>
      </div>
      <div class="qty">
        <button aria-label="Decrease" data-qty="${p.id}" data-delta="-1">−</button>
        <span>${qty}</span>
        <button aria-label="Increase" data-qty="${p.id}" data-delta="1">+</button>
      </div>
    </li>
  `).join("");

  totalEl.textContent = formatPrice(Cart.total());
}

function openCart(open) {
  document.body.classList.toggle("cart-open", open);
  const drawer = document.getElementById("cart");
  if (drawer) drawer.setAttribute("aria-hidden", String(!open));
}

function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---------- Request / Checkout / Booking Modal ----------
let activeRequestMeta = {
  type: "Materials",
  itemsSummary: "",
  total: 0,
  fromCart: false
};

function paymentFlowText(type) {
  if (type === "Land") {
    return "Land Deposit Policy: Pay GHS 2,000 Deposit to Reserve, Balance After Inspection & Documents. No Full Payment Online.";
  }
  if (type === "Service") {
    return "Service Payment Flow: Pay 50% Deposit, Balance After Work.";
  }
  return "Materials Payment Flow: Pay Full with MoMo / Card / Pay on Delivery (Free delivery on 50+ bags of Ghacem cement).";
}

function openRequestModal(opts = {}) {
  const modal = document.getElementById("request-modal");
  if (!modal) return;

  activeRequestMeta = {
    type: opts.type || "Materials",
    itemsSummary: opts.itemsSummary || "",
    total: Number(opts.total || 0),
    fromCart: Boolean(opts.fromCart)
  };

  const titleEl = document.getElementById("modal-title");
  const summaryEl = document.getElementById("modal-summary");
  const serviceSelect = document.getElementById("req-service");
  const flowEl = document.getElementById("modal-payment-flow");
  const resultEl = document.getElementById("req-result");
  const formEl = document.getElementById("request-form");

  if (resultEl) resultEl.innerHTML = "";
  if (formEl) formEl.style.display = "block";

  if (titleEl) {
    titleEl.textContent = opts.title || "Request Service / Place Order / Book Inspection";
  }
  if (summaryEl) {
    summaryEl.textContent = activeRequestMeta.itemsSummary
      ? `${activeRequestMeta.itemsSummary}${activeRequestMeta.total ? " — " + formatPrice(activeRequestMeta.total) : ""}`
      : "Fill in your details below. No login or sign up required.";
  }
  if (serviceSelect && opts.serviceType) {
    serviceSelect.value = opts.serviceType;
  }
  if (flowEl) {
    flowEl.textContent = paymentFlowText(activeRequestMeta.type);
  }

  modal.classList.add("open");
}

function closeRequestModal() {
  const modal = document.getElementById("request-modal");
  if (modal) modal.classList.remove("open");
}

function submitOrderRequest(formData) {
  const orderId = SBStore.nextOrderId();
  const serviceType = formData.serviceType || "Material Delivery";
  let reqType = activeRequestMeta.type;
  if (serviceType === "Land Inspection") reqType = "Land";
  else if (serviceType !== "Material Delivery" && !activeRequestMeta.fromCart) reqType = "Service";

  const paymentMethod = formData.paymentMethod || "MTN MoMo";
  const isPayOnDelivery = paymentMethod === "Pay on Delivery";
  const paymentStatus = isPayOnDelivery
    ? "Pay on Delivery"
    : reqType === "Service"
      ? "Pending (50% Deposit)"
      : reqType === "Land"
        ? "Pending (GHS 2,000 Deposit)"
        : "Pending";

  const newOrder = {
    orderId,
    type: reqType,
    customerName: formData.name.trim(),
    phone: formData.phone.trim(),
    email: formData.email.trim(),
    address: formData.address.trim(),
    serviceType,
    itemsSummary: activeRequestMeta.itemsSummary || formData.notes || serviceType,
    total: activeRequestMeta.total || (reqType === "Land" ? 2000 : 0),
    paymentMethod,
    paymentStatus,
    orderStatus: reqType === "Materials" ? "Pending" : "-",
    serviceStatus: reqType === "Service" ? "Booked" : "-",
    landStatus: reqType === "Land" ? "Requested" : "-",
    assignedWorkerId: null,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  const orders = SBStore.getOrders();
  orders.unshift(newOrder);
  SBStore.saveOrders(orders);

  if (activeRequestMeta.fromCart) {
    Cart.clear();
  }
  return newOrder;
}

// ---------- Global Event Delegation ----------
document.addEventListener("click", e => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const id = Number(addBtn.dataset.add);
    const p = SBStore.getProducts().find(x => x.id === id);
    if (!p || !p.inStock) return;
    Cart.add(p.id);
    toast(`${p.name} added to cart`);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const id = Number(qtyBtn.dataset.qty);
    const current = Cart.items()[id] || 0;
    Cart.setQty(id, current + Number(qtyBtn.dataset.delta));
    return;
  }

  if (e.target.closest("[data-cart-open]")) {
    openCart(true);
    return;
  }
  if (e.target.closest("[data-cart-close]")) {
    openCart(false);
    return;
  }

  if (e.target.closest("[data-checkout]")) {
    if (Cart.count() === 0) {
      toast("Your cart is empty");
      return;
    }
    const entries = Cart.entries();
    const summary = entries.map(x => `${x.qty}x ${x.product.name}`).join(", ");
    const total = Cart.total();
    openCart(false);
    openRequestModal({
      title: "Checkout — Place Material Order",
      type: "Materials",
      serviceType: "Material Delivery",
      itemsSummary: summary,
      total,
      fromCart: true
    });
    return;
  }

  const bookServiceBtn = e.target.closest("[data-book-service]");
  if (bookServiceBtn) {
    const svc = bookServiceBtn.dataset.bookService;
    openRequestModal({
      title: `Book Worker — ${svc}`,
      type: "Service",
      serviceType: svc,
      itemsSummary: `${svc} Service Request`,
      total: 0,
      fromCart: false
    });
    return;
  }

  const bookLandBtn = e.target.closest("[data-book-land]");
  if (bookLandBtn) {
    const plot = bookLandBtn.dataset.bookLand;
    openRequestModal({
      title: `Book Free Inspection — ${plot}`,
      type: "Land",
      serviceType: "Land Inspection",
      itemsSummary: plot,
      total: 2000,
      fromCart: false
    });
    return;
  }

  if (e.target.closest("[data-modal-close]")) {
    closeRequestModal();
    return;
  }

  if (e.target.closest(".nav-toggle")) {
    const links = document.querySelector(".nav-links");
    if (links) links.classList.toggle("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    openCart(false);
    closeRequestModal();
  }
});

window.addEventListener("storage", e => {
  if (e.key === "sb_cart_v1") renderCart();
});

document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  try { applyUserMode(localStorage.getItem("sb_user_mode_v1") || "light"); } catch { applyUserMode("light"); }
  const uThemeSel = document.getElementById("user-theme-select");
  if (uThemeSel) {
    uThemeSel.addEventListener("change", e => applyUserMode(e.target.value));
  }
  renderCart();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const reqForm = document.getElementById("request-form");
  if (reqForm) {
    reqForm.addEventListener("submit", ev => {
      ev.preventDefault();
      const order = submitOrderRequest({
        name: document.getElementById("req-name").value,
        phone: document.getElementById("req-phone").value,
        email: document.getElementById("req-email").value,
        address: document.getElementById("req-address").value,
        serviceType: document.getElementById("req-service").value,
        paymentMethod: document.getElementById("req-payment").value
      });
      reqForm.style.display = "none";
      const resultEl = document.getElementById("req-result");
      const trackHref = typeof window.goSpaView === "function"
        ? "#track"
        : `track.html?orderId=${encodeURIComponent(order.orderId)}&phone=${encodeURIComponent(order.phone)}`;
      resultEl.innerHTML = `
        <div class="success-banner">
          <h3>Request Confirmed — Order ID: ${order.orderId}</h3>
          <p><strong>We go call you on WhatsApp to confirm.</strong></p>
          <p>Service/Order: ${order.serviceType} | Payment: ${order.paymentMethod} (${order.paymentStatus})</p>
          <div style="margin-top:0.75rem;display:flex;gap:0.6rem;flex-wrap:wrap;">
            <a class="btn btn-small" href="${trackHref}" data-track-jump="${order.orderId}" data-track-phone="${order.phone}">Track My Order</a>
            <button type="button" class="btn btn-black btn-small" data-modal-close>Done</button>
          </div>
        </div>
      `;
    });
  }
});
