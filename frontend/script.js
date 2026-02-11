const API_URL = 'http://localhost:3000/api/products';

const form = document.getElementById('productForm');
const list = document.getElementById('productList');

const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const quantityInput = document.getElementById('quantity');

let editingId = null;

// carregar produtos
async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  list.innerHTML = '';

  products.forEach(p => {
    const li = document.createElement('li');

    li.innerHTML = `
      ${p.name} - R$ ${p.price} (Qtd: ${p.quantity})
      <div>
        <button onclick="startEdit(${p.id}, '${p.name}', ${p.price}, ${p.quantity})">✏️</button>
        <button onclick="deleteProduct(${p.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// submit
form.addEventListener('submit', async e => {
  e.preventDefault();

  const product = {
    name: nameInput.value,
    price: Number(priceInput.value),
    quantity: Number(quantityInput.value)
  };

  if (editingId) {
    await fetch(`${API_URL}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });

    editingId = null;
  } else {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
  }

  form.reset();
  loadProducts();
});

// editar
window.startEdit = (id, name, price, quantity) => {
  editingId = id;

  nameInput.value = name;
  priceInput.value = price;
  quantityInput.value = quantity;
};

// deletar
window.deleteProduct = async id => {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadProducts();
};

loadProducts();
