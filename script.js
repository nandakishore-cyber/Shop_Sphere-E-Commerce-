/* ==================== PRODUCT DATA ==================== */
const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999.99,
    originalPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Mobiles',
    badge: 'New',
    featured: true,
    popular: true
  },
  {
    id: 2,
    name: 'AirPods Pro',
    price: 249.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Headphones',
    badge: 'Hot',
    featured: true,
    popular: true
  },
  {
    id: 3,
    name: 'MacBook Pro',
    price: 1999.99,
    originalPrice: 2299.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Electronics',
    badge: 'Sale',
    featured: true,
    popular: true
  },
  {
    id: 4,
    name: 'Apple Watch Ultra',
    price: 799.99,
    originalPrice: 899.99,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Watches',
    badge: 'New',
    featured: true,
    popular: true
  },
  {
    id: 5,
    name: 'Sony WH-1000XM5',
    price: 349.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Headphones',
    featured: true,
    popular: false
  },
  {
    id: 6,
    name: 'Samsung Galaxy S24',
    price: 899.99,
    originalPrice: 999.99,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Mobiles',
    featured: true,
    popular: false
  },
  {
    id: 7,
    name: 'Designer Leather Bag',
    price: 189.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d12836?w=400&h=400&fit=crop',
    rating: 4,
    category: 'Fashion',
    featured: true,
    popular: false
  },
  {
    id: 8,
    name: 'Wireless Charger Pad',
    price: 39.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1591291614770-866a441e83fe?w=400&h=400&fit=crop',
    rating: 4,
    category: 'Accessories',
    featured: true,
    popular: false
  }
];

/* ==================== STATE ==================== */
let cart = JSON.parse(localStorage.getItem('shopsphere_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('shopsphere_wishlist')) || [];
let user = JSON.parse(localStorage.getItem('shopsphere_user')) || null;

/* ==================== DOM ELEMENTS ==================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProducts();
  initSwiper();
  initAOS();
  initCountdown();
  initEventListeners();
  updateCartUI();
  updateWishlistUI();
  initNavbarScroll();
  initActiveNavLinks();
});

/* ==================== THEME ==================== */
function initTheme() {
  const savedTheme = localStorage.getItem('shopsphere_theme') || 'dark';
  const savedAccent = localStorage.getItem('shopsphere_accent') || 'blue';

  document.documentElement.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-accent', savedAccent);

  updateThemeIcon(savedTheme);
  updateModeButtons(savedTheme);
  updateColorButtons(savedAccent);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('shopsphere_theme', next);
  updateThemeIcon(next);
  updateModeButtons(next);
}

function updateThemeIcon(theme) {
  const icon = $('#themeIcon');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

function updateModeButtons(theme) {
  $$('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === theme);
  });
}

function changeAccentColor(color) {
  document.documentElement.setAttribute('data-accent', color);
  localStorage.setItem('shopsphere_accent', color);
  updateColorButtons(color);
}

function updateColorButtons(color) {
  $$('.color-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === color);
  });
}

/* ==================== NAVBAR ==================== */
function toggleMenu() {
  $('#navLinks').classList.toggle('active');
  $('#hamburger').classList.toggle('active');
}

function initNavbarScroll() {
  const navbar = $('#navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function initActiveNavLinks() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
}

/* ==================== PRODUCTS RENDER ==================== */
function createProductCard(product) {
  const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
  const isWishlisted = wishlist.some(w => w.id === product.id);

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Wishlist">
          <i class="fas fa-heart"></i>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-rating">${stars}</div>
        <div class="product-price">
          <span class="current">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="original">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        <button class="add-cart-btn" onclick="addToCart(${product.id})">
          <i class="fas fa-shopping-cart"></i> Add To Cart
        </button>
      </div>
    </div>
  `;
}

function renderProducts() {
  const featured = products.filter(p => p.featured);
  const popular = products.filter(p => p.popular);

  const featuredGrid = $('#featuredProducts');
  if (featuredGrid) {
    featuredGrid.innerHTML = featured.map(createProductCard).join('');
  }

  const popularSlider = $('#popularProducts');
  if (popularSlider) {
    popularSlider.innerHTML = popular.map(p => `
      <div class="swiper-slide">${createProductCard(p)}</div>
    `).join('');
  }
}

function initSwiper() {
  new Swiper('.popular-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1200: { slidesPerView: 4 }
    }
  });
}

function initAOS() {
  AOS.init({ duration: 800, once: true, offset: 80 });
}

/* ==================== SEARCH ==================== */
function searchProducts(query) {
  const results = $('#searchResults');
  if (!query.trim()) {
    results.innerHTML = '';
    return;
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    results.innerHTML = '<p class="empty-state">No products found</p>';
    return;
  }

  results.innerHTML = filtered.map(p => `
    <div class="search-result-item" onclick="addToCart(${p.id}); closeSearch();">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <strong>${p.name}</strong>
        <span style="color:var(--primary);font-weight:700">$${p.price.toFixed(2)}</span>
      </div>
    </div>
  `).join('');
}

function openSearch() {
  $('#searchBar').classList.add('active');
  $('#searchInput').focus();
}

function closeSearch() {
  $('#searchBar').classList.remove('active');
  $('#searchInput').value = '';
  $('#searchResults').innerHTML = '';
}

/* ==================== CART ==================== */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: `${product.name} added to cart!`,
    showConfirmButton: false,
    timer: 2000,
    background: 'var(--bg-secondary)',
    color: 'var(--text)'
  });
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('shopsphere_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  $('#cartCount').textContent = count;

  const cartItems = $('#cartItems');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-state">Your cart is empty</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
  }

  $('#cartTotal').textContent = `$${total.toFixed(2)}`;
}

function openCart() {
  $('#cartSidebar').classList.add('active');
  $('#overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('#cartSidebar').classList.remove('active');
  $('#overlay').classList.remove('active');
  document.body.style.overflow = '';
}

/* ==================== WISHLIST ==================== */
function toggleWishlist(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const index = wishlist.findIndex(w => w.id === productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'info',
      title: 'Removed from wishlist',
      showConfirmButton: false,
      timer: 1500,
      background: 'var(--bg-secondary)',
      color: 'var(--text)'
    });
  } else {
    wishlist.push(product);
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Added to wishlist!',
      showConfirmButton: false,
      timer: 1500,
      background: 'var(--bg-secondary)',
      color: 'var(--text)'
    });
  }

  localStorage.setItem('shopsphere_wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  $('#wishlistCount').textContent = wishlist.length;

  const grid = $('#wishlistGrid');
  if (!grid) return;

  if (wishlist.length === 0) {
    grid.innerHTML = '<p class="empty-state">Your wishlist is empty. Start adding products you love!</p>';
  } else {
    grid.innerHTML = wishlist.map(item => `
      <div class="wishlist-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="wishlist-item-info">
          <strong>${item.name}</strong>
          <span>$${item.price.toFixed(2)}</span>
        </div>
        <button class="remove-btn" onclick="toggleWishlist(${item.id})">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `).join('');
  }
}

/* ==================== LOGIN MODAL ==================== */
function openLoginModal() {
  $('#loginModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
  $('#loginModal').classList.remove('active');
  document.body.style.overflow = '';
}

function handleLogin(e) {
  e.preventDefault();
  const email = $('#loginEmail').value;
  const password = $('#loginPassword').value;

  if (!email || !password) return;

  user = {
    name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    email
  };

  localStorage.setItem('shopsphere_user', JSON.stringify(user));
  updateProfileUI();
  closeLoginModal();

  Swal.fire({
    icon: 'success',
    title: 'Welcome back!',
    text: `Logged in as ${user.name}`,
    confirmButtonColor: 'var(--primary)',
    background: 'var(--bg-secondary)',
    color: 'var(--text)'
  });
}

function handleGoogleLogin() {
  user = { name: 'Google User', email: 'user@gmail.com' };
  localStorage.setItem('shopsphere_user', JSON.stringify(user));
  updateProfileUI();
  closeLoginModal();

  Swal.fire({
    icon: 'success',
    title: 'Google Login',
    text: 'Successfully signed in with Google!',
    confirmButtonColor: 'var(--primary)',
    background: 'var(--bg-secondary)',
    color: 'var(--text)'
  });
}

function updateProfileUI() {
  if (user) {
    $('#profileName').textContent = user.name;
    $('#profileEmail').textContent = user.email;
  }
}

/* ==================== COUNTDOWN ==================== */
function initCountdown() {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 14);

  function update() {
    const now = new Date();
    const diff = endDate - now;

    if (diff <= 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    $('#days').textContent = String(days).padStart(2, '0');
    $('#hours').textContent = String(hours).padStart(2, '0');
    $('#minutes').textContent = String(minutes).padStart(2, '0');
    $('#seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==================== EVENT LISTENERS ==================== */
function initEventListeners() {
  $('#hamburger')?.addEventListener('click', toggleMenu);

  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      $('#navLinks')?.classList.remove('active');
      $('#hamburger')?.classList.remove('active');
    });
  });

  $('#themeToggle')?.addEventListener('click', toggleTheme);

  $('#searchBtn')?.addEventListener('click', openSearch);
  $('#searchClose')?.addEventListener('click', closeSearch);
  $('#searchInput')?.addEventListener('input', (e) => searchProducts(e.target.value));

  $('#cartBtn')?.addEventListener('click', openCart);
  $('#closeCart')?.addEventListener('click', closeCart);
  $('#overlay')?.addEventListener('click', () => {
    closeCart();
    closeLoginModal();
  });

  $('#profileBtn')?.addEventListener('click', () => {
    if (!user) {
      openLoginModal();
    } else {
      document.querySelector('#profile')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#closeLoginModal')?.addEventListener('click', closeLoginModal);
  $('#loginForm')?.addEventListener('submit', handleLogin);
  $('#googleLogin')?.addEventListener('click', handleGoogleLogin);

  $('#checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Cart is empty',
        text: 'Add some products before checking out!',
        confirmButtonColor: 'var(--primary)',
        background: 'var(--bg-secondary)',
        color: 'var(--text)'
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Order Placed!',
      text: `Total: $${cart.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)}`,
      confirmButtonColor: 'var(--primary)',
      background: 'var(--bg-secondary)',
      color: 'var(--text)'
    });

    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
  });

  $$('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => changeAccentColor(btn.dataset.color));
  });

  $$('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.mode;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('shopsphere_theme', theme);
      updateThemeIcon(theme);
      updateModeButtons(theme);
    });
  });

  $$('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      openSearch();
      $('#searchInput').value = category;
      searchProducts(category);
    });
  });

  $$('.profile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.profile-tab').forEach(t => t.classList.remove('active'));
      $$('.profile-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      $(`#${tab.dataset.tab}Tab`)?.classList.add('active');
    });
  });

  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsletterEmail').value;
    Swal.fire({
      icon: 'success',
      title: 'Subscribed!',
      text: `Thanks for subscribing with ${email}`,
      confirmButtonColor: 'var(--primary)',
      background: 'var(--bg-secondary)',
      color: 'var(--text)'
    });
    e.target.reset();
  });

  $('#contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'We\'ll get back to you soon.',
      confirmButtonColor: 'var(--primary)',
      background: 'var(--bg-secondary)',
      color: 'var(--text)'
    });
    e.target.reset();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeLoginModal();
      closeSearch();
    }
  });

  updateProfileUI();
}
