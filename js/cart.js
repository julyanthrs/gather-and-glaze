/* ============ CART STATE ============ */
let cart = [];

function formatPrice(n){ return '₱' + n.toFixed(2); }

function renderCart(){
const itemsWrap = document.getElementById('cart-items');
const emptyEl = document.getElementById('empty-cart');
const totalEl = document.getElementById('cart-total');
const checkoutTotalEl = document.getElementById('checkout-total');
const countEl = document.getElementById('cart-count');

itemsWrap.innerHTML = '';
if(cart.length === 0){
itemsWrap.appendChild(emptyEl);
} else {
cart.forEach((item, idx) => {
const div = document.createElement('div');
div.className = 'cart-item';
div.innerHTML = `
<img src="${item.img}" alt="${item.name}">
<div class="cart-item-info">
<h4>${item.name}</h4>
<div class="meta">${item.size}</div>
<div class="qty-controls">
<button data-action="dec" data-idx="${idx}" aria-label="Decrease quantity"><i data-lucide="minus" style="width:14px;height:14px;"></i></button>
<span>${item.qty}</span>
<button data-action="inc" data-idx="${idx}" aria-label="Increase quantity"><i data-lucide="plus" style="width:14px;height:14px;"></i></button>
</div>
</div>
<div class="cart-item-right">
<button class="remove-btn" data-action="remove" data-idx="${idx}" aria-label="Remove item"><i data-lucide="trash-2" style="width:18px;height:18px;"></i></button>
<strong>${formatPrice(item.price * item.qty)}</strong>
</div>
`;
itemsWrap.appendChild(div);
});
}

const total = cart.reduce((sum,i) => sum + i.price * i.qty, 0);
totalEl.textContent = formatPrice(total);
checkoutTotalEl.textContent = formatPrice(total);

const count = cart.reduce((sum,i) => sum + i.qty, 0);
countEl.textContent = count;
countEl.classList.toggle('show', count > 0);

lucide.createIcons();
}

document.getElementById('cart-items').addEventListener('click', (e) => {
const btn = e.target.closest('button[data-action]');
if(!btn) return;
const idx = parseInt(btn.dataset.idx);
const action = btn.dataset.action;
if(action === 'inc'){ cart[idx].qty++; renderCart(); }
else if(action === 'dec'){
cart[idx].qty--;
if(cart[idx].qty <= 0){ removeCartItem(idx); } else { renderCart(); }
}
else if(action === 'remove'){ removeCartItem(idx); }
});

function removeCartItem(idx){
const itemsWrap = document.getElementById('cart-items');
const el = itemsWrap.children[idx];
if(el){
el.classList.add('removing');
setTimeout(() => {
cart.splice(idx,1);
renderCart();
}, 320);
} else {
cart.splice(idx,1);
renderCart();
}
}

/* ============ Add to Cart with flying animation ============ */
document.querySelectorAll('.add-cart-btn').forEach(btn => {
btn.addEventListener('click', () => {
const card = btn.closest('.product-card');
const name = card.dataset.name;
const img = card.dataset.img;
const select = card.querySelector('.size-select');
const prices = JSON.parse(select.dataset.prices);
const sizeLabel = select.options[select.selectedIndex].text;
const price = prices[select.value];

// flying animation
const rect = btn.getBoundingClientRect();
const cartBtn = document.getElementById('cart-toggle');
const cartRect = cartBtn.getBoundingClientRect();

const flyer = document.createElement('img');
flyer.src = img;
flyer.className = 'flying-item';
flyer.style.left = rect.left + rect.width/2 - 25 + 'px';
flyer.style.top = rect.top + rect.height/2 - 25 + 'px';
document.body.appendChild(flyer);

requestAnimationFrame(() => {
flyer.style.left = cartRect.left + cartRect.width/2 - 25 + 'px';
flyer.style.top = cartRect.top + cartRect.height/2 - 25 + 'px';
flyer.style.transform = 'scale(0.2)';
flyer.style.opacity = '0.3';
});
setTimeout(() => flyer.remove(), 850);

// button pulse
btn.classList.remove('flying'); void btn.offsetWidth; btn.classList.add('flying');

// cart bounce
cartBtn.style.animation = 'none'; void cartBtn.offsetWidth;
cartBtn.style.animation = 'btnPulse .5s ease';

// update cart state
setTimeout(() => {
const existing = cart.find(i => i.name === name && i.size === sizeLabel);
if(existing){ existing.qty++; }
else { cart.push({name, size: sizeLabel, price, qty: 1, img}); }
renderCart();
showToast(`${name} added to cart!`);
}, 400);
});
});

/* ============ Cart Drawer ============ */
const cartDrawer = document.getElementById('cart-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
function openCart(){ cartDrawer.classList.add('open'); drawerOverlay.classList.add('open'); }
function closeCart(){ cartDrawer.classList.remove('open'); drawerOverlay.classList.remove('open'); }
document.getElementById('cart-toggle').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
drawerOverlay.addEventListener('click', closeCart);

/* Initial render */
renderCart();