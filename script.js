const search = document.querySelector('#busqueda');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.card')];
const empty = document.querySelector('#sin-resultados');
let activeCategory = 'todos';

function updateCatalog() {
  if (!search || !empty) return;
  const term = search.value.trim().toLocaleLowerCase('es');
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'todos' || card.dataset.category === activeCategory;
    const matchesSearch = `${card.dataset.name} ${card.querySelector('h3').textContent}`
      .toLocaleLowerCase('es')
      .includes(term);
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

if (search) {
  search.addEventListener('input', updateCatalog);
}

const dialog = document.querySelector('#detalle');
document.querySelectorAll('[data-info]').forEach(button => button.addEventListener('click', () => {
  const title = document.querySelector('#detalle-titulo');
  if (title && dialog) {
    title.textContent = button.dataset.info;
    dialog.showModal();
  }
}));

const closeBtn = document.querySelector('#cerrar');
const acceptBtn = document.querySelector('#aceptar');
if (closeBtn && dialog) closeBtn.addEventListener('click', () => dialog.close());
if (acceptBtn && dialog) acceptBtn.addEventListener('click', () => dialog.close());
if (dialog) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'Enviar mensaje ↗';

  contactForm.addEventListener('submit', () => {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }
  });

  window.addEventListener('pageshow', () => {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = defaultBtnText;
    }
  });
}
