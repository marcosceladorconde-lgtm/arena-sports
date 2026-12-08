const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const themeToggle = document.querySelector('#theme-toggle');
const searchToggle = document.querySelector('#search-toggle');
const searchPanel = document.querySelector('#search-panel');
const closeSearch = document.querySelector('#close-search');
const siteSearch = document.querySelector('#site-search');
const homeSections = document.querySelectorAll('main > section');
const sportPages = document.querySelector('#sport-pages');

const showHome = () => {
  if (!sportPages) return;
  homeSections.forEach((section) => { section.style.display = ''; });
  sportPages.style.display = 'none';
  sportPages.querySelectorAll('.sport-page').forEach((page) => page.classList.remove('is-visible'));
  history.replaceState(null, '', '#inicio');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const showSport = (view) => {
  if (!sportPages) return;
  homeSections.forEach((section) => { section.style.display = 'none'; });
  sportPages.style.display = 'block';
  sportPages.querySelectorAll('.sport-page').forEach((page) => page.classList.toggle('is-visible', page.dataset.page === view));
  history.replaceState(null, '', `#${view}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.querySelectorAll('[data-view]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showSport(link.dataset.view);
    link.closest('details')?.removeAttribute('open');
    mainNav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-home]').forEach((button) => button.addEventListener('click', showHome));

mainNav?.querySelectorAll('a:not([data-view])').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = link.getAttribute('href');
    showHome();
    if (target && target !== '#inicio') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  });
});

if (window.location.hash && document.querySelector(`[data-page="${window.location.hash.slice(1)}"]`)) {
  showSport(window.location.hash.slice(1));
}

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀' : '☾';
});

searchToggle?.addEventListener('click', () => {
  searchPanel.classList.add('open');
  searchPanel.setAttribute('aria-hidden', 'false');
  siteSearch.focus();
});

const closeSearchPanel = () => {
  if (!searchPanel) return;
  searchPanel.classList.remove('open');
  searchPanel.setAttribute('aria-hidden', 'true');
};

closeSearch?.addEventListener('click', closeSearchPanel);
searchPanel?.addEventListener('click', (event) => {
  if (event.target === searchPanel) closeSearchPanel();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeSearchPanel();
});

const searchResults = document.querySelector('#search-results');
const searchableItems = [...document.querySelectorAll('[data-search]')].map((item) => ({
  keywords: item.dataset.search.toLowerCase(),
  title: item.querySelector('h3, strong')?.textContent.trim() || 'Resultado',
  category: item.querySelector('.category')?.textContent.trim() || 'Deporte',
  url: item.getAttribute('href') || '#',
}));

const renderSearchResults = (value = '') => {
  if (!searchResults) return;
  const query = value.trim().toLowerCase();
  if (!query) {
    searchResults.innerHTML = '<p class="search-empty">Empieza a escribir para buscar en Arena Sports.</p>';
    return;
  }
  const matches = searchableItems.filter((item) => `${item.keywords} ${item.title} ${item.category}`.includes(query)).slice(0, 8);
  searchResults.innerHTML = matches.length
    ? matches.map((item) => `<a class="search-result" href="${item.url}"><span><strong>${item.title}</strong><small>${item.category}</small></span><span class="search-result-arrow">→</span></a>`).join('')
    : '<p class="search-empty">No hemos encontrado resultados. Prueba con otro deporte o competición.</p>';
};

siteSearch?.addEventListener('input', (event) => renderSearchResults(event.target.value));
searchToggle?.addEventListener('click', () => renderSearchResults(''));

document.querySelectorAll('.score-filters button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.score-filters button').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    const filter = button.textContent.trim().toLowerCase();
    document.querySelectorAll('.score-event').forEach((event) => {
      const status = event.dataset.scoreStatus;
      const visible = filter === 'todos' || (filter === 'en vivo' && status === 'live') || (filter === 'próximos' && status === 'next') || (filter === 'finalizados' && status === 'finished');
      event.hidden = !visible;
      event.classList.toggle('is-hidden', !visible);
    });
    const heading = document.querySelector('.score-feed .feed-date strong');
    const note = document.querySelector('.score-feed .feed-date span');
    if (heading) heading.textContent = filter === 'finalizados' ? 'PARTIDOS DESTACADOS FINALIZADOS' : filter === 'próximos' ? 'PARTIDOS DESTACADOS PRÓXIMOS' : 'ACTUALIDAD DEPORTIVA';
    if (note) note.textContent = filter === 'finalizados' ? 'El partido más destacado de cada deporte' : filter === 'próximos' ? 'El mejor próximo partido de cada competición' : 'El destacado de cada competición';
  });
});

document.querySelectorAll('.news-link-card[data-news-href]').forEach((card) => {
  card.setAttribute('role', 'link');
  card.setAttribute('tabindex', '0');
  const openNews = () => { window.location.href = card.dataset.newsHref; };
  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    openNews();
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openNews(); }
  });
});
