// ============================================================================
// SOLIDBASE MATERIALS GH — Page Controllers (Home, Shop, Services, Land, Quote, Track, Admin)
// ============================================================================

function initPromoSlider() {
  const track = document.getElementById("promo-track");
  const dotsWrap = document.getElementById("promo-dots");
  if (!track || !dotsWrap) return;

  const banners = SBStore.getBanners();
  let idx = 0;
  let timer = null;

  track.innerHTML = banners.map(b => {
    const href = typeof window.goSpaView === "function" ? "#" + (b.spaView || "shop") : b.target;
    const spaAttr = typeof window.goSpaView === "function" ? `data-spa="${b.spaView || "shop"}"` : "";
    if (b.image) {
      return `
        <a class="promo-slide promo-slide-img" href="${href}" ${spaAttr} aria-label="${b.text}">
          <img src="${b.image}" alt="${b.text}">
        </a>`;
    }
    return `
      <div class="promo-slide">
        <span class="promo-tag">${b.tag}</span>
        <span class="promo-text">${b.text}</span>
        <a class="btn btn-small" href="${href}" ${spaAttr}>${b.cta}</a>
      </div>`;
  }).join("");

  dotsWrap.innerHTML = banners.map((_, i) => `<button class="promo-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Banner ${i + 1}"></button>`).join("");

  function go(n) {
    idx = (n + banners.length) % banners.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dotsWrap.querySelectorAll(".promo-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 4500);
  }

  const prev = document.getElementById("promo-prev");
  const next = document.getElementById("promo-next");
  if (prev) prev.onclick = () => { go(idx - 1); startAuto(); };
  if (next) next.onclick = () => { go(idx + 1); startAuto(); };
  dotsWrap.onclick = e => {
    const btn = e.target.closest("[data-slide]");
    if (!btn) return;
    go(Number(btn.dataset.slide));
    startAuto();
  };

  startAuto();
}

function initHomePage() {
  const rowsWrap = document.getElementById("home-product-rows");
  if (rowsWrap) {
    const products = SBStore.getProducts();
    const rowNames = ["Cement & Blocks", "Roofing & Steel", "Finishing", "Tools"];
    rowsWrap.innerHTML = rowNames.map(rowName => {
      const items = products.filter(p => p.homeRow === rowName).slice(0, 5);
      return `
        <div class="row-block">
          <div class="row-title">
            <h3>${rowName}</h3>
            <a class="link" href="${typeof window.goSpaView === "function" ? "#shop" : "shop.html"}" ${typeof window.goSpaView === "function" ? `data-spa="shop"` : ""}>View all &rarr;</a>
          </div>
          <div class="grid-5">${items.map(productCard).join("")}</div>
        </div>
      `;
    }).join("");
  }

  const svcRow = document.getElementById("home-services-row");
  if (svcRow) {
    const featured = DEFAULT_SERVICES.filter(s => s.homeFeatured).slice(0, 5);
    svcRow.innerHTML = featured.map(s => `
      <article class="service-card">
        <div class="service-icon">${s.category.slice(0, 2).toUpperCase()}</div>
        <h3>${s.name}</h3>
        <p class="card-desc">${s.short}</p>
        <button class="btn btn-small btn-block" data-book-service="${s.category}">Book Now</button>
      </article>
    `).join("");
  }

  const landRow = document.getElementById("home-land-row");
  if (landRow) {
    const lands = SBStore.getLands().slice(0, 5);
    landRow.innerHTML = lands.map(l => `
      <article class="land-card">
        <div class="land-media">
          <img src="${l.image || "images/land.jpg"}" alt="${l.title}">
          <span class="land-badge">${l.status}</span>
        </div>
        <div class="land-body">
          <h3>${l.title}</h3>
          <p class="land-meta">${l.docs}</p>
          <div class="price">${formatPrice(l.price)}</div>
          <button class="btn btn-small btn-block" data-book-land="${l.title}" ${l.status === "Sold" ? "disabled" : ""}>${l.status === "Sold" ? "Sold" : "Book Inspection"}</button>
        </div>
      </article>
    `).join("");
  }

  const quickTrack = document.getElementById("quick-track-form");
  if (quickTrack) {
    quickTrack.addEventListener("submit", e => {
      e.preventDefault();
      const phone = document.getElementById("qt-phone").value.trim();
      const orderId = document.getElementById("qt-order").value.trim().toUpperCase();
      if (typeof window.goSpaView === "function") {
        window.goSpaView("track");
        const tp = document.getElementById("track-phone");
        const to = document.getElementById("track-order-id");
        if (tp) tp.value = phone;
        if (to) to.value = orderId;
        renderTrackingResult(phone, orderId);
      } else {
        location.href = `track.html?phone=${encodeURIComponent(phone)}&orderId=${encodeURIComponent(orderId)}`;
      }
    });
  }
}

function initShopPage() {
  const grid = document.getElementById("product-grid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("shop-search");
  const sort = document.getElementById("shop-sort");
  const countEl = document.getElementById("result-count");
  if (!grid || !filters) return;

  const params = new URLSearchParams(location.search);
  let activeCat = CATEGORIES_LIST.includes(params.get("category")) ? params.get("category") : "All";

  function render() {
    const products = SBStore.getProducts();
    const term = (search ? search.value : "").trim().toLowerCase();

    filters.innerHTML = ["All", ...CATEGORIES_LIST].map(cat =>
      `<button class="chip ${cat === activeCat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    ).join("");

    let list = products.filter(p =>
      (activeCat === "All" || p.category === activeCat) &&
      (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
    );

    const sortVal = sort ? sort.value : "featured";
    const sorters = {
      featured: (a, b) => a.id - b.id,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    list.sort(sorters[sortVal] || sorters.featured);

    if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? "material" : "materials"} found`;
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="no-results">No materials match your search.</p>`;
  }

  filters.addEventListener("click", e => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    activeCat = chip.dataset.cat;
    render();
  });
  if (search) search.addEventListener("input", render);
  if (sort) sort.addEventListener("change", render);

  window.refreshShop = render;
  render();
}

function initServicesPage() {
  const grid = document.getElementById("services-full-grid");
  if (!grid) return;
  grid.innerHTML = DEFAULT_SERVICES.map((s, i) => `
    <article class="service-card">
      <div class="service-icon">${i + 1}</div>
      <h3>${s.name}</h3>
      <p class="card-cat">${s.short}</p>
      <p class="card-desc">${s.description}</p>
      <button class="btn btn-small btn-block" data-book-service="${s.category}">Book Now</button>
    </article>
  `).join("");
}

function initLandPage() {
  const grid = document.getElementById("land-full-grid");
  if (!grid) return;
  const lands = SBStore.getLands();
  grid.innerHTML = lands.map(l => `
    <article class="land-card">
      <div class="land-media">
        <img src="${l.image || "images/land.jpg"}" alt="${l.title}">
        <span class="land-badge">${l.status}</span>
      </div>
      <div class="land-body">
        <p class="card-cat">${l.location} &bull; ${l.size}</p>
        <h3>${l.title}</h3>
        <p class="land-meta">${l.docs} &bull; No Full Payment Online, GHS 2,000 Deposit Only to Reserve</p>
        <div class="price">${formatPrice(l.price)}</div>
        <button class="btn btn-small btn-block" data-book-land="${l.title}" ${l.status === "Sold" ? "disabled" : ""}>${l.status === "Sold" ? "Sold" : "Book Free Inspection"}</button>
      </div>
    </article>
  `).join("");
}

function initQuotePage() {
  const form = document.getElementById("quote-page-form");
  const result = document.getElementById("quote-page-result");
  const serviceSel = document.getElementById("qp-service");
  const flowBox = document.getElementById("qp-payment-flow");
  if (!form) return;

  if (serviceSel && flowBox) {
    const updateFlow = () => {
      const v = serviceSel.value;
      const t = v === "Land Inspection" ? "Land" : v === "Material Delivery" ? "Materials" : "Service";
      flowBox.textContent = paymentFlowText(t);
    };
    serviceSel.addEventListener("change", updateFlow);
    updateFlow();
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const svc = document.getElementById("qp-service").value;
    const notes = document.getElementById("qp-notes").value.trim();
    activeRequestMeta = {
      type: svc === "Land Inspection" ? "Land" : svc === "Material Delivery" ? "Materials" : "Service",
      itemsSummary: notes || svc,
      total: 0,
      fromCart: false
    };
    const order = submitOrderRequest({
      name: document.getElementById("qp-name").value,
      phone: document.getElementById("qp-phone").value,
      email: document.getElementById("qp-email").value,
      address: document.getElementById("qp-address").value,
      serviceType: svc,
      paymentMethod: document.getElementById("qp-payment").value,
      notes
    });
    form.reset();
    result.innerHTML = `
      <div class="success-banner">
        <h3>Submitted! Your Order ID is ${order.orderId}</h3>
        <p><strong>We go call you on WhatsApp to confirm.</strong></p>
        <p>Use Phone <strong>${order.phone}</strong> and Order ID <strong>${order.orderId}</strong> to track progress anytime.</p>
      </div>
    `;
  });
}

function renderTrackingResult(phone, orderId) {
  const out = document.getElementById("track-results");
  if (!out) return;

  const orders = SBStore.getOrders();
  const workers = SBStore.getWorkers();
  const cleanPhone = (phone || "").replace(/\s+/g, "");
  const cleanId = (orderId || "").trim().toUpperCase();

  const match = orders.find(o =>
    o.orderId.toUpperCase() === cleanId &&
    o.phone.replace(/\s+/g, "") === cleanPhone
  );

  if (!match) {
    out.innerHTML = `
      <div class="form-card" style="border-left:4px solid #dc2626;margin-top:1.25rem;">
        <h3>No matching record found</h3>
        <p class="card-desc">Please check your Phone Number and Order ID (e.g. Demo: Phone <strong>0241234567</strong>, Order ID <strong>SB-001</strong> or <strong>SB-002</strong>, or Phone <strong>0559876543</strong>, Order ID <strong>SB-003</strong>).</p>
      </div>
    `;
    return;
  }

  const worker = match.assignedWorkerId ? workers.find(w => w.id === Number(match.assignedWorkerId)) : null;

  out.innerHTML = `
    <div class="form-card" style="margin-top:1.25rem;border-top:4px solid var(--gold);">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
        <div>
          <p class="eyebrow">Order Tracking Dashboard</p>
          <h3 style="margin:0;">${match.orderId} — ${match.customerName}</h3>
          <p class="card-desc" style="margin:0.25rem 0 0;">${match.itemsSummary} &bull; ${match.address}</p>
        </div>
        <div style="text-align:right;">
          <span class="status-badge">${match.type}</span>
          <div style="font-weight:800;margin-top:0.3rem;">${match.total ? formatPrice(match.total) : "Quote / Deposit"}</div>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>1. My Materials Orders</th>
              <th>2. My Service Bookings</th>
              <th>3. My Land Inspections</th>
              <th>4. My Payments</th>
              <th>5. My Professional Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="status-badge ${match.orderStatus === "Delivered" ? "done" : match.orderStatus === "On Delivery" ? "transit" : ""}">${match.orderStatus}</span></td>
              <td><span class="status-badge ${match.serviceStatus === "Work Done" ? "done" : match.serviceStatus !== "-" ? "transit" : ""}">${match.serviceStatus}</span></td>
              <td><span class="status-badge ${match.landStatus === "Inspection Done" ? "done" : match.landStatus !== "-" ? "transit" : ""}">${match.landStatus}</span></td>
              <td><strong>${match.paymentStatus}</strong><br><small>${match.paymentMethod}</small></td>
              <td>${worker ? `<strong>${worker.name}</strong><br>${worker.skill} &bull; ${worker.phone}` : (match.type === "Service" ? "Assigning artisan..." : "N/A")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function initTrackPage() {
  const form = document.getElementById("track-form");
  if (!form) return;

  const params = new URLSearchParams(location.search);
  const pPhone = params.get("phone");
  const pOrder = params.get("orderId");
  if (pPhone && pOrder) {
    document.getElementById("track-phone").value = pPhone;
    document.getElementById("track-order-id").value = pOrder;
    renderTrackingResult(pPhone, pOrder);
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    renderTrackingResult(
      document.getElementById("track-phone").value,
      document.getElementById("track-order-id").value
    );
  });

  document.querySelectorAll("[data-demo-track]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [phone, oid] = btn.dataset.demoTrack.split("|");
      document.getElementById("track-phone").value = phone;
      document.getElementById("track-order-id").value = oid;
      renderTrackingResult(phone, oid);
    });
  });
}

// ---------- Admin Dashboard (11 Modules) ----------
function initAdminPage() {
  const panel = document.getElementById("admin-panel");
  const sidebar = document.getElementById("admin-sidebar");
  if (!panel || !sidebar) return;

  let activeTab = "overview";

  const tabs = [
    ["overview", "1. Overview"],
    ["orders", "2. Manage Orders"],
    ["services", "3. Service Bookings"],
    ["land-inq", "4. Land Inquiries"],
    ["products", "5. Manage Products"],
    ["land", "6. Manage Land"],
    ["workers", "7. Manage Workers"],
    ["customers", "8. Manage Customers"],
    ["payments", "9. Manage Payments"],
    ["banners", "10. Manage Banners"],
    ["theme", "11. Manage Theme"]
  ];

  function renderAdmin() {
    sidebar.innerHTML = tabs.map(([id, label]) =>
      `<button class="admin-tab ${id === activeTab ? "active" : ""}" data-atab="${id}">${label}</button>`
    ).join("");

    const orders = SBStore.getOrders();
    const products = SBStore.getProducts();
    const lands = SBStore.getLands();
    const workers = SBStore.getWorkers();
    const banners = SBStore.getBanners();
    const theme = SBStore.getTheme();

    if (activeTab === "overview") {
      const totalSales = orders.reduce((s, o) => s + Number(o.total || 0), 0);
      const landCount = orders.filter(o => o.type === "Land").length;
      const svcCount = orders.filter(o => o.type === "Service").length;
      panel.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Total Sales</div><div class="kpi-val">${formatPrice(totalSales)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Total Orders</div><div class="kpi-val">${orders.length}</div></div>
          <div class="kpi-card"><div class="kpi-label">Land Inquiries</div><div class="kpi-val">${landCount}</div></div>
          <div class="kpi-card"><div class="kpi-label">Service Bookings</div><div class="kpi-val">${svcCount}</div></div>
        </div>
        <div class="form-card">
          <h3>Recent Requests & Orders</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Type</th><th>Summary</th><th>Total</th><th>Date</th></tr></thead>
              <tbody>
                ${orders.slice(0, 6).map(o => `<tr><td><strong>${o.orderId}</strong></td><td>${o.customerName}<br><small>${o.phone}</small></td><td>${o.type}</td><td>${o.itemsSummary}</td><td>${formatPrice(o.total)}</td><td>${o.createdAt}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "orders") {
      const matOrders = orders.filter(o => o.type === "Materials");
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Material Orders</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                ${matOrders.map(o => `
                  <tr>
                    <td><strong>${o.orderId}</strong></td>
                    <td>${o.customerName} (${o.phone})</td>
                    <td>${o.itemsSummary}</td>
                    <td>${formatPrice(o.total)}</td>
                    <td>
                      <select data-order-status="${o.orderId}">
                        ${["Pending", "On Delivery", "Delivered"].map(st => `<option ${o.orderStatus === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "services") {
      const svcOrders = orders.filter(o => o.type === "Service");
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Service Bookings</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Service</th><th>Assign Worker</th><th>Status</th></tr></thead>
              <tbody>
                ${svcOrders.map(o => `
                  <tr>
                    <td><strong>${o.orderId}</strong></td>
                    <td>${o.customerName} (${o.phone})</td>
                    <td>${o.serviceType}</td>
                    <td>
                      <select data-assign-worker="${o.orderId}">
                        <option value="">-- Unassigned --</option>
                        ${workers.map(w => `<option value="${w.id}" ${Number(o.assignedWorkerId) === w.id ? "selected" : ""}>${w.name} (${w.skill})</option>`).join("")}
                      </select>
                    </td>
                    <td>
                      <select data-service-status="${o.orderId}">
                        ${["Booked", "Professional Assigned", "Professional Has Arrived", "Work Done"].map(st => `<option ${o.serviceStatus === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "land-inq") {
      const landOrders = orders.filter(o => o.type === "Land");
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Land Inquiries</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Plot</th><th>Status</th></tr></thead>
              <tbody>
                ${landOrders.map(o => `
                  <tr>
                    <td><strong>${o.orderId}</strong></td>
                    <td>${o.customerName} (${o.phone})</td>
                    <td>${o.itemsSummary}</td>
                    <td>
                      <select data-land-status="${o.orderId}">
                        ${["Requested", "Inspection Scheduled", "Inspection Done"].map(st => `<option ${o.landStatus === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "products") {
      panel.innerHTML = `
        <div class="form-card" style="margin-bottom:1rem;">
          <h3>Add New Product</h3>
          <form id="admin-add-product" class="form-grid">
            <div class="form-group"><label>Product Name</label><input id="ap-name" required placeholder="e.g. Diamond Cement (50kg)"></div>
            <div class="form-group"><label>Category</label><select id="ap-cat">${CATEGORIES_LIST.map(c => `<option>${c}</option>`).join("")}</select></div>
            <div class="form-group"><label>Price (GHS)</label><input id="ap-price" type="number" step="0.5" required placeholder="95"></div>
            <div class="form-group"><label>Short Description</label><input id="ap-desc" required placeholder="High-strength cement"></div>
            <div style="grid-column:1/-1;"><button class="btn btn-small" type="submit">Add Product</button></div>
          </form>
        </div>
        <div class="form-card">
          <h3>Manage Products (${products.length})</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Name</th><th>Category</th><th>Price (GHS)</th><th>Stock</th></tr></thead>
              <tbody>
                ${products.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.category}</td>
                    <td><input type="number" step="0.5" value="${p.price}" style="width:100px;padding:0.3rem;" data-edit-price="${p.id}"></td>
                    <td><button class="btn btn-small ${p.inStock ? "" : "btn-black"}" data-toggle-stock="${p.id}">${p.inStock ? "In Stock" : "Out of Stock"}</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "land") {
      panel.innerHTML = `
        <div class="form-card" style="margin-bottom:1rem;">
          <h3>Add Land Listing</h3>
          <form id="admin-add-land" class="form-grid">
            <div class="form-group"><label>Title</label><input id="al-title" required placeholder="e.g. Full Plot - Oyibi"></div>
            <div class="form-group"><label>Location</label><input id="al-loc" required placeholder="Oyibi"></div>
            <div class="form-group"><label>Price (GHS)</label><input id="al-price" type="number" required placeholder="55000"></div>
            <div class="form-group"><label>Documents</label><input id="al-docs" value="Indenture + Site Plan" required></div>
            <div style="grid-column:1/-1;"><button class="btn btn-small" type="submit">Add Land</button></div>
          </form>
        </div>
        <div class="form-card">
          <h3>Manage Land (${lands.length})</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Title</th><th>Location</th><th>Price</th><th>Status</th></tr></thead>
              <tbody>
                ${lands.map(l => `
                  <tr>
                    <td><strong>${l.title}</strong></td>
                    <td>${l.location}</td>
                    <td>${formatPrice(l.price)}</td>
                    <td><button class="btn btn-small ${l.status === "Available" ? "" : "btn-black"}" data-toggle-land="${l.id}">${l.status}</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "workers") {
      panel.innerHTML = `
        <div class="form-card" style="margin-bottom:1rem;">
          <h3>Add Worker</h3>
          <form id="admin-add-worker" class="form-grid">
            <div class="form-group"><label>Full Name</label><input id="aw-name" required placeholder="e.g. Isaac Nkrumah"></div>
            <div class="form-group"><label>Phone</label><input id="aw-phone" required placeholder="0240001122"></div>
            <div class="form-group"><label>Skill</label><input id="aw-skill" required placeholder="Mason / POP Specialist"></div>
            <div style="display:flex;align-items:flex-end;margin-bottom:0.9rem;"><button class="btn btn-small" type="submit">Add Worker</button></div>
          </form>
        </div>
        <div class="form-card">
          <h3>Workers Directory (${workers.length})</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Name</th><th>Phone</th><th>Skill</th></tr></thead>
              <tbody>${workers.map(w => `<tr><td><strong>${w.name}</strong></td><td>${w.phone}</td><td>${w.skill}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "customers") {
      panel.innerHTML = `
        <div class="form-card">
          <h3>Customers From Request Forms</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Address</th><th>Order ID</th></tr></thead>
              <tbody>${orders.map(o => `<tr><td><strong>${o.customerName}</strong></td><td>${o.phone}</td><td>${o.email}</td><td>${o.address}</td><td>${o.orderId}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "payments") {
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Payments</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                ${orders.map(o => `
                  <tr>
                    <td><strong>${o.orderId}</strong></td>
                    <td>${o.customerName}</td>
                    <td>${o.paymentMethod}</td>
                    <td>${formatPrice(o.total)}</td>
                    <td>
                      <select data-pay-status="${o.orderId}">
                        ${["Paid", "Paid (50% Deposit)", "Pending", "Pending (50% Deposit)", "Pending (GHS 2,000 Deposit)", "Pay on Delivery"].map(st => `<option ${o.paymentStatus === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`;
    } else if (activeTab === "banners") {
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Top Promo Banners</h3>
          ${banners.map((b, i) => `
            <div class="form-grid" style="border-bottom:1px solid var(--border);padding-bottom:0.75rem;margin-bottom:0.75rem;">
              <div class="form-group"><label>Banner ${i + 1} Text</label><input data-banner-text="${b.id}" value="${b.text}"></div>
              <div class="form-group"><label>Button Label</label><input data-banner-cta="${b.id}" value="${b.cta}"></div>
            </div>
          `).join("")}
          <button class="btn btn-small" id="save-banners-btn">Save Banners</button>
        </div>`;
    } else if (activeTab === "theme") {
      panel.innerHTML = `
        <div class="form-card">
          <h3>Manage Theme, Logo &amp; Hero</h3>
          <form id="admin-theme-form" class="form-grid">
            <div class="form-group"><label>Gold Accent Color</label><input type="color" id="th-gold" value="${theme.gold}"></div>
            <div class="form-group"><label>Black Primary Color</label><input type="color" id="th-black" value="${theme.black}"></div>
            <div class="form-group" style="grid-column:1/-1;"><label>Logo / Brand Name</label><input id="th-logo" value="${theme.logoText}"></div>
            <div class="form-group" style="grid-column:1/-1;"><label>Hero Headline</label><input id="th-hero" value="${theme.heroTitle}"></div>
            <div style="grid-column:1/-1;display:flex;gap:0.75rem;">
              <button class="btn btn-small" type="submit">Apply &amp; Save Theme</button>
              <button class="btn btn-black btn-small" type="button" id="reset-theme-btn">Reset Default</button>
            </div>
          </form>
        </div>`;
    }
  }

  sidebar.addEventListener("click", e => {
    const btn = e.target.closest("[data-atab]");
    if (!btn) return;
    activeTab = btn.dataset.atab;
    renderAdmin();
  });

  panel.addEventListener("change", e => {
    const orders = SBStore.getOrders();
    if (e.target.dataset.orderStatus) {
      const o = orders.find(x => x.orderId === e.target.dataset.orderStatus);
      if (o) { o.orderStatus = e.target.value; SBStore.saveOrders(orders); toast("Order status updated"); }
    }
    if (e.target.dataset.serviceStatus) {
      const o = orders.find(x => x.orderId === e.target.dataset.serviceStatus);
      if (o) { o.serviceStatus = e.target.value; SBStore.saveOrders(orders); toast("Service status updated"); }
    }
    if (e.target.dataset.assignWorker) {
      const o = orders.find(x => x.orderId === e.target.dataset.assignWorker);
      if (o) {
        o.assignedWorkerId = e.target.value ? Number(e.target.value) : null;
        if (o.assignedWorkerId && o.serviceStatus === "Booked") o.serviceStatus = "Professional Assigned";
        SBStore.saveOrders(orders);
        toast("Worker assigned");
        renderAdmin();
      }
    }
    if (e.target.dataset.landStatus) {
      const o = orders.find(x => x.orderId === e.target.dataset.landStatus);
      if (o) { o.landStatus = e.target.value; SBStore.saveOrders(orders); toast("Land inspection updated"); }
    }
    if (e.target.dataset.payStatus) {
      const o = orders.find(x => x.orderId === e.target.dataset.payStatus);
      if (o) { o.paymentStatus = e.target.value; SBStore.saveOrders(orders); toast("Payment status updated"); }
    }
    if (e.target.dataset.editPrice) {
      const products = SBStore.getProducts();
      const p = products.find(x => x.id === Number(e.target.dataset.editPrice));
      if (p) { p.price = Number(e.target.value) || p.price; SBStore.saveProducts(products); toast("Price updated"); }
    }
  });

  panel.addEventListener("click", e => {
    if (e.target.dataset.toggleStock) {
      const products = SBStore.getProducts();
      const p = products.find(x => x.id === Number(e.target.dataset.toggleStock));
      if (p) { p.inStock = !p.inStock; SBStore.saveProducts(products); toast("Stock status updated"); renderAdmin(); }
    }
    if (e.target.dataset.toggleLand) {
      const lands = SBStore.getLands();
      const l = lands.find(x => x.id === Number(e.target.dataset.toggleLand));
      if (l) { l.status = l.status === "Available" ? "Sold" : "Available"; SBStore.saveLands(lands); toast("Land status updated"); renderAdmin(); }
    }
    if (e.target.id === "save-banners-btn") {
      const banners = SBStore.getBanners();
      banners.forEach(b => {
        const t = panel.querySelector(`[data-banner-text="${b.id}"]`);
        const c = panel.querySelector(`[data-banner-cta="${b.id}"]`);
        if (t) b.text = t.value;
        if (c) b.cta = c.value;
      });
      SBStore.saveBanners(banners);
      initPromoSlider();
      toast("Promo banners saved");
    }
    if (e.target.id === "reset-theme-btn") {
      SBStore.saveTheme(DEFAULT_THEME);
      applySavedTheme();
      toast("Theme reset to Gold & Black");
      renderAdmin();
    }
  });

  panel.addEventListener("submit", e => {
    e.preventDefault();
    if (e.target.id === "admin-add-product") {
      const products = SBStore.getProducts();
      const nextId = products.reduce((m, p) => Math.max(m, p.id), 0) + 1;
      products.push({
        id: nextId,
        name: document.getElementById("ap-name").value.trim(),
        category: document.getElementById("ap-cat").value,
        price: Number(document.getElementById("ap-price").value),
        homeRow: "",
        inStock: true,
        icon: "cement",
        description: document.getElementById("ap-desc").value.trim()
      });
      SBStore.saveProducts(products);
      toast("Product added");
      renderAdmin();
    }
    if (e.target.id === "admin-add-land") {
      const lands = SBStore.getLands();
      const nextId = lands.reduce((m, l) => Math.max(m, l.id), 0) + 1;
      lands.push({
        id: nextId,
        title: document.getElementById("al-title").value.trim(),
        location: document.getElementById("al-loc").value.trim(),
        size: "70 x 100 ft",
        price: Number(document.getElementById("al-price").value),
        docs: document.getElementById("al-docs").value.trim(),
        status: "Available",
        image: "images/land.jpg"
      });
      SBStore.saveLands(lands);
      toast("Land listing added");
      renderAdmin();
    }
    if (e.target.id === "admin-add-worker") {
      const workers = SBStore.getWorkers();
      const nextId = workers.reduce((m, w) => Math.max(m, w.id), 0) + 1;
      workers.push({
        id: nextId,
        name: document.getElementById("aw-name").value.trim(),
        phone: document.getElementById("aw-phone").value.trim(),
        skill: document.getElementById("aw-skill").value.trim()
      });
      SBStore.saveWorkers(workers);
      toast("Worker added");
      renderAdmin();
    }
    if (e.target.id === "admin-theme-form") {
      const theme = SBStore.getTheme();
      theme.gold = document.getElementById("th-gold").value;
      theme.black = document.getElementById("th-black").value;
      theme.logoText = document.getElementById("th-logo").value.trim();
      theme.heroTitle = document.getElementById("th-hero").value.trim();
      SBStore.saveTheme(theme);
      applySavedTheme();
      toast("Theme updated!");
    }
  });

  renderAdmin();
}

document.addEventListener("DOMContentLoaded", () => {
  initPromoSlider();
  initHomePage();
  initShopPage();
  initServicesPage();
  initLandPage();
  initQuotePage();
  initTrackPage();
  initAdminPage();
});
