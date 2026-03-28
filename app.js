// ===== PRODUCT DATA =====
const products = [
  { id: 1, name: 'Air Max Pulse', brand: 'SportX', price: 2890000, oldPrice: 3450000, image: 'images/shoe_running.png', badge: 'sale', rating: 4.8, reviews: 234 },
  { id: 2, name: 'Ultra Boost Pro', brand: 'RunFlex', price: 3290000, oldPrice: null, image: 'images/shoe_sport.png', badge: 'new', rating: 4.9, reviews: 189 },
  { id: 3, name: 'Speed Runner X', brand: 'SportX', price: 2490000, oldPrice: null, image: 'images/shoe_sneaker_red.png', badge: 'hot', rating: 4.7, reviews: 312 },
  { id: 4, name: 'Cloud Walker', brand: 'AeroStep', price: 2190000, oldPrice: 2690000, image: 'images/shoe_sneaker_grey.png', badge: 'sale', rating: 4.6, reviews: 156 },
  { id: 5, name: 'Zoom Sprint', brand: 'RunFlex', price: 3690000, oldPrice: null, image: 'images/shoe_sneaker_blue.png', badge: 'new', rating: 4.9, reviews: 98 },
  { id: 6, name: 'Street Force', brand: 'UrbanKick', price: 1990000, oldPrice: null, image: 'images/shoe_trendy.png', badge: null, rating: 4.5, reviews: 421 },
  { id: 7, name: 'Flex Motion', brand: 'AeroStep', price: 2790000, oldPrice: 3190000, image: 'images/shoe_casual.png', badge: 'sale', rating: 4.7, reviews: 267 },
  { id: 8, name: 'Power Stride', brand: 'SportX', price: 3490000, oldPrice: null, image: 'images/hero_shoe.png', badge: 'hot', rating: 4.8, reviews: 145 }
];

let cart = [];

// ===== FORMAT PRICE =====
function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map(p => `
    <div class="product-card fade-up" data-id="${p.id}">
      <div class="product-image">
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge === 'sale' ? 'Giảm giá' : p.badge === 'new' ? 'Mới' : 'Hot'}</span>` : ''}
        <button class="product-wishlist" aria-label="Yêu thích">♡</button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span>
          <span>(${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(p.price)}
            ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})" aria-label="Thêm vào giỏ">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) { existingItem.qty++; }
  else { cart.push({ ...product, qty: 1 }); }
  updateCart();
  showToast(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(productId); return; }
  }
  updateCart();
}

function updateCart() {
  const countEl = document.getElementById('cartCount');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalItems;
  countEl.style.display = totalItems > 0 ? 'flex' : 'none';
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><div class="empty-icon">🛒</div><p>Giỏ hàng trống</p></div>`;
    totalEl.textContent = '0đ';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = formatPrice(total);
}

// ===== CART DRAWER TOGGLE =====
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('active');
  document.getElementById('cartOverlay').classList.toggle('active');
  document.body.style.overflow = document.getElementById('cartDrawer').classList.contains('active') ? 'hidden' : '';
}

// ===== TOAST =====
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.querySelector('.toast-text').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// ===== HEADER SCROLL =====
function initHeaderScroll() {
  window.addEventListener('scroll', () => {
    document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ===== SMOOTH SCROLL NAV =====
function initSmoothScroll() {
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ===== WISHLIST TOGGLE =====
document.addEventListener('click', e => {
  if (e.target.classList.contains('product-wishlist')) {
    e.target.textContent = e.target.textContent === '♡' ? '♥' : '♡';
    e.target.style.color = e.target.textContent === '♥' ? '#E74C3C' : '';
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
  initScrollAnimations();
  initHeaderScroll();
  initSmoothScroll();
});
