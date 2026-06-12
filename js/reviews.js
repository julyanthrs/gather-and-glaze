/* ============ Star Rating Setup ============ */
function setupStars(container, onSelect){
const buttons = container.querySelectorAll('button');
let selected = 0;
buttons.forEach(b => {
b.addEventListener('click', () => {
selected = parseInt(b.dataset.star);
buttons.forEach(btn => {
const filled = parseInt(btn.dataset.star) <= selected;
btn.querySelector('svg, i').setAttribute('fill', filled ? '#D9A441' : 'none');
});
if(onSelect) onSelect(selected);
});
});
return () => selected;
}

const getPreviewRating = setupStars(document.getElementById('preview-stars'));
const getModalRating = setupStars(document.getElementById('modal-stars'));

/* ============ Leave a Review ============ */
document.getElementById('leave-review-btn').addEventListener('click', () => openModal('review-modal'));

document.getElementById('submit-review-btn').addEventListener('click', () => {
const name = document.getElementById('review-name').value.trim() || 'Anonymous';
const comment = document.getElementById('review-comment').value.trim();
const rating = getModalRating() || 5;

if(!comment){ showToast("Please write a quick comment first!"); return; }

document.getElementById('review-form-wrap').style.display = 'none';
document.getElementById('review-thankyou').style.display = 'block';
lucide.createIcons();

// Add review to list dynamically
const list = document.getElementById('reviews-list');
const card = document.createElement('div');
card.className = 'review-card';
card.innerHTML = `<div class="stars-row">${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</div><h4>${name}</h4><p>${comment}</p>`;
list.prepend(card);

setTimeout(() => {
closeModal('review-modal');
setTimeout(() => {
document.getElementById('review-form-wrap').style.display = 'block';
document.getElementById('review-thankyou').style.display = 'none';
document.getElementById('review-name').value = '';
document.getElementById('review-comment').value = '';
}, 400);
}, 2200);
});