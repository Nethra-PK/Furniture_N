const bagCount = document.getElementById('bagCount');
const toast = document.getElementById('toast');
let bagItems = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// Add products to the demo shopping bag.
document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    bagItems += 1;
    bagCount.textContent = bagItems;
    showToast(`${button.dataset.name} added to your bag`);
  });
});

// Save/unsave products.
document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.classList.toggle('saved');
    button.textContent = saved ? '♥' : '♡';
    showToast(saved ? 'Added to your favourites' : 'Removed from your favourites');
  });
});

// Product category filters.
document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Mobile navigation.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Demo newsletter form: validates email in the browser; no data is sent or stored.
document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('emailInput');
  document.getElementById('formMessage').textContent = `Thanks! ${email.value} has been added to this demo list.`;
  email.value = '';
});

// Search icon gives a small demo interaction.
document.getElementById('searchToggle').addEventListener('click', () => {
  const term = window.prompt('What are you looking for? (Try chair, table or sofa)');
  if (term && term.trim()) {
    const matches = [...document.querySelectorAll('.product-card')].filter(card =>
      card.textContent.toLowerCase().includes(term.trim().toLowerCase())
    );
    document.querySelectorAll('.product-card').forEach(card => { card.hidden = !matches.includes(card); });
    document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
    showToast(matches.length ? `${matches.length} matching item(s) found` : 'No matching products in this demo');
  }
});
