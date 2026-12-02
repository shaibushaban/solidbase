// ============================================================================
// SOLIDBASE GH — Central Data, State & localStorage Persistence
// ============================================================================

const SB_CONFIG = {
  brandName: "SOLIDBASE GH",
  phone: "+233 53 589 1464",
  whatsappNumber: "233535891464",
  email: "sales@solidbasematerialsgh.com",
  location: "Spintex Road, Accra, Ghana",
  facebookUrl: "https://facebook.com"
};

const DEFAULT_THEME = {
  gold: "#C9A227",
  black: "#111111",
  logoText: "SOLIDBASE GH",
  heroTitle: "Premium Materials For Homes, Shops, and Big Projects",
  heroSubtitle: "Direct site delivery across Accra, Kasoa, Tema &amp; beyond. Order quality Ghacem cement, steel, roofing, finishing supplies, skilled artisans, and verified land.",
  heroImage: "images/hero.jpg"
};

const DEFAULT_BANNERS = [
  {
    id: 1,
    tag: "CEMENT PROMO",
    text: "Cement Promo — Ghacem GHS 95 — Free Delivery for 50+ Bags",
    cta: "Shop Now",
    image: "images/banner-cement.jpg",
    target: "shop.html?category=" + encodeURIComponent("Cement, Blocks & Concrete"),
    spaView: "shop"
  },
  {
    id: 2,
    tag: "SERVICE DEAL",
    text: "Book Painter This Week — 10% Off",
    cta: "Book Now",
    image: "images/banner-painter.jpg",
    target: "services.html?service=" + encodeURIComponent("Painting"),
    spaView: "services"
  },
  {
    id: 3,
    tag: "VERIFIED LAND",
    text: "Kasoa Land — GHS 65,000 — Book Free Inspection",
    cta: "Book Inspection",
    image: "images/banner-kasoa-land.jpg",
    target: "land.html?plot=" + encodeURIComponent("Full Plot - Kasoa"),
    spaView: "land"
  }
];

const CATEGORIES_LIST = [
  "Cement, Blocks & Concrete",
  "Sand, Stones & Aggregates",
  "Iron Rods & Steel",
  "Roofing",
  "Painting Materials",
  "Tiling Materials",
  "Carpentry Materials",
  "Plumbing Materials",
  "Electrical Materials",
  "POP Ceiling Materials",
  "Tools & Hardware"
];

const DEFAULT_PRODUCTS = [
  // Row 1 — Cement & Blocks
  { id: 1, name: "Ghacem Cement (50kg)", category: "Cement, Blocks & Concrete", price: 95, homeRow: "Cement & Blocks", inStock: true, icon: "cement",image: "images/cement.jpg", description: "42.5N Super Strong Portland cement. Free delivery for 50+ bags." },
  { id: 2, name: "Blocks 5\" (Solid)", category: "Cement, Blocks & Concrete", price: 9.5, homeRow: "Cement & Blocks", inStock: true, icon: "block",image: "images/5inch.jpg", description: "Vibrated machine-molded 5-inch sandcrete blocks." },
  { id: 3, name: "Blocks 6\" (Heavy Duty)", category: "Cement, Blocks & Concrete", price: 11.5, homeRow: "Cement & Blocks", inStock: true, icon: "block",image: "images/6inch.jpg", description: "High-strength 6-inch load-bearing wall blocks." },
  { id: 4, name: "Binding Wire (Roll)", category: "Cement, Blocks & Concrete", price: 145, homeRow: "Cement & Blocks", inStock: true, icon: "wire",image: "images/wire.jpg", description: "Annealed soft steel tying wire for rebar & formwork." },
  { id: 5, name: "Sharp Sand (Trip)", category: "Sand, Stones & Aggregates", price: 1450, homeRow: "Cement & Blocks", inStock: true, icon: "sand",image: "images/sharp.jpg", description: "Clean washed river sand delivered by tipper truck." },

  // Row 2 — Roofing & Steel
  { id: 6, name: "Roofing Sheets (Aluzinc)", category: "Roofing", price: 78, homeRow: "Roofing & Steel", inStock: true, icon: "roof",image: "images/roof.jpg", description: "0.40mm long-span corrugated/IBR aluzinc sheets." },
  { id: 7, name: "Iron Rod 12mm (High Tensile)", category: "Iron Rods & Steel", price: 82, homeRow: "Roofing & Steel", inStock: true, icon: "steel",image: "images/12mm.jpg", description: "12mm ribbed high-yield reinforcement steel bar (12m)." },
  { id: 8, name: "Iron Rod 16mm (High Tensile)", category: "Iron Rods & Steel", price: 138, homeRow: "Roofing & Steel", inStock: true, icon: "steel",image: "images/16mm.jpg", description: "16mm heavy structural reinforcement bar (12m)." },
  { id: 9, name: "Roofing & Wire Nails (Box)", category: "Roofing", price: 65, homeRow: "Roofing & Steel", inStock: true, icon: "nails",image: "images/nail.jpg", description: "Galvanized umbrella roofing nails & 4-inch wire nails." },
  { id: 10, name: "Treated Roofing Timber (2x4)", category: "Carpentry Materials", price: 58, homeRow: "Roofing & Steel", inStock: true, icon: "timber",image: "images/timber.jpg", description: "Seasoned hardwood rafters and purlins for roofing." },

  // Row 3 — Finishing
  { id: 11, name: "Acrylic Emulsion Paint (20L)", category: "Painting Materials", price: 420, homeRow: "Finishing", inStock: true, icon: "paint",image: "images/paint.jpg", description: "Weather-shield interior & exterior washable bucket paint." },
  { id: 12, name: "Porcelain Floor Tiles (Box)", category: "Tiling Materials", price: 165, homeRow: "Finishing", inStock: true, icon: "tile",image: "images/tile.jpg", description: "60x60cm polished ceramic/porcelain floor tiles (1.44 sqm)." },
  { id: 13, name: "Tile Adhesive (20kg Bag)", category: "Tiling Materials", price: 72, homeRow: "Finishing", inStock: true, icon: "cement",image: "images/adhesive.jpg", description: "High-bond polymer-modified ceramic & porcelain tile glue." },
  { id: 14, name: "PVC Pressure Pipes (4\" / 6m)", category: "Plumbing Materials", price: 110, homeRow: "Finishing", inStock: true, icon: "pipe",image: "images/pipe.jpg", description: "Heavy-duty uPVC drainage & water supply pipe." },
  { id: 15, name: "2.5mm Electrical Cable (Coil)", category: "Electrical Materials", price: 580, homeRow: "Finishing", inStock: true, icon: "cable",image: "images/cable.jpg", description: "100% pure copper single-core house wiring cable (100m)." },

  // Row 4 — Tools
  { id: 16, name: "Claw & Mason Hammer", category: "Tools & Hardware", price: 75, homeRow: "Tools", inStock: true, icon: "tool",image: "images/hammer.jpg", description: "Forged steel head with anti-slip rubberized grip." },
  { id: 17, name: "Cordless Hammer Drill Kit", category: "Tools & Hardware", price: 690, homeRow: "Tools", inStock: true, icon: "drill",image: "images/kit.jpg", description: "21V brushless impact drill with 2 batteries & bits." },
  { id: 18, name: "Heavy-Duty Steel Shovel", category: "Tools & Hardware", price: 85, homeRow: "Tools", inStock: true, icon: "tool",image: "images/shovel.jpg", description: "Hardened carbon-steel blade with reinforced handle." },
  { id: 19, name: "Aluminum Extension Ladder", category: "Tools & Hardware", price: 1250, homeRow: "Tools", inStock: true, icon: "ladder",image: "images/ladder.jpg", description: "16ft foldable multi-purpose heavy-duty ladder." },
  { id: 20, name: "Concrete Wheelbarrow", category: "Tools & Hardware", price: 480, homeRow: "Tools", inStock: true, icon: "barrow",image: "images/barrow.jpg", description: "Thick steel tray with pneumatic heavy-load tire." },

  // Additional products across all 11 categories
  { id: 21, name: "Crushed Granite Chippings (Trip)", category: "Sand, Stones & Aggregates", price: 2200, homeRow: "", inStock: true, icon: "sand",image: "images/gravel.jpg", description: "3/4 inch washed quarry stones for concrete mixing." },
  { id: 22, name: "Steel Security Metal Door", category: "Iron Rods & Steel", price: 2450, homeRow: "", inStock: true, icon: "door",image: "images/door.jpg", description: "Reinforced double-lock galvanized exterior security door." },
  { id: 23, name: "Wall Putty & Roller Set", category: "Painting Materials", price: 135, homeRow: "", inStock: true, icon: "paint",image: "images/roller.jpg", description: "20kg smooth skim-coat putty with 9-inch microfiber roller." },
  { id: 24, name: "Marine Plywood (18mm Sheet)", category: "Carpentry Materials", price: 310, homeRow: "", inStock: true, icon: "timber",image: "images/wood.jpg", description: "Water-resistant 4x8ft hardwood plywood for formwork & cabinets." },
  { id: 25, name: "Polytank Water Tank (1000L)", category: "Plumbing Materials", price: 1350, homeRow: "", inStock: true, icon: "pipe",image: "images/tank.jpg", description: "UV-stabilized double-layer overhead water storage tank." },
  { id: 26, name: "Distribution Board & Breakers", category: "Electrical Materials", price: 460, homeRow: "", inStock: true, icon: "cable",image: "images/board.jpg", description: "8-way flush-mount consumer unit with MCB breakers." },
  { id: 27, name: "POP Cement (25kg Bag)", category: "POP Ceiling Materials", price: 115, homeRow: "", inStock: true, icon: "pop",image: "images/pop.jpg", description: "Super-white fast-setting Plaster of Paris for ceiling designs." },
  { id: 28, name: "Gypsum POP Boards & Cornice", category: "POP Ceiling Materials", price: 95, homeRow: "", inStock: true, icon: "pop",image: "images/conice.jpg", description: "Moisture-resistant 12mm ceiling board + decorative cornice." }
];

const DEFAULT_SERVICES = [
  { id: 1, name: "Building Construction", short: "New house, shops", category: "Building", homeFeatured: false, description: "Full structural construction from foundation to roofing for residential homes and commercial shops." },
  { id: 2, name: "Renovation / Remodeling", short: "Full upgrades & extensions", category: "Renovation", homeFeatured: false, description: "Modernize old buildings, room extensions, office partitioning, and structural repairs." },
  { id: 3, name: "Painting", short: "Interior, Exterior, Design Painting", category: "Painting", homeFeatured: true, description: "Skimming, puttying, weather-shield exterior coats, and decorative accent walls. (10% Off This Week)" },
  { id: 4, name: "Tiling", short: "Floor, Bathroom, Kitchen", category: "Tiling", homeFeatured: true, description: "Precision laser-leveled porcelain, ceramic, and marble tiling with waterproof grouting." },
  { id: 5, name: "Carpentry", short: "Doors, Wardrobes, Kitchen Cabinets, Roof Carpentry", category: "Carpentry", homeFeatured: true, description: "Custom wardrobes, fitted kitchen cabinets, panel doors, and roof truss framing." },
  { id: 6, name: "Plumbing", short: "Full house plumbing, Repairs", category: "Plumbing", homeFeatured: true, description: "PPR/PVC piping, WC & shower installation, polytank mounting, and leak repairs." },
  { id: 7, name: "Electrical", short: "Full house wiring, Repairs", category: "Electrical", homeFeatured: true, description: "Complete conduit wiring, DB installation, solar backup prep, and fault diagnostics." },
  { id: 8, name: "Roofing Installation", short: "Aluzinc, Shingles & Trusses", category: "Roofing", homeFeatured: false, description: "Leak-proof aluzinc, stone-coated, and self-lock roofing installation with fascia finishing." },
  { id: 9, name: "POP Ceiling & Wall Design", short: "Suspended & recessed lighting POP", category: "POP", homeFeatured: false, description: "Modern suspended POP ceilings, TV feature walls, and cove lighting channels." }
];

const DEFAULT_LANDS = [
  { id: 1, title: "Full Plot - Madina", location: "Madina", size: "70 x 100 ft (Full Plot)", price: 120000, docs: "Indenture + Site Plan", status: "Available", image: "images/madina.jpg" },
  { id: 2, title: "Full Plot - Kasoa", location: "Kasoa", size: "70 x 100 ft (Full Plot)", price: 65000, docs: "Indenture + Site Plan", status: "Available", image: "images/kasoa.jpg" },
  { id: 3, title: "Full Plot - Adenta", location: "Adenta", size: "70 x 100 ft (Full Plot)", price: 150000, docs: "Indenture + Site Plan", status: "Available", image: "images/adenta.jpg" },
  { id: 4, title: "Half Plot - Spintex", location: "Spintex", size: "35 x 100 ft (Half Plot)", price: 95000, docs: "Indenture + Site Plan", status: "Available", image: "images/spintex.jpg" },
  { id: 5, title: "Full Plot - Dodowa", location: "Dodowa", size: "70 x 100 ft (Full Plot)", price: 40000, docs: "Indenture + Site Plan", status: "Available", image: "images/dodowa.jpg" }
];

const DEFAULT_WORKERS = [
  { id: 1, name: "Kwame Mensah", phone: "0244112233", skill: "Painter" },
  { id: 2, name: "Kofi Boateng", phone: "0552334455", skill: "Tiler" },
  { id: 3, name: "Yaw Asante", phone: "0208776655", skill: "Plumber" },
  { id: 4, name: "Daniel Osei", phone: "0273445566", skill: "Electrician" },
  { id: 5, name: "Samuel Tetteh", phone: "0249887766", skill: "Carpenter" }
];

const DEFAULT_ORDERS = [
  {
    orderId: "SB-001",
    type: "Materials",
    customerName: "Abena Owusu",
    phone: "0241234567",
    email: "abena.owusu@example.com",
    address: "East Legon, Accra",
    serviceType: "Material Delivery",
    itemsSummary: "50x Ghacem Cement (50kg), 10x Iron Rod 12mm",
    total: 5570,
    paymentMethod: "MTN MoMo",
    paymentStatus: "Paid",
    orderStatus: "On Delivery",
    serviceStatus: "-",
    landStatus: "-",
    assignedWorkerId: null,
    createdAt: "2026-12-01"
  },
  {
    orderId: "SB-002",
    type: "Service",
    customerName: "Abena Owusu",
    phone: "0241234567",
    email: "abena.owusu@example.com",
    address: "East Legon, Accra",
    serviceType: "Painting",
    itemsSummary: "Interior & Exterior 3-Bedroom House Painting",
    total: 2400,
    paymentMethod: "Telecel Cash",
    paymentStatus: "Paid (50% Deposit)",
    orderStatus: "-",
    serviceStatus: "Professional Assigned",
    landStatus: "-",
    assignedWorkerId: 1,
    createdAt: "2026-12-01"
  },
  {
    orderId: "SB-003",
    type: "Land",
    customerName: "Kojo Appiah",
    phone: "0559876543",
    email: "kojo.appiah@example.com",
    address: "Tema Community 11",
    serviceType: "Land Inspection",
    itemsSummary: "Full Plot - Kasoa (GHS 65,000)",
    total: 2000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Pending",
    orderStatus: "-",
    serviceStatus: "-",
    landStatus: "Inspection Scheduled",
    assignedWorkerId: null,
    createdAt: "2026-12-02"
  }
];

const PAYMENT_METHODS = [
  { id: "MTN MoMo", label: "MTN MoMo" },
  { id: "Telecel Cash", label: "Telecel Cash" },
  { id: "AirtelTigo Money", label: "AirtelTigo Money" },
  { id: "Pay on Delivery", label: "Pay on Delivery — Cash when driver come" },
  { id: "Bank Transfer", label: "Bank Transfer — For big orders / Land" },
  { id: "Card Payment", label: "Card Payment — Visa / Mastercard (Demo)" }
];

const SERVICES_DROPDOWN = [
  "Material Delivery",
  "Painting",
  "Tiling",
  "Carpentry",
  "Plumbing",
  "Electrical",
  "Roofing",
  "POP",
  "Building",
  "Renovation",
  "Land Inspection"
];

// ---------- Safe Storage Helper ----------
const SBStore = {
  _get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  },
  _set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  },
  getProducts() { return this._get("sb_products_v1", DEFAULT_PRODUCTS); },
  saveProducts(v) { this._set("sb_products_v1", v); },

  getLands() { return this._get("sb_lands_v1", DEFAULT_LANDS); },
  saveLands(v) { this._set("sb_lands_v1", v); },

  getWorkers() { return this._get("sb_workers_v1", DEFAULT_WORKERS); },
  saveWorkers(v) { this._set("sb_workers_v1", v); },

  getOrders() { return this._get("sb_orders_v1", DEFAULT_ORDERS); },
  saveOrders(v) { this._set("sb_orders_v1", v); },

  getBanners() { return this._get("sb_banners_v2", DEFAULT_BANNERS); },
  saveBanners(v) { this._set("sb_banners_v2", v); },

  getTheme() { return this._get("sb_theme_v1", DEFAULT_THEME); },
  saveTheme(v) { this._set("sb_theme_v1", v); },

  getCart() { return this._get("sb_cart_v1", {}); },
  saveCart(v) { this._set("sb_cart_v1", v); },

  nextOrderId() {
    const orders = this.getOrders();
    let max = 0;
    orders.forEach(o => {
      const m = String(o.orderId || "").match(/SB-(\d+)/);
      if (m) max = Math.max(max, Number(m[1]));
    });
    return "SB-" + String(max + 1).padStart(3, "0");
  }
};

function formatPrice(n) {
  return "GHS " + Number(n || 0).toLocaleString("en-GH", {
    minimumFractionDigits: Number(n) % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  });
}

function getWhatsAppLink(text) {
  return `https://wa.me/${SB_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

// Clean custom SVG product art by type
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  const icons = {
    cement: `<rect x="44" y="24" width="72" height="72" rx="8" fill="#111111" stroke="#C9A227" stroke-width="3"/><rect x="54" y="42" width="52" height="22" rx="3" fill="#C9A227"/><text x="80" y="57" text-anchor="middle" font-size="11" font-weight="800" fill="#111111">50KG</text>`,
    block: `<rect x="28" y="34" width="104" height="52" rx="4" fill="#d4d4d8" stroke="#111111" stroke-width="3"/><rect x="42" y="46" width="28" height="28" rx="2" fill="#52525b"/><rect x="90" y="46" width="28" height="28" rx="2" fill="#52525b"/>`,
    wire: `<circle cx="80" cy="60" r="32" fill="none" stroke="#111111" stroke-width="6"/><circle cx="80" cy="60" r="22" fill="none" stroke="#C9A227" stroke-width="4"/><circle cx="80" cy="60" r="12" fill="none" stroke="#52525b" stroke-width="3"/>`,
    sand: `<path d="M24 92 L65 38 L100 62 L136 92 Z" fill="#C9A227" stroke="#111111" stroke-width="3"/><circle cx="62" cy="74" r="2.5" fill="#111"/><circle cx="82" cy="78" r="2.5" fill="#111"/><circle cx="96" cy="82" r="2.5" fill="#111"/>`,
    roof: `<path d="M22 44 L44 30 L66 44 L88 30 L110 44 L132 30 L138 78 L22 78 Z" fill="#3f3f46" stroke="#C9A227" stroke-width="3"/>`,
    steel: `<line x1="24" y1="84" x2="136" y2="36" stroke="#111111" stroke-width="8" stroke-linecap="round"/><line x1="24" y1="68" x2="136" y2="20" stroke="#52525b" stroke-width="6" stroke-linecap="round"/><line x1="24" y1="100" x2="136" y2="52" stroke="#C9A227" stroke-width="6" stroke-linecap="round"/>`,
    nails: `<path d="M48 32 L48 88 M38 32 L58 32 M80 28 L80 92 M70 28 L90 28 M112 36 L112 86 M102 36 L122 36" stroke="#111111" stroke-width="5" stroke-linecap="round"/>`,
    timber: `<rect x="24" y="42" width="112" height="20" rx="2" fill="#b45309" stroke="#111111" stroke-width="2.5"/><rect x="24" y="66" width="112" height="20" rx="2" fill="#d97706" stroke="#111111" stroke-width="2.5"/>`,
    paint: `<rect x="46" y="34" width="68" height="62" rx="6" fill="#ffffff" stroke="#111111" stroke-width="3"/><rect x="46" y="46" width="68" height="22" fill="#C9A227"/><path d="M46 34 C46 18, 114 18, 114 34" fill="none" stroke="#111111" stroke-width="3"/>`,
    tile: `<rect x="36" y="22" width="42" height="42" fill="#f4f4f5" stroke="#111111" stroke-width="2.5"/><rect x="82" y="22" width="42" height="42" fill="#e4e4e7" stroke="#111111" stroke-width="2.5"/><rect x="36" y="68" width="42" height="42" fill="#e4e4e7" stroke="#111111" stroke-width="2.5"/><rect x="82" y="68" width="42" height="42" fill="#C9A227" stroke="#111111" stroke-width="2.5"/>`,
    pipe: `<path d="M28 50 H92 V92 H116 V34 H28 Z" fill="#e4e4e7" stroke="#111111" stroke-width="3"/>`,
    cable: `<circle cx="80" cy="60" r="30" fill="none" stroke="#111111" stroke-width="8"/><circle cx="80" cy="60" r="20" fill="none" stroke="#C9A227" stroke-width="5"/><line x1="108" y1="60" x2="138" y2="60" stroke="#b45309" stroke-width="5"/>`,
    tool: `<rect x="74" y="46" width="12" height="54" rx="4" fill="#C9A227" stroke="#111111" stroke-width="2.5"/><rect x="46" y="28" width="68" height="22" rx="4" fill="#111111"/>`,
    drill: `<path d="M40 42 H104 L112 56 H40 Z" fill="#C9A227" stroke="#111111" stroke-width="3"/><rect x="52" y="56" width="18" height="36" rx="4" fill="#111111"/><line x1="112" y1="49" x2="134" y2="49" stroke="#111111" stroke-width="4"/>`,
    ladder: `<line x1="52" y1="20" x2="42" y2="102" stroke="#111111" stroke-width="5"/><line x1="108" y1="20" x2="118" y2="102" stroke="#111111" stroke-width="5"/><line x1="49" y1="38" x2="111" y2="38" stroke="#C9A227" stroke-width="4"/><line x1="47" y1="60" x2="113" y2="60" stroke="#C9A227" stroke-width="4"/><line x1="44" y1="82" x2="116" y2="82" stroke="#C9A227" stroke-width="4"/>`,
    barrow: `<path d="M36 44 H116 L102 74 H50 Z" fill="#C9A227" stroke="#111111" stroke-width="3"/><circle cx="114" cy="86" r="12" fill="#111111"/><line x1="24" y1="54" x2="50" y2="74" stroke="#111111" stroke-width="4"/>`,
    door: `<rect x="48" y="18" width="64" height="86" rx="3" fill="#27272a" stroke="#C9A227" stroke-width="3"/><circle cx="100" cy="62" r="4" fill="#C9A227"/>`,
    pop: `<rect x="30" y="30" width="100" height="60" rx="6" fill="#ffffff" stroke="#111111" stroke-width="3"/><rect x="42" y="42" width="76" height="36" fill="none" stroke="#C9A227" stroke-width="3"/>`
  };
  const shape = icons[p.icon] || icons.cement;
  return `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="160" height="120" fill="#f4f4f5"/>
    ${shape}
  </svg>`;
}

function productCard(p) {
  const out = !p.inStock;
  const waMsg = `Hello Solidbase GH, I want to order ${p.name} (${formatPrice(p.price)}).`;
  return `
  <article class="card">
    <div class="card-media">
      ${productMedia(p)}
      ${out ? `<span class="stock-pill">Out of Stock</span>` : ""}
    </div>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <h3 class="card-title">${p.name}</h3>
      <p class="card-desc">${p.description}</p>
      <div class="price">${formatPrice(p.price)}</div>
      <div class="card-actions">
        <button class="btn btn-small" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Out of Stock" : "Add to Cart"}</button>
        <a class="btn btn-black btn-small" href="${getWhatsAppLink(waMsg)}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
  </article>`;
}

function applySavedTheme() {
  const theme = SBStore.getTheme();
  const root = document.documentElement;
  if (theme.gold) root.style.setProperty("--gold", theme.gold);
  if (theme.black) root.style.setProperty("--black", theme.black);
  document.querySelectorAll("[data-brand-name]").forEach(el => {
    el.textContent = theme.logoText || SB_CONFIG.brandName;
  });
  const hTitle = document.getElementById("hero-title");
  if (hTitle && theme.heroTitle) hTitle.textContent = theme.heroTitle;
  const hImg = document.getElementById("hero-image");
  if (hImg && theme.heroImage) hImg.src = theme.heroImage;
}

const USER_THEMES = {
  light: {
    "--bg": "#f4f4f5",
    "--surface": "#ffffff",
    "--text": "#111111",
    "--muted": "#52525b",
    "--border": "#e4e4e7"
  },
  dark: {
    "--bg": "#0b0b0d",
    "--surface": "#18181b",
    "--text": "#f4f4f5",
    "--muted": "#a1a1aa",
    "--border": "#27272a"
  },
  gold: {
    "--bg": "#f3df9b",
    "--surface": "#fff8e1",
    "--text": "#111111",
    "--muted": "#4a3b10",
    "--border": "#c9a227"
  }
};

function applyUserMode(mode) {
  const chosen = USER_THEMES[mode] ? mode : "light";
  const vars = USER_THEMES[chosen];
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  document.body.classList.toggle("theme-dark", chosen === "dark");
  document.body.classList.toggle("theme-gold", chosen === "gold");
  try { localStorage.setItem("sb_user_mode_v1", chosen); } catch {}
  const sel = document.getElementById("user-theme-select");
  if (sel) sel.value = chosen;
}
