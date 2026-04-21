/* TechNova Computer Store - Main JS */
import './style.scss';

// 1. i18n DATA
const translations = {
  uz: {
    logo: "TechNova",
    nav_home: "Asosiy",
    nav_catalog: "Katalog",
    nav_deals: "Aksiyalar",
    nav_pricing: "To'lov",
    hero_title: "Kelajak Texnologiyalari Siz Uchun",
    hero_subtitle: "Eng so'nggi noutbuklar, kuchli ShK va komponentlar eng hamyonbop narxlarda.",
    hero_cta: "Mahsulotlarni ko'rish",
    catalog_title: "Mahsulotlar Katalogi",
    cat_all: "Barchasi",
    cat_laptops: "Noutbuklar",
    cat_pcs: "Kompyuterlar",
    cat_acc: "Aksessuarlar",
    cat_comp: "Komponentlar",
    deals_title: "Haftalik Super Chegirmalar",
    deals_subtitle: "Shoshiling, taklif cheklangan vaqt oralig'ida amal qiladi!",
    time_days: "Kun",
    time_hours: "Soat",
    time_min: "Daqiqa",
    time_sec: "Soniya",
    pricing_title: "To'lov va Muddatli To'lov",
    price_option: "Variant",
    price_period: "Muddat",
    price_markup: "Ustama",
    price_benefit: "Afzalligi",
    opt_cash: "Naqd to'lov",
    benefit_cash: "Minimal narx",
    opt_6m: "6 oylik bo'lib to'lash",
    benefit_6m: "Hamyonbop foiz",
    opt_12m: "12 oylik bo'lib to'lash",
    benefit_12m: "Kichik oylik to'lov",
    month_short: "oy",
    footer_desc: "Biz sizga eng sifatli texnikalarni eng maqbul sharoitlarda yetkazib beramiz.",
    footer_links_title: "Tezkor Linklar",
    footer_contact_title: "Kontaktlar",
    all_rights: "Barcha huquqlar himoyalangan.",
    add_to_cart: "Savatga qo'shish",
    sale: "Sotuvda"
  },
  ru: {
    logo: "TechNova",
    nav_home: "Главная",
    nav_catalog: "Каталог",
    nav_deals: "Акции",
    nav_pricing: "Оплата",
    hero_title: "Технологии Будущего Для Вас",
    hero_subtitle: "Новейшие ноутбуки, мощные ПК и компоненты по самым выгодным ценам.",
    hero_cta: "Смотреть товары",
    catalog_title: "Каталог Товаров",
    cat_all: "Все",
    cat_laptops: "Ноутбуки",
    cat_pcs: "Компьютеры",
    cat_acc: "Аксессуары",
    cat_comp: "Компоненты",
    deals_title: "Супер Скидки Недели",
    deals_subtitle: "Спешите, предложение действует ограниченное время!",
    time_days: "Дней",
    time_hours: "Часов",
    time_min: "Минут",
    time_sec: "Секунд",
    pricing_title: "Оплата и Рассрочка",
    price_option: "Вариант",
    price_period: "Срок",
    price_markup: "Наценка",
    price_benefit: "Преимущество",
    opt_cash: "Наличный расчет",
    benefit_cash: "Минимальная цена",
    opt_6m: "Рассрочка на 6 месяцев",
    benefit_6m: "Выгодный процент",
    opt_12m: "Рассрочка на 12 месяцев",
    benefit_12m: "Малый ежемесячный платеж",
    month_short: "мес",
    footer_desc: "Мы поставляем вам самую качественную технику на оптимальных условиях.",
    footer_links_title: "Быстрые Ссылки",
    footer_contact_title: "Контакты",
    all_rights: "Все права защищены.",
    add_to_cart: "В корзину",
    sale: "Распродажа"
  },
  en: {
    logo: "TechNova",
    nav_home: "Home",
    nav_catalog: "Catalog",
    nav_deals: "Deals",
    nav_pricing: "Pricing",
    hero_title: "Future Technologies For You",
    hero_subtitle: "Latest laptops, powerful PCs and components at the most affordable prices.",
    hero_cta: "View Products",
    catalog_title: "Products Catalog",
    cat_all: "All",
    cat_laptops: "Laptops",
    cat_pcs: "PCs",
    cat_acc: "Accessories",
    cat_comp: "Components",
    deals_title: "Weekly Super Deals",
    deals_subtitle: "Hurry up, the offer is valid for a limited time!",
    time_days: "Days",
    time_hours: "Hours",
    time_min: "Min",
    time_sec: "Sec",
    pricing_title: "Payment and Installment",
    price_option: "Option",
    price_period: "Period",
    price_markup: "Markup",
    price_benefit: "Benefit",
    opt_cash: "Cash payment",
    benefit_cash: "Minimal price",
    opt_6m: "6-month installment",
    benefit_6m: "Affordable interest",
    opt_12m: "12-month installment",
    benefit_12m: "Small monthly payment",
    month_short: "mo",
    footer_desc: "We deliver the highest quality equipment to you under optimal conditions.",
    footer_links_title: "Quick Links",
    footer_contact_title: "Contacts",
    all_rights: "All rights reserved.",
    add_to_cart: "Add to cart",
    sale: "Sale"
  }
};

// 2. PRODUCT DATA
const products = [
  { id: 1, category: 'laptops', name: 'MacBook Air M2', spec: '8GB / 256GB SSD', price: 13500000, icon: 'laptop', isSale: true },
  { id: 2, category: 'laptops', name: 'ASUS ROG Zephyrus', spec: 'RTX 3060, 16GB RAM', price: 18200000, icon: 'laptop', isSale: false },
  { id: 3, category: 'pcs', name: 'Gaming Beast Desktop', spec: 'i7-12700K, RTX 3080', price: 25000000, icon: 'cpu', isSale: true },
  { id: 4, category: 'components', name: 'NVIDIA RTX 4090', spec: '24GB GDDR6X', price: 22000000, icon: 'cpu', isSale: false },
  { id: 5, category: 'accessories', name: 'Logitech G Pro Mouse', spec: 'Wireless High Speed', price: 1200000, icon: 'mouse', isSale: false },
  { id: 6, category: 'accessories', name: 'Samsung Odyssey G7', spec: '27" 240Hz QLED', price: 7500000, icon: 'monitor', isSale: true },
  { id: 7, category: 'laptops', name: 'Lenovo Legion 5', spec: 'Ryzen 7, RTX 3070', price: 15400000, icon: 'laptop', isSale: false },
  { id: 8, category: 'components', name: 'Intel Core i9-13900K', spec: '24 Cores, 5.8GHz', price: 8900000, icon: 'cpu', isSale: true },
  { id: 9, category: 'pcs', name: 'Office Station PC', spec: 'i5-12400, 16GB RAM', price: 6500000, icon: 'cpu', isSale: false },
  { id: 10, category: 'accessories', name: 'Razer BlackWidow V3', spec: 'Mechanical Keyboard', price: 1800000, icon: 'tag', isSale: false },
  { id: 11, category: 'components', name: 'ASUS Z790 Motherboard', spec: 'DDR5, WiFi 6E', price: 4200000, icon: 'cpu', isSale: false },
  { id: 12, category: 'laptops', name: 'HP Victus 16', spec: 'i5-12500H, GTX 1650', price: 9200000, icon: 'laptop', isSale: true }
];

// 3. INITIALIZATION
let currentLang = localStorage.getItem('lang') || 'uz';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentTheme = localStorage.getItem('theme') || 'dark';

document.addEventListener('DOMContentLoaded', () => {
  initApp();
  initTheme();
  initNav();
  initFilters();
  initCountdown();
  updateCartBadge();
  lucide.createIcons();
});

function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  
  // Apply saved theme or default
  if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    document.body.classList.remove('dark');
    themeToggle.innerHTML = '<i data-lucide="moon"></i>';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Update icon
    themeToggle.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
    lucide.createIcons();
  });
}

function initApp() {
  updateLanguage(currentLang);
  renderProducts('all');
  renderDeals();
  
  // Lang buttons listener
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      updateLanguage(lang);
    });
  });
}

// 4. LANGUAGE LOGIC
function updateLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Update active btn
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Update text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Re-render UI chunks that have language-specific labels
  renderProducts(document.querySelector('.filter-btn.active')?.getAttribute('data-category') || 'all');
  renderDeals();
}

// 5. NAVIGATION
function initNav() {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const header = document.getElementById('header');

  if(navToggle) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
  }

  if(navClose) {
    navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));
  }

  // Close on link click
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
  });

  // Sticky header
  window.addEventListener('scroll', () => {
    if(window.scrollY >= 50) header.classList.add('scroll-header');
    else header.classList.remove('scroll-header');
    
    // Update active link on scroll
    updateActiveLink();
  });
}

function updateActiveLink() {
  const scrollY = window.pageYOffset;
  const sections = document.querySelectorAll('section[id]');

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute('id');

    if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector('.nav__list a[href*=' + sectionId + ']')?.classList.add('active');
    } else {
      document.querySelector('.nav__list a[href*=' + sectionId + ']')?.classList.remove('active');
    }
  });
}

// 6. PRODUCT RENDERING & FILTERING
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filter-btn.active').classList.remove('active');
      btn.classList.add('active');
      renderProducts(btn.getAttribute('data-category'));
    });
  });
}

function formatPrice(price) {
  return price.toLocaleString() + ' UZS';
}

function renderProducts(category) {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';

  const filtered = category === 'all' 
    ? products 
    : products.filter(p => p.category === category);

  filtered.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card card';
    
    card.innerHTML = `
      ${p.isSale ? `<span class="product-card__badge"><i data-lucide="tag"></i> ${translations[currentLang].sale}</span>` : ''}
      <div class="product-card__icon">
        <i data-lucide="${p.icon}"></i>
      </div>
      <div class="product-card__content">
        <h3 class="product-card__title">${p.name}</h3>
        <p class="product-card__specs">${p.spec}</p>
      </div>
      <div class="product-card__footer">
        <span class="product-card__price">${formatPrice(p.price)}</span>
        <button class="product-card__add" onclick="addToCart(${p.id})">
          <i data-lucide="shopping-cart"></i>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });

  lucide.createIcons();
}

function renderDeals() {
  const dealsGrid = document.getElementById('deals-grid');
  if(!dealsGrid) return;
  
  dealsGrid.innerHTML = '';
  const saleProducts = products.filter(p => p.isSale).slice(0, 3);

  saleProducts.forEach(p => {
    const oldPrice = Math.round(p.price * 1.15);
    const discountPercent = 15;

    const card = document.createElement('article');
    card.className = 'deal-card card';
    card.innerHTML = `
      <span class="deal-card__discount">-${discountPercent}%</span>
      <div class="product-card__icon">
        <i data-lucide="${p.icon}"></i>
      </div>
      <h3 class="product-card__title">${p.name}</h3>
      <div class="deal-card__pricing">
        <span class="deal-card__old-price">${formatPrice(oldPrice)}</span>
        <span class="product-card__price">${formatPrice(p.price)}</span>
      </div>
      <button class="btn btn--outline" style="width: 100%; margin-top: 1rem;" onclick="addToCart(${p.id})">
        ${translations[currentLang].add_to_cart}
      </button>
    `;
    dealsGrid.appendChild(card);
  });
  lucide.createIcons();
}

// 7. CART LOGIC
window.addToCart = function(id) {
  const p = products.find(prod => prod.id === id);
  cart.push(p);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  
  // Visual feedback
  const btn = event.currentTarget;
  const originalIcon = btn.innerHTML;
  btn.innerHTML = '<i data-lucide="check"></i>';
  lucide.createIcons();
  setTimeout(() => {
    btn.innerHTML = originalIcon;
    lucide.createIcons();
  }, 2000);
};

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if(badge) badge.textContent = cart.length;
}

// 8. COUNTDOWN TIMER
function initCountdown() {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 5);

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

    if (distance < 0) {
      clearInterval(timerInterval);
      document.getElementById('countdown').innerHTML = "<div style='text-align: center; font-size: 1.5rem; color: #ef4444; font-weight: 700;'>AKSIYA TUGADI!</div>";
    }
  }

  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}
