// ========== MODAL DISKON OTOMATIS (hanya di index) ==========
if(document.getElementById('discountModal')) {
  const modal = document.getElementById('discountModal');
  const main = document.getElementById('mainContent');
  const closeModal = () => {
    modal.style.display = 'none';
    main.style.display = 'block';
    document.body.style.overflow = 'auto';
  };
  document.getElementById('closeDiscountModalBtn')?.addEventListener('click', closeModal);
  document.getElementById('closeModalAltBtn')?.addEventListener('click', closeModal);
  document.getElementById('ambilPromoBtn')?.addEventListener('click', () => {
    alert('🎉 Kode promo TOPGAME25 disalin! (Simulasi)');
    closeModal();
  });
}

// ========== HERO SLIDER (hanya di index) ==========
if(document.querySelector('.hero-slider')) {
  let slideIndex = 0;
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.dots-container');
  let autoSlideInterval;
  function createDots() {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === slideIndex) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  }
  function updateSlidesAndDots() {
    slides.forEach((slide, i) => slide.classList.toggle('active', i === slideIndex));
    document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === slideIndex));
  }
  function goToSlide(index) { slideIndex = (index + slides.length) % slides.length; updateSlidesAndDots(); resetAutoSlide(); }
  function nextSlide() { goToSlide(slideIndex + 1); }
  function prevSlide() { goToSlide(slideIndex - 1); }
  function resetAutoSlide() { if (autoSlideInterval) clearInterval(autoSlideInterval); autoSlideInterval = setInterval(nextSlide, 5000); }
  document.querySelector('.next')?.addEventListener('click', nextSlide);
  document.querySelector('.prev')?.addEventListener('click', prevSlide);
  createDots();
  resetAutoSlide();
}

// ========== COUNTDOWN TIMER ==========
function getNextFlashEndDate() { let target = new Date(); target.setDate(target.getDate() + 6); target.setHours(4, 0, 0, 0); return target; }
let countdownDate = getNextFlashEndDate();
function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;
  if (distance < 0) { countdownDate = getNextFlashEndDate(); updateCountdown(); return; }
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  if(document.getElementById('days')) document.getElementById('days').innerText = String(days).padStart(2,'0');
  if(document.getElementById('hours')) document.getElementById('hours').innerText = String(hours).padStart(2,'0');
  if(document.getElementById('minutes')) document.getElementById('minutes').innerText = String(minutes).padStart(2,'0');
  if(document.getElementById('seconds')) document.getElementById('seconds').innerText = String(seconds).padStart(2,'0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ========== PENCARIAN PRODUK DI INDEX ==========
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchButton');
if(searchInput && searchBtn) {
  const filterProducts = () => {
    const keyword = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
      const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
      const meta = card.querySelector('.product-meta')?.innerText.toLowerCase() || '';
      card.style.display = (title.includes(keyword) || meta.includes(keyword)) ? 'flex' : 'none';
    });
  };
  searchInput.addEventListener('input', filterProducts);
  searchBtn.addEventListener('click', filterProducts);
}

// ========== ORDER WHATSAPP DARI CARD PRODUK ==========
const orderModal = document.getElementById('orderModal');
let currentOrder = {};
if(orderModal) {
  document.querySelectorAll('.btn-topup').forEach(btn => {
    btn.addEventListener('click', () => {
      currentOrder = {
        product: btn.getAttribute('data-product'),
        price: btn.getAttribute('data-price'),
        discount: btn.getAttribute('data-discount')
      };
      document.getElementById('orderProductName').innerText = currentOrder.product;
      document.getElementById('orderDiscount').innerText = currentOrder.discount;
      document.getElementById('orderPrice').innerText = currentOrder.price;
      orderModal.classList.add('show-order');
    });
  });
  document.getElementById('closeOrderModal')?.addEventListener('click', () => orderModal.classList.remove('show-order'));
  document.getElementById('cancelOrderBtn')?.addEventListener('click', () => orderModal.classList.remove('show-order'));
  document.getElementById('confirmWhatsappBtn')?.addEventListener('click', () => {
    const msg = `Halo%20Admin%2C%20saya%20ingin%20Top%20Up%20${encodeURIComponent(currentOrder.product)}%20dengan%20harga%20${encodeURIComponent(currentOrder.price)}%20(diskon%20${encodeURIComponent(currentOrder.discount)}).%20ID%20saya%20nanti%20saya%20isi.`;
    window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
    orderModal.classList.remove('show-order');
  });
}

// ========== HALAMAN GAME ==========
if(document.getElementById('gameListContainer')) {
  const games = ['Mobile Legends','Free Fire','Valorant','Genshin Impact','PUBG Mobile','Call of Duty','Arena of Valor','League of Legends'];
  const container = document.getElementById('gameListContainer');
  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card 3d-card';
    card.innerHTML = `<i class="fas fa-gamepad fa-3x"></i><h3>${game}</h3><button class="select-game-btn" data-game="${game}">Pesan Sekarang</button>`;
    container.appendChild(card);
  });
  document.querySelectorAll('.select-game-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const gameName = btn.getAttribute('data-game');
      document.getElementById('selectedGame').value = gameName;
      document.getElementById('orderFormGame').style.display = 'block';
      document.getElementById('orderFormGame').scrollIntoView({ behavior: 'smooth' });
    });
  });
  const formGame = document.getElementById('gameOrderForm');
  if(formGame) {
    formGame.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value;
      const phone = document.getElementById('phoneNumber').value;
      const amount = document.getElementById('itemAmount').value;
      const game = document.getElementById('selectedGame').value;
      if(!name || !phone || !amount) return alert('Lengkapi semua data!');
      const msg = `Halo%20saya%20${encodeURIComponent(name)}%20ingin%20Top%20Up%20${encodeURIComponent(game)}%20sebanyak%20${encodeURIComponent(amount)}.%20No%20HP%3A%20${encodeURIComponent(phone)}`;
      window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
      formGame.reset();
      document.getElementById('orderFormGame').style.display = 'none';
    });
  }
  // Pencarian game
  const searchGame = document.getElementById('searchGame');
  const searchGameBtn = document.getElementById('searchGameBtn');
  if(searchGame && searchGameBtn) {
    const filterGames = () => {
      const keyword = searchGame.value.trim().toLowerCase();
      document.querySelectorAll('.game-card').forEach(card => {
        const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
        card.style.display = title.includes(keyword) ? 'flex' : 'none';
      });
    };
    searchGame.addEventListener('input', filterGames);
    searchGameBtn.addEventListener('click', filterGames);
  }
}

// ========== LACAK PESANAN ==========
if(document.getElementById('cekStatusBtn')) {
  document.getElementById('cekStatusBtn').addEventListener('click', () => {
    const id = document.getElementById('trackingId').value;
    const resultDiv = document.getElementById('statusResult');
    if(!id) return alert('Masukkan ID Transaksi atau No. HP');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengecek...';
    setTimeout(() => {
      resultDiv.innerHTML = `✅ Status: Pesanan dengan ID ${id} sedang diproses. Estimasi selesai 1x24 jam. Jika belum muncul, hubungi CS.`;
    }, 1000);
  });
}

// ========== HALAMAN PROMO (render semua produk promo) ==========
if(document.getElementById('allPromoGrid')) {
  const promoProducts = [
    { name: 'Mobile Legends Weekly Pass', oldPrice: 'Rp 110.000', newPrice: 'Rp 60.500', discount: '-45% OFF', img: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=150' },
    { name: 'Free Fire 210 Diamonds', oldPrice: 'Rp 65.000', newPrice: 'Rp 63.700', discount: '-2% OFF', img: 'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?w=150' },
    { name: 'Free Fire 355 Diamonds', oldPrice: 'Rp 105.000', newPrice: 'Rp 102.900', discount: '-2% OFF', img: 'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?w=150' },
    { name: 'Valorant 1000 VP', oldPrice: 'Rp 175.000', newPrice: 'Rp 166.250', discount: '-5% OFF', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150' }
  ];
  const grid = document.getElementById('allPromoGrid');
  promoProducts.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="badge-discount">${p.discount}</div>
      <div class="product-img"><img src="${p.img}" alt="${p.name}"></div>
      <h3>${p.name}</h3>
      <div class="price"><span class="old-price">${p.oldPrice}</span><span class="new-price">${p.newPrice}</span></div>
      <button class="btn-topup" data-product="${p.name}" data-price="${p.newPrice}" data-discount="${p.discount}">Top Up</button>
    `;
    grid.appendChild(card);
  });
  // Attach event untuk tombol topup di promo page
  document.querySelectorAll('#allPromoGrid .btn-topup').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = btn.getAttribute('data-product');
      const price = btn.getAttribute('data-price');
      const discount = btn.getAttribute('data-discount');
      if(orderModal) {
        currentOrder = { product, price, discount };
        document.getElementById('orderProductName').innerText = product;
        document.getElementById('orderDiscount').innerText = discount;
        document.getElementById('orderPrice').innerText = price;
        orderModal.classList.add('show-order');
      } else {
        // fallback langsung wa
        const msg = `Halo%20Admin%2C%20saya%20ingin%20Top%20Up%20${encodeURIComponent(product)}%20harga%20${encodeURIComponent(price)}%20(${encodeURIComponent(discount)})`;
        window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
      }
    });
  });
  // pencarian promo
  const searchPromo = document.getElementById('searchPromo');
  const searchPromoBtn = document.getElementById('searchPromoBtn');
  if(searchPromo && searchPromoBtn) {
    const filterPromo = () => {
      const keyword = searchPromo.value.trim().toLowerCase();
      document.querySelectorAll('#allPromoGrid .product-card').forEach(card => {
        const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
        card.style.display = title.includes(keyword) ? 'flex' : 'none';
      });
    };
    searchPromo.addEventListener('input', filterPromo);
    searchPromoBtn.addEventListener('click', filterPromo);
  }
}

// ========== CONTACT WHATSAPP ==========
if(document.getElementById('waContactBtn')) {
  document.getElementById('waContactBtn').addEventListener('click', () => {
    window.open('https://wa.me/6281234567890', '_blank');
  });
}

// ========== MENU TIGA TITIK (More) ==========
// ========== MENU TIGA TITIK (MORE MENU) ==========
const moreMenuBtn = document.getElementById('moreMenuBtn');
const moreModal = document.getElementById('moreMenuModal');
const closeMoreMenuBtn = document.getElementById('closeMoreMenuBtn');

if (moreMenuBtn && moreModal) {
  moreMenuBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moreModal.classList.add('show');
  });

  // Tutup modal
  const closeModalMore = () => moreModal.classList.remove('show');
  if (closeMoreMenuBtn) closeMoreMenuBtn.addEventListener('click', closeModalMore);
  // Tutup jika klik di luar card
  moreModal.addEventListener('click', (e) => {
    if (e.target === moreModal) closeModalMore();
  });
}

// Tombol theme toggle di dalam more menu (sinkron dengan yang utama)
const themeToggleMobile = document.getElementById('themeToggleBtnMobile');
if (themeToggleMobile && themeToggleBtn) {
  // Sinkronkan icon
  const updateMobileIcon = () => {
    const isLight = document.body.classList.contains('light-mode');
    themeToggleMobile.innerHTML = isLight ? '<i class="fas fa-sun"></i> Dark/Light Mode' : '<i class="fas fa-moon"></i> Dark/Light Mode';
  };
  updateMobileIcon();
  themeToggleMobile.addEventListener('click', () => {
    themeToggleBtn.click(); // Trigger tombol utama
    updateMobileIcon();
  });
  // Observasi perubahan theme
  const observer = new MutationObserver(updateMobileIcon);
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
// ========== MOBILE MENU TOGGLE ==========
const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
const navMenu = document.querySelector('.nav-menu');
if (mobileMenuIcon && navMenu) {
  mobileMenuIcon.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Ubah icon
    const icon = mobileMenuIcon.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  // Tutup menu saat klik link
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = mobileMenuIcon.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });

  // Tutup menu jika resize ke desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) {
      navMenu.classList.remove('active');
      const icon = mobileMenuIcon.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
}
// ========== DARK / LIGHT MODE TOGGLE ==========
const themeToggleBtn = document.getElementById('themeToggleBtn');
if (themeToggleBtn) {
  // Cek preferensi tersimpan
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.body.classList.remove('light-mode');
    themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
      themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      localStorage.setItem('theme', 'dark');
      themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
  });
}

// PERBAIKAN PENCARIAN DI INDEX (PASTI BERFUNGSI)
if (document.getElementById('searchButton')) {
  const searchInputIndex = document.getElementById('searchInput');
  const searchBtnIndex = document.getElementById('searchButton');
  const productCards = document.querySelectorAll('.product-card');

  function cariProduk() {
    const keyword = searchInputIndex.value.trim().toLowerCase();
    let ada = false;
    productCards.forEach(card => {
      const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
      const meta = card.querySelector('.product-meta')?.innerText.toLowerCase() || '';
      const cocok = title.includes(keyword) || meta.includes(keyword);
      card.style.display = cocok ? '' : 'none';
      if (cocok) ada = true;
    });
    let pesan = document.getElementById('pesanTidakAda');
    if (!ada && keyword !== '') {
      if (!pesan) {
        pesan = document.createElement('div');
        pesan.id = 'pesanTidakAda';
        pesan.style.textAlign = 'center';
        pesan.style.padding = '1rem';
        pesan.style.color = '#f5a623';
        pesan.innerHTML = '<i class="fas fa-search"></i> Produk tidak ditemukan.';
        document.querySelector('.products-grid').after(pesan);
      }
      pesan.style.display = 'block';
    } else if (pesan) pesan.style.display = 'none';
  }

  searchInputIndex.addEventListener('keyup', cariProduk);
  searchBtnIndex.addEventListener('click', cariProduk);
}