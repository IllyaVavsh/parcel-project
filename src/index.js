import { products as initialProducts } from '../data.js';
import productTemplate from './product-card.hbs';

let currentProducts = [...initialProducts];

const container = document.getElementById('products-container');
const form = document.getElementById('product-form');
function renderProducts() {
  container.innerHTML = productTemplate(currentProducts);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('form-name').value;
  const price = Number(document.getElementById('form-price').value);
  const description = document.getElementById('form-description').value;

  const newProduct = {
    id: Date.now(),
    name,
    price,
    description
  };

  currentProducts.push(newProduct);

  renderProducts();
  form.reset();
});

container.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const productIdToDelete = Number(event.target.dataset.id);

    currentProducts = currentProducts.filter(product => product.id !== productIdToDelete);

    renderProducts();
  }
});

renderProducts();
