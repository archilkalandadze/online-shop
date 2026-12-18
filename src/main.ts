import { Product, Cart, Basket, search, type ProductData } from './shop.js';
const list = document.querySelector<HTMLUListElement>('#products')!;
const cartList = document.querySelector<HTMLUListElement>('#cart')!;
const input = document.querySelector<HTMLInputElement>('#search')!;
const status = document.querySelector('#status')!;
let products: ProductData[] = [];
let saved: ProductData[] = [];
try { saved = JSON.parse(localStorage.getItem('cart') || '[]'); } catch { saved = []; }
const basket = new Basket(saved);
function row(list: HTMLUListElement, label: string, action: string, click: () => void) {
  const li = document.createElement('li');
  li.textContent = label + ' ';
  const button = document.createElement('button');
  button.textContent = action;
  button.addEventListener('click', click);
  li.append(button);
  list.append(li);
}
function renderProducts() {
  list.replaceChildren();
  for (const p of search(products, input.value)) {
    row(list, new Product(p.id, p.title, p.price).label(), 'Add', () => {
      basket.add(p); renderCart();
    });
  }
}
function renderCart() {
  cartList.replaceChildren();
  basket.products.forEach((p, i) => {
    row(cartList, new Cart(p.id, p.title, p.price).label(), 'Remove', () => {
      basket.remove(i); renderCart();
    });
  });
  document.querySelector('#total')!.textContent = basket.total.toFixed(2);
  localStorage.setItem('cart', JSON.stringify(basket.products));
}
async function loadProducts() {
  try {
    const response = await fetch('https://dummyjson.com/products?limit=12');
    if (!response.ok) throw new Error('API error');
    const data = await response.json();
    products = data.products.map(({id, title, price}: ProductData) => ({id, title, price}));
    status.textContent = '';
  } catch {
    products = [{id:1,title:'Laptop',price:900},{id:2,title:'Phone',price:500},{id:3,title:'Keyboard',price:30}];
    status.textContent = 'API unavailable. Showing sample products.';
  }
  renderProducts();
}
input.value = sessionStorage.getItem('search') || '';
input.addEventListener('input', () => {
  sessionStorage.setItem('search', input.value); renderProducts();
});
const compact = document.querySelector<HTMLInputElement>('#compact')!;
compact.checked = document.cookie.split('; ').includes('compact=yes');
function applyView() { document.body.classList.toggle('compact', compact.checked); }
compact.addEventListener('change', () => {
  document.cookie = `compact=${compact.checked ? 'yes' : 'no'}; max-age=86400; path=/; SameSite=Lax`;
  applyView();
});
document.querySelector('#clear')!.addEventListener('click', () => { basket.clear(); renderCart(); });
applyView(); renderCart(); loadProducts();
