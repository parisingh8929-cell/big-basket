// ══════════════════════════════════════
//   BigBasket Clone — script.js
// ══════════════════════════════════════

// ── DATA ──────────────────────────────

const CATEGORIES = [
  "Fruits & Vegetables", "Dairy & Eggs", "Bakery", "Snacks",
  "Beverages", "Meat & Seafood", "Personal Care", "Cleaning",
  "Baby Care", "Pet Care", "Organic"
];

const QUICK_CATS = [
  { icon: "🥦", label: "Vegetables" },
  { icon: "🍎", label: "Fruits" },
  { icon: "🥛", label: "Dairy" },
  { icon: "🥩", label: "Meat" },
  { icon: "🍞", label: "Bakery" },
  { icon: "🥤", label: "Beverages" },
  { icon: "🍫", label: "Snacks" },
  { icon: "🧴", label: "Personal Care" },
];

const DEALS = [
  { id: 1,  name: "Organic Bananas",  weight: "500g",   price: 45,  mrp: 60,  emoji: "🍌", badge: "25% OFF", badgeClass: "" },
  { id: 2,  name: "Fresh Spinach",    weight: "250g",   price: 28,  mrp: 35,  emoji: "🌿", badge: "NEW",      badgeClass: "new-badge" },
  { id: 3,  name: "Farm Eggs",        weight: "12 pcs", price: 89,  mrp: 110, emoji: "🥚", badge: "19% OFF", badgeClass: "" },
  { id: 4,  name: "Sourdough Bread",  weight: "400g",   price: 120, mrp: 140, emoji: "🍞", badge: null,       badgeClass: "" },
  { id: 5,  name: "Red Apples",       weight: "1kg",    price: 140, mrp: 180, emoji: "🍎", badge: "22% OFF", badgeClass: "" },
  { id: 6,  name: "Amul Butter",      weight: "500g",   price: 250, mrp: 270, emoji: "🧈", badge: null,       badgeClass: "" },
  { id: 7,  name: "Mango Juice",      weight: "1L",     price: 85,  mrp: 100, emoji: "🥭", badge: "HOT",      badgeClass: "hot" },
  { id: 8,  name: "Greek Yogurt",     weight: "400g",   price: 110, mrp: 130, emoji: "🫙", badge: "15% OFF", badgeClass: "" },
  { id: 9,  name: "Sweet Corn",       weight: "3 pcs",  price: 55,  mrp: 70,  emoji: "🌽", badge: null,       badgeClass: "" },
  { id: 10, name: "Dark Chocolate",   weight: "100g",   price: 199, mrp: 250, emoji: "🍫", badge: "20% OFF", badgeClass: "" },
];

const BESTSELLERS = [
  { id: 11, name: "Lay's Chips",   weight: "200g", price: 55, mrp: 65,  emoji: "🥔", badge: "HOT",     badgeClass: "hot" },
  { id: 12, name: "Whole Milk",    weight: "1L",   price: 68, mrp: 72,  emoji: "🥛", badge: null,       badgeClass: "" },
  { id: 13, name: "Paneer",        weight: "200g", price: 95, mrp: 120, emoji: "🧀", badge: "21% OFF", badgeClass: "" },
  { id: 14, name: "Tomatoes",      weight: "500g", price: 30, mrp: 40,  emoji: "🍅", badge: "25% OFF", badgeClass: "" },
  { id: 15, name: "Orange Juice",  weight: "1L",   price: 99, mrp: 120, emoji: "🍊", badge: "NEW",      badgeClass: "new-badge" },
];

const BRANDS = [
  { emoji: "🧴", name: "Dove",          sub: "Personal Care" },
  { emoji: "🥛", name: "Amul",          sub: "Dairy Products" },
  { emoji: "🍫", name: "Cadbury",       sub: "Chocolates" },
  { emoji: "🧹", name: "Dettol",        sub: "Hygiene" },
  { emoji: "🫗", name: "Tropicana",     sub: "Juices" },
  { emoji: "🌿", name: "Organic India", sub: "Organic" },
];

const ALL_PRODUCTS = [...DEALS, ...BESTSELLERS];

// ── CART STATE ─────────────────────────
// { productId: { product, qty } }
let cart = {};

// ── TOAST ──────────────────────────────
let toastTimer;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ── CART FUNCTIONS ─────────────────────

function addToCart(productId) {
  const product = ALL_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  if (cart[productId]) {
    cart[productId].qty++;
  } else {
    cart[productId] = { product, qty: 1 };
  }

  renderCartUI();
  renderAllGrids();
  showToast(product.name + ' added! 🛒');
}

function changeQty(productId, delta) {
  if (!cart[productId]) return;
  cart[productId].qty += delta;
  if (cart[productId].qty <= 0) delete cart[productId];
  renderCartUI();
  renderAllGrids();
}

function getQty(productId) {
  return cart[productId] ? cart[productId].qty : 0;
}

// ── PRODUCT CARD HTML ──────────────────

function productCardHTML(product) {
  const qty = getQty(product.id);

  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.badgeClass}">${product.badge}</span>`
    : '';

  const controlHTML = qty === 0
    ? `<button class="add-btn" onclick="addToCart(${product.id})">ADD</button>`
    : `<div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
        <span class="qty-num">${qty}</span>
        <button class="qty-btn" onclick="changeQty(${product.id}, +1)">+</button>
      </div>`;

  const mrpHTML = product.mrp
    ? `<span class="product-mrp">₹${product.mrp}</span>`
    : '';

  return `
    <div class="product-card">
      ${badgeHTML}
      <div class="product-img">${product.emoji}</div>
      <div class="product-name">${product.name}</div>
      <div class="product-weight">${product.weight}</div>
      <div class="product-price-row">
        <div class="price-block">
          <span class="product-price">₹${product.price}</span>
          ${mrpHTML}
        </div>
        ${controlHTML}
      </div>
    </div>
  `;
}

// ── RENDER GRIDS ───────────────────────

function renderGrid(gridId, products) {
  const el = document.getElementById(gridId);
  if (!el) return;
  el.innerHTML = products.map(productCardHTML).join('');
}

function renderAllGrids() {
  renderGrid('deals-grid', DEALS);
  renderGrid('bestsellers-grid', BESTSELLERS);

  // Also refresh search results if search is active
  const q = document.getElementById('search-input').value.trim();
  if (q) renderSearchResults(q);
}

// ── SEARCH ─────────────────────────────

function renderSearchResults(q) {
  const filtered = ALL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase())
  );

  document.getElementById('search-title').textContent = `Results for "${q}"`;
  document.getElementById('search-subtitle').textContent = filtered.length + ' products found';

  const grid = document.getElementById('search-product-grid');
  grid.innerHTML = filtered.map(productCardHTML).join('');
  grid.style.display = filtered.length > 0 ? 'grid' : 'none';

  document.getElementById('no-results').style.display = filtered.length === 0 ? 'block' : 'none';
}

// ── CART UI RENDER ─────────────────────

function renderCartUI() {
  const items     = Object.values(cart);
  const totalQty  = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  // Update badge on cart button
  const badge = document.getElementById('cart-badge');
  badge.textContent = totalQty;
  badge.style.display = totalQty > 0 ? 'flex' : 'none';

  // Update numbers inside cart panel
  document.getElementById('cart-count-label').textContent = totalQty;
  document.getElementById('cart-items-count').textContent = totalQty;
  document.getElementById('cart-total').textContent = totalPrice;

  const container = document.getElementById('cart-items-container');
  const footer    = document.getElementById('cart-footer');

  if (items.length === 0) {
    // Empty state
    container.innerHTML = `
      <div class="empty-cart">
        <div class="big-emoji">🛒</div>
        <p>Your cart is empty</p>
        <p style="font-size:13px;color:var(--gray-400)">Add items to get started!</p>
      </div>`;
    footer.style.display = 'none';
  } else {
    // Cart items list
    container.innerHTML = items.map(({ product, qty }) => `
      <div class="cart-item">
        <div class="cart-item-emoji">${product.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-weight">${product.weight}</div>
          <div class="cart-item-price">₹${product.price * qty}</div>
        </div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${product.id}, +1)">+</button>
        </div>
      </div>
    `).join('');
    footer.style.display = 'block';
  }
}

// ── CART OPEN / CLOSE ──────────────────

function openCart() {
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// ── RENDER CATEGORY TABS ───────────────

function renderCategoryTabs() {
  const nav = document.getElementById('cat-nav-inner');
  CATEGORIES.forEach((cat, i) => {
    const btn = document.createElement('button');
    btn.className = 'cat-tab' + (i === 0 ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', function () {
      document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
    nav.appendChild(btn);
  });
}

// ── RENDER QUICK CATS ──────────────────

function renderQuickCats() {
  const el = document.getElementById('quick-cats');
  el.innerHTML = QUICK_CATS.map(c => `
    <div class="quick-cat">
      <span class="qc-icon">${c.icon}</span>
      <span class="qc-label">${c.label}</span>
    </div>
  `).join('');
}

// ── RENDER BRANDS ──────────────────────

function renderBrands() {
  const el = document.getElementById('brands-row');
  el.innerHTML = BRANDS.map(b => `
    <div class="brand-card">
      <div class="brand-emoji">${b.emoji}</div>
      <div class="brand-name">${b.name}</div>
      <div class="brand-sub">${b.sub}</div>
    </div>
  `).join('');
}

// ── EVENT LISTENERS ────────────────────

// Search
document.getElementById('search-input').addEventListener('input', function () {
  const q = this.value.trim();
  const homeContent     = document.getElementById('home-content');
  const searchSection   = document.getElementById('search-results-section');
  const clearBtn        = document.getElementById('search-clear');

  if (q) {
    homeContent.style.display   = 'none';
    searchSection.style.display = 'block';
    clearBtn.style.display      = 'block';
    renderSearchResults(q);
  } else {
    homeContent.style.display   = 'block';
    searchSection.style.display = 'none';
    clearBtn.style.display      = 'none';
  }
});

// Clear search
document.getElementById('search-clear').addEventListener('click', function () {
  document.getElementById('search-input').value   = '';
  document.getElementById('home-content').style.display          = 'block';
  document.getElementById('search-results-section').style.display = 'none';
  this.style.display = 'none';
});

// Open cart
document.getElementById('cart-btn-open').addEventListener('click', openCart);

// Close cart
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

// Checkout button
document.getElementById('checkout-btn').addEventListener('click', function () {
  showToast('Order placed successfully! 🎉');
  cart = {};
  renderCartUI();
  renderAllGrids();
  closeCart();
});

// ── INIT ───────────────────────────────

renderCategoryTabs();
renderQuickCats();
renderBrands();
renderAllGrids();
renderCartUI();