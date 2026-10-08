const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});

const inr = n => '₹' + n.toLocaleString('en-IN');
const grid = document.getElementById('products');
const filters = document.getElementById('filters');
const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function render(cat) {
  grid.replaceChildren();
  PRODUCTS.filter(p => cat === 'All' || p.category === cat).forEach(p => {
    const card = el('article', 'product');
    const img = el('img'); img.src = p.image; img.alt = 'Queens-Myth ' + p.name; img.loading = 'lazy';
    const body = el('div', 'p-body');
    body.append(el('span', 'p-cat', p.category), el('h3', '', p.name));
    const price = el('p', 'price', inr(p.price));
    if (p.mrp) {
      price.append(el('s', '', inr(p.mrp)), el('small', '', Math.round((1 - p.price / p.mrp) * 100) + '% OFF'));
    }
    const btn = el('button', 'btn btn-sm', 'Shop');
    btn.type = 'button';
    btn.addEventListener('click', () => openModal(p));
    body.append(price, btn);
    card.append(img, body);
    grid.append(card);
  });
}

cats.forEach((c, i) => {
  const b = el('button', 'chip' + (i ? '' : ' active'), c);
  b.type = 'button';
  b.addEventListener('click', () => {
    filters.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    render(c);
  });
  filters.append(b);
});
render('All');

const modal = document.getElementById('modal');
function openModal(p) {
  document.getElementById('m-img').src = p.image;
  document.getElementById('m-name').textContent = p.name;
  document.getElementById('m-price').textContent = inr(p.price);
  const msg = `Hi Queens-Myth, I'd like to order: ${p.name} (${inr(p.price)}), ref ${p.id}.`;
  document.getElementById('m-wa').href = 'https://wa.me/919821874369?text=' + encodeURIComponent(msg);
  document.getElementById('m-my').href = p.myntra;
  modal.hidden = false;
}
const close = () => { modal.hidden = true; };
document.getElementById('modal-x').addEventListener('click', close);
modal.addEventListener('click', e => { if (e.target === modal) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
