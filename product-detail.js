// ===== PRODUCT DETAIL PAGE JS =====

// Change main image
function changeImage(thumb, src) {
  document.getElementById('mainImg').src = src;
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

// Select color
function selectColor(btn) {
  document.querySelectorAll('.pd-color').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('colorName').textContent = btn.dataset.color;
}

// Select size
function selectSize(btn) {
  if (btn.classList.contains('disabled')) return;
  document.querySelectorAll('.pd-size:not(.disabled)').forEach(s => s.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('sizeName').textContent = 'Size ' + btn.textContent;
}

// Change quantity
function changeQty(delta) {
  const input = document.getElementById('qtyInput');
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  if (val > 10) val = 10;
  input.value = val;
}

// Switch tabs
function switchTab(tabBtn, tabId) {
  document.querySelectorAll('.pd-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pd-tab-content').forEach(c => c.classList.remove('active'));
  tabBtn.classList.add('active');
  document.getElementById('tab-' + tabId).classList.add('active');
}

// Add to cart from detail page
function addToCartDetail() {
  const size = document.querySelector('.pd-size.active');
  if (!size) {
    showToast('Vui lòng chọn size!');
    return;
  }
  const qty = parseInt(document.getElementById('qtyInput').value);
  const color = document.getElementById('colorName').textContent;
  showToast(`Đã thêm ${qty} đôi Air Max Pulse (${color}, Size ${size.textContent}) vào giỏ hàng!`);
}

// Buy now
function buyNow() {
  const size = document.querySelector('.pd-size.active');
  if (!size) {
    showToast('Vui lòng chọn size trước khi mua!');
    return;
  }
  showToast('Đang chuyển đến trang thanh toán...');
}

// Wishlist toggle
document.addEventListener('DOMContentLoaded', () => {
  const wishBtn = document.querySelector('.pd-wishlist-btn');
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      if (wishBtn.textContent.includes('♡')) {
        wishBtn.textContent = '♥ Đã yêu thích';
        wishBtn.style.background = '#FDECEA';
        wishBtn.style.color = '#E74C3C';
        showToast('Đã thêm vào danh sách yêu thích!');
      } else {
        wishBtn.textContent = '♡ Yêu thích';
        wishBtn.style.background = '';
        wishBtn.style.color = '';
      }
    });
  }
});
