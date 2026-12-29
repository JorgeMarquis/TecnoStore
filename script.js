const search = document.querySelector('#busqueda');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.card')];
const empty = document.querySelector('#sin-resultados');
let activeCategory = 'todos';
function updateCatalog() {
  const term = search.value.trim().toLocaleLowerCase('es');
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'todos' || card.dataset.category === activeCategory;
    const matchesSearch = `${card.dataset.name} ${card.querySelector('h3').textContent}`.toLocaleLowerCase('es').includes(term);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });
  empty.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  updateCatalog();
}));
search.addEventListener('input', updateCatalog);
const dialog = document.querySelector('#detalle');
document.querySelectorAll('[data-info]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#detalle-titulo').textContent = button.dataset.info;
  dialog.showModal();
}));
document.querySelector('#cerrar').addEventListener('click', () => dialog.close());
document.querySelector('#aceptar').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
