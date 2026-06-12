/* ============ Checkout Flow ============ */
document.getElementById('checkout-btn').addEventListener('click', () => {
if(cart.length === 0){ showToast("Your cart is empty — add some treats first!"); return; }
closeCart();
setTimeout(() => openModal('checkout-modal'), 300);
});

document.getElementById('place-order-btn').addEventListener('click', () => {
const name = document.getElementById('checkout-name').value.trim();
const phone = document.getElementById('checkout-phone').value.trim();
if(!name || !phone){ showToast("Please fill in your name and phone number."); return; }

document.getElementById('checkout-form-wrap').style.display = 'none';
document.getElementById('checkout-thankyou').style.display = 'block';
lucide.createIcons();

setTimeout(() => {
closeModal('checkout-modal');
setTimeout(() => {
document.getElementById('checkout-form-wrap').style.display = 'block';
document.getElementById('checkout-thankyou').style.display = 'none';
document.getElementById('checkout-name').value = '';
document.getElementById('checkout-phone').value = '';
document.getElementById('checkout-address').value = '';
cart = [];
renderCart();
}, 400);
}, 2600);
});