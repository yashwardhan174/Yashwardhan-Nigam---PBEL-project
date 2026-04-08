// ========================================
//  LUXE STORE — Application Logic
// ========================================

// ---------- Product Data ----------
const PRODUCTS = [
  {
    id: 1,
    name: "Eclipse Pro Headphones",
    category: "Audio",
    price: 349,
    originalPrice: 449,
    image: "images/headphones.png",
    tag: "sale",
    rating: 4.8,
    reviews: 2341,
    description: "Premium wireless over-ear headphones with active noise cancellation, 40-hour battery life, and studio-grade sound quality. Crafted with memory foam cushions and aerospace-grade aluminum.",
    features: ["Active Noise Cancellation", "40h Battery Life", "Hi-Res Audio", "Bluetooth 5.3", "Foldable Design", "Fast Charge"]
  },
  {
    id: 2,
    name: "Chronos Minimal Watch",
    category: "Accessories",
    price: 599,
    originalPrice: null,
    image: "images/watch.png",
    tag: "new",
    rating: 4.9,
    reviews: 876,
    description: "A masterpiece of minimalist design. Swiss-made automatic movement housed in a brushed titanium case with sapphire crystal glass. Water-resistant to 100m.",
    features: ["Swiss Movement", "Titanium Case", "Sapphire Crystal", "100m Water Resist", "Leather Strap", "5yr Warranty"]
  },
  {
    id: 3,
    name: "Nomad Urban Backpack",
    category: "Bags",
    price: 189,
    originalPrice: 229,
    image: "images/backpack.png",
    tag: "sale",
    rating: 4.7,
    reviews: 1544,
    description: "Engineered for the modern commuter. Features a dedicated laptop compartment, anti-theft hidden pocket, and weather-resistant Cordura® fabric with vegetable-tanned leather accents.",
    features: ["16\" Laptop Pocket", "Anti-theft Pocket", "Weather Resistant", "USB-C Pass-through", "Ergonomic Back", "25L Capacity"]
  },
  {
    id: 4,
    name: "Aero Runner Sneakers",
    category: "Footwear",
    price: 219,
    originalPrice: null,
    image: "images/sneakers.png",
    tag: "hot",
    rating: 4.6,
    reviews: 3201,
    description: "Ultra-lightweight performance sneakers built with responsive BOOST™ cushioning and a breathable knit upper. The perfect fusion of sport technology and street style.",
    features: ["BOOST™ Cushioning", "Knit Upper", "Carbon Fiber Plate", "Ultra Lightweight", "Recycled Materials", "Continental™ Sole"]
  },
  {
    id: 5,
    name: "Aviator Gold Sunglasses",
    category: "Accessories",
    price: 279,
    originalPrice: 329,
    image: "images/sunglasses.png",
    tag: "sale",
    rating: 4.8,
    reviews: 1122,
    description: "Handcrafted aviator sunglasses with polarized Carl Zeiss lenses and 24K gold-plated titanium frame. Includes premium leather case and microfiber cloth.",
    features: ["Zeiss Lenses", "Polarized", "24K Gold Plated", "UV400 Protection", "Titanium Frame", "Leather Case"]
  },
  {
    id: 6,
    name: "Eclipse Studio Headphones",
    category: "Audio",
    price: 499,
    originalPrice: null,
    image: "images/headphones.png",
    tag: "new",
    rating: 4.9,
    reviews: 654,
    description: "Professional studio monitoring headphones with planar magnetic drivers delivering unparalleled audio clarity. Built for producers, mixers, and audiophiles.",
    features: ["Planar Magnetic", "Open-Back Design", "Detachable Cable", "Velour Ear Pads", "Wide Soundstage", "Reference Tuning"]
  },
  {
    id: 7,
    name: "Voyager Duffel Bag",
    category: "Bags",
    price: 259,
    originalPrice: null,
    image: "images/backpack.png",
    tag: null,
    rating: 4.5,
    reviews: 987,
    description: "Premium travel duffel crafted from full-grain leather with brass hardware. Features a shoe compartment, trolley sleeve, and organizational pockets for seamless travel.",
    features: ["Full-Grain Leather", "Shoe Compartment", "Trolley Sleeve", "Brass Hardware", "Detach. Strap", "40L Capacity"]
  },
  {
    id: 8,
    name: "Zenith Smartwatch",
    category: "Accessories",
    price: 449,
    originalPrice: 549,
    image: "images/watch.png",
    tag: "sale",
    rating: 4.7,
    reviews: 2100,
    description: "Next-gen smartwatch with always-on AMOLED display, advanced health monitoring, 14-day battery life, and a sleek ceramic case that blurs the line between tech and luxury.",
    features: ["AMOLED Display", "14-Day Battery", "Health Monitoring", "Ceramic Case", "5ATM Waterproof", "GPS + NFC"]
  },
  {
    id: 9,
    name: "Street Elite Sneakers",
    category: "Footwear",
    price: 289,
    originalPrice: null,
    image: "images/sneakers.png",
    tag: "new",
    rating: 4.8,
    reviews: 1876,
    description: "Limited edition street-style sneakers featuring premium Italian leather, hand-stitched detailing, and a custom-molded sole. Only 5,000 pairs worldwide.",
    features: ["Italian Leather", "Hand-Stitched", "Limited Edition", "Custom Sole", "Numbered Pair", "Premium Box"]
  },
  {
    id: 10,
    name: "Retro Round Sunglasses",
    category: "Accessories",
    price: 199,
    originalPrice: null,
    image: "images/sunglasses.png",
    tag: null,
    rating: 4.4,
    reviews: 765,
    description: "Vintage-inspired round frames crafted from acetate with gradient lenses. A timeless design that adds character to any outfit.",
    features: ["Acetate Frame", "Gradient Lenses", "Spring Hinges", "UV400 Protection", "Unisex Design", "Hard Case"]
  },
  {
    id: 11,
    name: "Pulse Wireless Earbuds",
    category: "Audio",
    price: 179,
    originalPrice: 229,
    image: "images/headphones.png",
    tag: "hot",
    rating: 4.6,
    reviews: 4520,
    description: "True wireless earbuds with adaptive noise cancellation, spatial audio, and 32-hour total playtime. IPX5 water resistance for all-day wear.",
    features: ["Spatial Audio", "Adaptive ANC", "32h Total Playtime", "IPX5 Rated", "Wireless Charging", "Multi-device"]
  },
  {
    id: 12,
    name: "Trail Hiker Boots",
    category: "Footwear",
    price: 329,
    originalPrice: null,
    image: "images/sneakers.png",
    tag: null,
    rating: 4.7,
    reviews: 1230,
    description: "All-terrain hiking boots with Gore-Tex® waterproof lining, Vibram® outsole, and ankle support system. Built to conquer mountains and city streets alike.",
    features: ["Gore-Tex® Lining", "Vibram® Sole", "Ankle Support", "Waterproof", "Recycled Laces", "EVA Midsole"]
  }
];

// ---------- Categories ----------
const CATEGORIES = [
  { name: "Audio", icon: "🎧", count: 3 },
  { name: "Accessories", icon: "⌚", count: 4 },
  { name: "Bags", icon: "🎒", count: 2 },
  { name: "Footwear", icon: "👟", count: 3 }
];

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem('luxe-cart') || '[]');
let currentFilter = 'All';
let searchQuery = '';
let modalQuantity = 1;

// ---------- DOM Elements ----------
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderProducts();
  updateCartUI();
  setupNavbar();
  setupSearch();
  setupScrollAnimations();
  setupCartPanel();
  setupModal();
  setupNewsletter();
});

// ---------- Navbar ----------
function setupNavbar() {
  const navbar = $('.navbar');
  const links = $$('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href');
      if (target.startsWith('#')) {
        const el = $(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Mobile menu
  const mobileBtn = $('.mobile-menu-btn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      const navLinks = $('.nav-links');
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }
}

// ---------- Search ----------
function setupSearch() {
  const input = $('.nav-search input');
  if (!input) return;

  input.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderProducts();
  });
}

// ---------- Categories ----------
function renderCategories() {
  const grid = $('.categories-grid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card fade-in" data-category="${cat.name}">
      <div class="category-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.count} Products</p>
    </div>
  `).join('');

  $$('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      currentFilter = card.dataset.category;
      const shopSection = $('#shop');
      if (shopSection) shopSection.scrollIntoView({ behavior: 'smooth' });

      // Update filter tabs
      setTimeout(() => {
        $$('.filter-tab').forEach(tab => {
          tab.classList.toggle('active', tab.dataset.filter === currentFilter);
        });
        renderProducts();
      }, 400);
    });
  });
}

// ---------- Products ----------
function renderProducts() {
  const grid = $('.products-grid');
  const countEl = $('.products-count');
  if (!grid) return;

  let filtered = PRODUCTS;

  if (currentFilter !== 'All') {
    filtered = filtered.filter(p => p.category === currentFilter);
  }

  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery)
    );
  }

  if (countEl) countEl.textContent = `${filtered.length} Products`;

  grid.innerHTML = filtered.map(product => `
    <div class="product-card fade-in" data-id="${product.id}">
      <div class="product-image">
        ${product.tag ? `<span class="product-tag ${product.tag}">${product.tag}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">
          <button class="product-overlay-btn" data-action="view" data-id="${product.id}" title="Quick View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="product-overlay-btn" data-action="cart" data-id="${product.id}" title="Add to Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <div class="stars">${renderStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="current-price">$${product.price}</span>
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  // Bind product card events
  $$('.product-overlay-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      if (btn.dataset.action === 'cart') {
        addToCart(id);
      } else {
        openProductModal(id);
      }
    });
  });

  $$('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      openProductModal(parseInt(card.dataset.id));
    });
  });

  // Re-trigger scroll animations
  setupScrollAnimations();
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (hasHalf) html += '★';
  for (let i = full + (hasHalf ? 1 : 0); i < 5; i++) html += '☆';
  return html;
}

// ---------- Filter Tabs ----------
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-tab')) {
    currentFilter = e.target.dataset.filter;
    $$('.filter-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    renderProducts();
  }
});

// ---------- Product Modal ----------
function setupModal() {
  const backdrop = $('.modal-backdrop');
  if (!backdrop) return;

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProductModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
  });
}

function openProductModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  modalQuantity = 1;
  const backdrop = $('.modal-backdrop');
  const modal = $('.modal');

  modal.innerHTML = `
    <div class="modal-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-body">
      <button class="modal-close" onclick="closeProductModal()">✕</button>
      <span class="modal-category">${product.category}</span>
      <h2 class="modal-title">${product.name}</h2>
      <div class="product-rating">
        <div class="stars">${renderStars(product.rating)}</div>
        <span class="rating-count">${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
      </div>
      <p class="modal-description">${product.description}</p>
      <div class="modal-price">
        <span class="current-price">$${product.price}</span>
        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
      </div>
      <div class="modal-features">
        ${product.features.map(f => `
          <div class="modal-feature">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            ${f}
          </div>
        `).join('')}
      </div>
      <div class="quantity-selector">
        <span style="font-size:var(--fs-sm);color:var(--text-secondary);">Quantity:</span>
        <button class="qty-btn" onclick="updateModalQty(-1)">−</button>
        <span class="qty-value" id="modal-qty">${modalQuantity}</span>
        <button class="qty-btn" onclick="updateModalQty(1)">+</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, modalQuantity); closeProductModal();">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          Add to Cart — $${product.price * modalQuantity}
        </button>
        <button class="btn btn-secondary btn-lg" onclick="closeProductModal()">
          Cancel
        </button>
      </div>
    </div>
  `;

  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const backdrop = $('.modal-backdrop');
  if (backdrop) {
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateModalQty(delta) {
  modalQuantity = Math.max(1, Math.min(10, modalQuantity + delta));
  const el = $('#modal-qty');
  if (el) el.textContent = modalQuantity;

  // Update add to cart button price
  const btn = $('.modal-actions .btn-primary');
  if (btn) {
    const product = PRODUCTS.find(p => btn.getAttribute('onclick').includes(p.id));
    // Simple update of the button
  }
}

// ---------- Cart ----------
function addToCart(id, qty = 1) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart();
  updateCartUI();
  showToast(PRODUCTS.find(p => p.id === id));
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateCartItemQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('luxe-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const countEl = $('.cart-count');
  const count = getCartCount();
  if (countEl) {
    countEl.textContent = count;
    countEl.classList.toggle('visible', count > 0);
  }
}

// ---------- Cart Panel ----------
function setupCartPanel() {
  const cartBtn = $('.cart-btn');
  const panel = $('.cart-panel');
  const backdrop = $('.cart-panel-backdrop');
  const closeBtn = $('.cart-close');

  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      openCartPanel();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeCartPanel);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCartPanel);
  }
}

function openCartPanel() {
  const panel = $('.cart-panel');
  const backdrop = $('.cart-panel-backdrop');
  if (panel) panel.classList.add('active');
  if (backdrop) backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}

function closeCartPanel() {
  const panel = $('.cart-panel');
  const backdrop = $('.cart-panel-backdrop');
  if (panel) panel.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function renderCartItems() {
  const container = $('.cart-items');
  const footer = $('.cart-footer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        <p>Your cart is empty</p>
        <button class="btn btn-secondary btn-sm" onclick="closeCartPanel()">Continue Shopping</button>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = '';

  container.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">$${product.price * item.qty}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateCartItemQty(${item.id}, -1)">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Update footer
  const total = getCartTotal();
  const shipping = total > 500 ? 0 : 15;
  const summaryEl = $('.cart-summary');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="cart-summary-row">
        <span>Subtotal</span>
        <span>$${total.toLocaleString()}</span>
      </div>
      <div class="cart-summary-row">
        <span>Shipping</span>
        <span>${shipping === 0 ? 'Free' : '$' + shipping}</span>
      </div>
      <div class="cart-summary-row total">
        <span>Total</span>
        <span>$${(total + shipping).toLocaleString()}</span>
      </div>
    `;
  }
}

// ---------- Toast Notifications ----------
function showToast(product) {
  if (!product) return;

  let container = $('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    </div>
    <div class="toast-message">
      <div class="toast-title">Added to cart</div>
      <div class="toast-subtitle">${product.name}</div>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ---------- Newsletter ----------
function setupNewsletter() {
  const form = $('.cta-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('input', form);
    if (input && input.value) {
      input.value = '';
      showSubscribeToast();
    }
  });
}

function showSubscribeToast() {
  let container = $('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    </div>
    <div class="toast-message">
      <div class="toast-title">Subscribed!</div>
      <div class="toast-subtitle">Welcome to the LUXE club ✨</div>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---------- Scroll Animations ----------
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  $$('.fade-in:not(.visible)').forEach(el => observer.observe(el));
}
