/* ============ Lucide Icons ============ */
lucide.createIcons();

/* ============ Scroll Progress Bar + Navbar + Drip ============ */
const progressBar = document.getElementById('progress-bar');
const sections = ['products','cards','about'];

window.addEventListener('scroll', () => {
const h = document.documentElement;
const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
progressBar.style.width = scrolled + '%';
document.getElementById('navbar').classList.toggle('scrolled', h.scrollTop > 40);
updateActiveNav();
});

function updateActiveNav(){
let current = '';
sections.forEach(id => {
const el = document.getElementById(id);
const rect = el.getBoundingClientRect();
if(rect.top <= 120 && rect.bottom >= 120) current = id;
});
document.querySelectorAll('.nav-link').forEach(link => {
link.classList.toggle('active', link.dataset.target === current);
});
}

/* ============ Mouse Glow ============ */
const glow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
glow.style.left = e.clientX + 'px';
glow.style.top = e.clientY + 'px';
});

/* ============ Parallax Hero ============ */
window.addEventListener('scroll', () => {
const scrollY = window.scrollY;
document.querySelectorAll('#hero-art img').forEach(img => {
const depth = parseFloat(img.dataset.depth);
img.style.transform = `translateY(${scrollY * depth * 0.4}px)`;
});
});

/* ============ Smooth Scroll Helper ============ */
function smoothScrollTo(id){
const el = document.getElementById(id);
if(el){ el.scrollIntoView({behavior:'smooth', block:'start'}); }
}

document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
link.addEventListener('click', (e) => {
e.preventDefault();
smoothScrollTo(link.dataset.target);
closeMobileMenu();
});
});

/* ============ View Cookies Button ============ */
document.getElementById('view-cookies-btn').addEventListener('click', () => {
smoothScrollTo('products');
setTimeout(() => {
document.querySelectorAll('.overview-item').forEach((item,i) => {
setTimeout(() => {
item.classList.add('highlight-pulse');
setTimeout(() => item.classList.remove('highlight-pulse'), 1400);
}, i * 150);
});
}, 600);
});

/* ============ Mobile Menu ============ */
const mobileMenu = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
function openMobileMenu(){ mobileMenu.classList.add('open'); mobileOverlay.classList.add('open'); }
function closeMobileMenu(){ mobileMenu.classList.remove('open'); mobileOverlay.classList.remove('open'); }
document.getElementById('hamburger-btn').addEventListener('click', openMobileMenu);
document.getElementById('menu-close').addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

/* ============ Intersection Observer Reveals (bidirectional) ============ */
const revealEls = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur, .reveal-pop, .reveal-rotate'
);
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach(el => io.observe(el));

/* ============ Drip Divider Observer ============ */
const dripObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => entry.target.classList.toggle('visible', entry.isIntersecting));
}, { threshold: 0.05 });
dripObs.observe(document.getElementById('drip'));

/* ============ Overview item click -> scroll to card + highlight ============ */
document.querySelectorAll('.overview-item').forEach(item => {
item.addEventListener('click', () => {
const target = document.getElementById(item.dataset.targetCard);
target.scrollIntoView({behavior:'smooth', block:'center'});
setTimeout(() => {
target.classList.add('highlight-pulse');
setTimeout(() => target.classList.remove('highlight-pulse'), 1400);
}, 500);
});
});

/* ============ Product Card: size selector dynamic price ============ */
document.querySelectorAll('.product-card').forEach(card => {
const select = card.querySelector('.size-select');
const priceEl = card.querySelector('.price');
select.addEventListener('change', () => {
const prices = JSON.parse(select.dataset.prices);
const newPrice = prices[select.value];
priceEl.textContent = '₱' + newPrice.toFixed(2);
priceEl.classList.remove('bump');
void priceEl.offsetWidth; // reflow to restart animation
priceEl.classList.add('bump');
});
});

/* ============ Toast (shared utility) ============ */
function showToast(message){
const wrap = document.getElementById('toast-wrap');
const toast = document.createElement('div');
toast.className = 'toast';
toast.innerHTML = `<div class="check-circle"><i data-lucide="check" style="width:16px;height:16px;color:#3A2117;"></i></div><span>${message}</span>`;
wrap.appendChild(toast);
lucide.createIcons();
requestAnimationFrame(() => toast.classList.add('show'));
setTimeout(() => {
toast.classList.remove('show');
setTimeout(() => toast.remove(), 450);
}, 3000);
}

/* ============ Generic Modal Helpers ============ */
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('[data-close-modal]').forEach(btn => {
btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
});
document.querySelectorAll('.modal-overlay').forEach(overlay => {
overlay.addEventListener('click', (e) => {
if(e.target === overlay) closeModal(overlay.id);
});
});

/* ============ Order Now Modal ============ */
document.getElementById('order-now-btn').addEventListener('click', () => openModal('order-modal'));
document.querySelectorAll('.order-option').forEach(opt => {
opt.addEventListener('click', () => {
const action = opt.dataset.action;
closeModal('order-modal');
if(action === 'scroll-products') setTimeout(() => smoothScrollTo('products'), 350);
else if(action === 'open-cart') setTimeout(() => openCart(), 350);
else if(action === 'messenger') setTimeout(() => window.open('https://m.me','_blank'), 350);
});
});