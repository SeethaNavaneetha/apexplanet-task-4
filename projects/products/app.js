// Filtering & sorting logic
const grid = document.getElementById('grid');
const count = document.getElementById('count');
const search = document.getElementById('search');
const price = document.getElementById('price');
const priceVal = document.getElementById('priceVal');
const sort = document.getElementById('sort');
const clear = document.getElementById('clear');
const catBoxes = [...document.querySelectorAll('.cat')];

price.addEventListener('input', () => { priceVal.textContent = price.value; update(); });
search.addEventListener('input', update);
sort.addEventListener('change', update);
clear.addEventListener('click', () => {
  search.value = '';
  price.value = price.max;
  priceVal.textContent = price.value;
  sort.value = '';
  catBoxes.forEach(c => c.checked = false);
  update();
});
catBoxes.forEach(c => c.addEventListener('change', update));

function update() {
  let items = PRODUCTS.slice();

  // search
  const q = search.value.trim().toLowerCase();
  if (q) items = items.filter(p => p.name.toLowerCase().includes(q));

  // categories
  const selectedCats = catBoxes.filter(c => c.checked).map(c => c.value);
  if (selectedCats.length) items = items.filter(p => selectedCats.includes(p.category));

  // price
  const maxPrice = parseInt(price.value, 10);
  items = items.filter(p => p.price <= maxPrice);

  // sort
  if (sort.value === 'price-asc') items.sort((a,b) => a.price - b.price);
  if (sort.value === 'price-desc') items.sort((a,b) => b.price - a.price);
  if (sort.value === 'rating-desc') items.sort((a,b) => b.rating - a.rating);

  render(items);
}

function render(items) {
  grid.innerHTML = '';
  count.textContent = `${items.length} item(s)`;
  for (const p of items) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="title">${p.name}</div>
      <div class="muted">${p.category}</div>
      <div>₹${p.price}</div>
      <div>⭐ ${p.rating.toFixed(1)}</div>
    `;
    grid.appendChild(card);
  }
}

update();
