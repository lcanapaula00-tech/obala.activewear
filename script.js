// Cart with size support and thumbnail switching
const cart = [];
const cartCountEl = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartPanel = document.getElementById('cart-panel');
const cartToggle = document.getElementById('cart-toggle');

function formatPrice(n){ return Number(n).toFixed(2); }

function updateCartUI() {
  const totalQty = cart.reduce((s,i)=>s+i.qty,0);
  cartCountEl.textContent = totalQty;
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach((item, idx)=>{
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>Talla: ${item.size} — $${formatPrice(item.price)} x ${item.qty}</small>
      </div>
      <div>
        <button class="remove-btn" data-idx="${idx}">Eliminar</button>
      </div>
    `;
    cartItemsEl.appendChild(li);
  });
  cartTotalEl.textContent = formatPrice(total);

  // Attach remove handlers
  document.querySelectorAll('.remove-btn').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const idx = Number(btn.getAttribute('data-idx'));
      if(!Number.isNaN(idx) && idx > -1 && idx < cart.length){
        cart.splice(idx,1);
        updateCartUI();
      }
    });
  });
}

// Thumbnail click handling: replace main image and active class
document.querySelectorAll('.product').forEach(prod => {
  const thumbs = prod.querySelectorAll('.thumb');
  const mainImg = prod.querySelector('.main-img');
  thumbs.forEach(t => {
    t.addEventListener('click', (e) => {
      const src = t.getAttribute('data-src');
      if(src && mainImg) mainImg.src = src;
      // active class
      thumbs.forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
    });
  });
  // mark first thumb active
  if(thumbs[0]) thumbs[0].classList.add('active');
});

// Add to cart: read selected size
document.querySelectorAll('.add-to-cart').forEach((btn, index) => {
  btn.addEventListener('click', e=>{
    const card = e.target.closest('.product');
    const id = card.getAttribute('data-id');
    const name = card.getAttribute('data-name');
    const price = parseFloat(card.getAttribute('data-price')) || 0;
    // find select inside card
    const sizeSelect = card.querySelector('.size-select');
    const size = sizeSelect ? sizeSelect.value : 'S';
    // Try to merge items with same id+size
    const existing = cart.find(i=>String(i.id)===String(id) && i.size === size);
    if(existing) existing.qty += 1;
    else cart.push({ id, name, price, size, qty: 1 });
    updateCartUI();
    cartPanel.classList.remove('hidden');
  });
});

cartToggle.addEventListener('click', ()=> {
  cartPanel.classList.toggle('hidden');
});

document.getElementById('close-cart').addEventListener('click', ()=> {
  cartPanel.classList.add('hidden');
});

document.getElementById('checkout-btn').addEventListener('click', ()=> {
  if(cart.length === 0) {
    alert('Tu carrito está vacío.');
    return;
  }
  // Simulación de checkout
  alert('Gracias por tu compra — total: $' + cartTotalEl.textContent);
  cart.length = 0;
  updateCartUI();
  cartPanel.classList.add('hidden');
});

// Inicializa UI
updateCartUI();
