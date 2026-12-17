const products = [
  { name: 'Moringa Leaf Powder', latin: 'Moringa oleifera', category: 'Powders', price: 349, size: '100 g', tag: 'Forest favourite', image: 'photo-1501004318641-b39e6451bec6', position: 'center' },
  { name: 'Wild Turmeric', latin: 'Curcuma aromatica', category: 'Spices', price: 279, size: '100 g', tag: 'Small batch', image: 'photo-1615485290382-441e4d049cb5', position: 'center' },
  { name: 'Raw Forest Honey', latin: 'Apis dorsata', category: 'Pantry', price: 499, size: '250 g', tag: 'Wild gathered', image: 'raw-forest-honey.svg', position: 'center' },
  { name: 'Amla Fruit Powder', latin: 'Phyllanthus emblica', category: 'Powders', price: 329, size: '100 g', tag: 'Vitamin-rich', image: 'amla-fruit-powder.svg', position: 'center' },
  { name: 'Wild Black Pepper', latin: 'Piper nigrum', category: 'Spices', price: 389, size: '100 g', tag: 'Bold & aromatic', image: 'photo-1596040033229-a9821ebd058d', position: 'center' },
  { name: 'Tulsi Leaf', latin: 'Ocimum tenuiflorum', category: 'Herbs', price: 249, size: '50 g', tag: 'Daily ritual', image: 'photo-1618164436241-4473940d1f5c', position: 'center' },
  { name: 'Mahua Flower', latin: 'Madhuca longifolia', category: 'Pantry', price: 299, size: '150 g', tag: 'Forest gathered', image: 'photo-1490750967868-88aa4486c946', position: 'center' },
  { name: 'Neem Leaf Powder', latin: 'Azadirachta indica', category: 'Powders', price: 269, size: '100 g', tag: 'Pure & simple', image: 'photo-1518531933037-91b2f5f229cc', position: 'center' },
  { name: 'Green Cardamom', latin: 'Elettaria cardamomum', category: 'Spices', price: 449, size: '50 g', tag: 'Fragrant pods', image: 'photo-1596040033229-a9821ebd058d', position: '60% center' },
  { name: 'Wild Tamarind', latin: 'Tamarindus indica', category: 'Pantry', price: 229, size: '200 g', tag: 'Tangy & bright', image: 'photo-1547592180-85f173990554', position: 'center' },
  { name: 'Moringa Herbal Tea', latin: 'Moringa oleifera', category: 'Herbs', price: 319, size: '40 g', tag: 'Slow steep', image: 'photo-1544787219-7f47ccb76574', position: 'center' },
  { name: 'Forest Spice Blend', latin: 'A warming whole-spice mix', category: 'Spices', price: 359, size: '100 g', tag: 'Kitchen staple', image: 'forest-spice-blend.svg', position: 'center' }
];

const grid = document.querySelector('#product-grid');
const search = document.querySelector('#product-search');
const emptyState = document.querySelector('#empty-state');
const bagCount = document.querySelector('#bag-count');
const bagButton = document.querySelector('#bag-button');
const toast = document.querySelector('#toast');
let activeCategory = 'All';
let cartCount = 0;
let toastTimer;

function imageUrl(image) {
  return image.endsWith('.svg') ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=680&q=80`;
}

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.latin} ${product.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy" style="object-position:${product.position}" onerror="this.onerror=null;this.style.display='none';this.parentElement.style.background='linear-gradient(145deg,#d9dfcf,#a3ad8b)'">
        <span class="product-badge">${product.tag}</span>
        <button class="quick-add" type="button" data-add="${product.name}" aria-label="Add ${product.name} to bag">Add to bag — ₹${product.price}</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category} · ${product.size}</span>
        <div class="product-title-row"><h3 class="product-title">${product.name}</h3><span class="product-price">₹${product.price}</span></div>
        <p class="product-detail"><em>${product.latin}</em></p>
      </div>
    </article>
  `).join('');
  emptyState.hidden = visible.length > 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelector('.category-filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter-chip').forEach((chip) => chip.classList.toggle('active', chip === button));
  renderProducts();
});

search.addEventListener('input', renderProducts);
grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  cartCount += 1;
  bagCount.textContent = cartCount;
  bagButton.setAttribute('aria-label', `Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`);
  showToast(`${button.dataset.add} added to your bag`);
});
bagButton.addEventListener('click', () => showToast(cartCount ? `${cartCount} ${cartCount === 1 ? 'item' : 'items'} in your bag` : 'Your bag is waiting for a forest find'));

renderProducts();
