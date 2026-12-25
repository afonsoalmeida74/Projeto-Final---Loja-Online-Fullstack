const productGrid = document.querySelector('#product-grid');
const statusMessage = document.querySelector('#status');
const cartDialog = document.querySelector('#cart-dialog');
const cart = new Map();
let products = [];

const money = (value) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value);

async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('Não foi possível carregar os artigos.');
    products = await response.json();
    statusMessage.textContent = `${products.length} artigos`;
    renderProducts();
  } catch (error) {
    statusMessage.textContent = error.message;
  }
}

function renderProducts() {
  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom"><strong>${money(product.price)}</strong><button class="add-button" type="button" data-add="${product.id}">Adicionar +</button></div>
      </div>
    </article>`).join('');
}

function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  document.querySelector('#cart-count').textContent = count;
  const cartItems = document.querySelector('#cart-items');
  cartItems.innerHTML = entries.length ? entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `<div class="cart-row"><span>${product.name}<small>${quantity} × ${money(product.price)}</small></span><button type="button" data-remove="${id}" aria-label="Remover ${product.name}">Remover</button></div>`;
  }).join('') : '<p class="empty-cart">O cesto está vazio.</p>';
  const total = entries.reduce((sum, [id, quantity]) => sum + products.find((item) => item.id === id).price * quantity, 0);
  document.querySelector('#cart-total').textContent = money(total);
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = Number(button.dataset.add);
  cart.set(id, (cart.get(id) ?? 0) + 1);
  renderCart();
  button.textContent = 'Adicionado ✓';
  setTimeout(() => { button.textContent = 'Adicionar +'; }, 900);
});

document.querySelector('#cart-items').addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  cart.delete(Number(button.dataset.remove));
  renderCart();
});

document.querySelector('#cart-button').addEventListener('click', () => cartDialog.showModal());
document.querySelector('#close-cart').addEventListener('click', () => cartDialog.close());
cartDialog.addEventListener('click', (event) => { if (event.target === cartDialog) cartDialog.close(); });

document.querySelector('#checkout-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = document.querySelector('#checkout-status');
  const items = [...cart.entries()].map(([productId, quantity]) => ({ productId, quantity }));
  if (!items.length) { message.textContent = 'Adicione ao menos um produto.'; return; }
  const form = new FormData(event.currentTarget);
  try {
    const response = await fetch('/api/orders', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer: { name: form.get('name'), email: form.get('email') }, items })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? 'Não foi possível enviar a encomenda.');
    message.textContent = `Encomenda de demonstração recebida. Total: ${money(result.order.total)}.`;
    cart.clear(); renderCart(); event.currentTarget.reset();
  } catch (error) {
    message.textContent = error.message;
  }
});

loadProducts();
