const games = [
  { title: 'Hollow Signal', genre: 'Horror', rating: '4.8', downloads: 12400, badge: 'Baru', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=900&q=85', description: 'Selidiki sinyal misterius yang muncul dari desa terlupakan sebelum isyarat itu menemukanmu.' },
  { title: 'Neon Drift', genre: 'Arcade', rating: '4.7', downloads: 8400, badge: 'Tren', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85', description: 'Ngejar garis neon melintasi kota malam dalam balapan ritmis yang cepat dan penuh warna.' },
  { title: 'Moon Lumen', genre: 'Puzzle', rating: '4.9', downloads: 7100, badge: 'Pilihan editor', image: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=900&q=85', description: 'Pindahkan cahaya bulan, pecahkan mekanisme kuno, dan bangkitkan kembali observatorium tua.' },
  { title: 'Mossbound', genre: 'Adventure', rating: '4.6', downloads: 5900, badge: 'Baru', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85', description: 'Berjalan bersama roh hutan dalam petualangan hangat tentang tumbuh, pulang, dan perubahan.' },
  { title: 'Deep Static', genre: 'Horror', rating: '4.5', downloads: 6800, badge: 'Populer', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85', description: 'Turun ke fasilitas bawah laut yang sunyi dan temukan suara yang seharusnya tidak ada.' },
  { title: 'Tiny Odyssey', genre: 'Adventure', rating: '4.8', downloads: 9200, badge: 'Pilihan editor', image: 'https://images.unsplash.com/photo-1537420327992-d6e192287183?auto=format&fit=crop&w=900&q=85', description: 'Kapal kecilmu melintasi bintang-bintang asing dalam perjalanan eksplorasi yang menenangkan.' },
  { title: 'Block Shift', genre: 'Puzzle', rating: '4.4', downloads: 4300, badge: 'Gratis', image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=900&q=85', description: 'Geser ruang, susun pola, dan pecahkan teka-teki geometris yang makin rumit.' },
  { title: 'Dash Garden', genre: 'Arcade', rating: '4.7', downloads: 6100, badge: 'Baru', image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85', description: 'Lari melompati taman yang tumbuh saat kau bergerak dalam arcade hijau yang berdenyut.' },
  { title: 'Mountaint Drop', genre: 'Adventure', rating: '4.8', downloads: 12900, badge: 'Populer', image: 'https://images.unsplash.com/photo-1795635463742-c9d8063b2b71?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', description: 'Mendaki gunung yang menjulang tinggi, melewati tebing curam, dan melewati bebatuan yang menakjubkan dalam perjalanan epik ini.' },
  { title: 'Puzzle Prism', genre: 'Puzzle', rating: '4.6', downloads: 5400, badge: 'Gratis', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85', description: 'Putar prisma berwarna untuk mencocokkan pola dan pecahkan teka-teki yang menantang.' },
  { title: 'Haunted Circuit', genre: 'Simulation', rating: '4.6', downloads: 7500, badge: 'Pilihan editor', image: 'https://images.unsplash.com/photo-1536909526839-8f10e29ba80c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', description: 'Ikutlah di balapan epik di sirkuit internasional yang menakjubkan, dengan mobil-mobil dari berbagai belahan dunia. Uji kemampuanmu dalam mengendalikan kendaraan dan menaklukkan tikungan tajam.' },
  { title: 'Pixel Restaurant', genre: 'Simulation', rating: '4.7', downloads: 6800, badge: 'Baru', image: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D', description: 'Bangun dan kelola restoran pixel-mu sendiri, dari menu hingga dekorasi, dan layani pelanggan dengan gaya retro.' }
];

const genreLabels = {
  Adventure: 'Petualangan',
  Arcade: 'Arcade',
  Puzzle: 'Teka-teki',
  Horror: 'Horor',
  Simulation: 'Simulasi'
};
const grid = document.getElementById('gameGrid');
const searchInput = document.getElementById('searchInput');
const sortMenu = document.querySelector('.sort-menu');
const sortTrigger = document.getElementById('sortTrigger');
const sortOptions = document.getElementById('sortOptions');
const sortValue = document.getElementById('sortValue');
const emptyState = document.getElementById('emptyState');
const resultsStatus = document.getElementById('resultsStatus');
const popularList = document.getElementById('popularList');
const dialog = document.getElementById('gameDialog');
const playNotice = document.getElementById('playNotice');
const dialogImage = document.getElementById('dialogImage');
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const actionNotice = document.getElementById('actionNotice');
let activeFilter = 'All';
let activeSort = 'featured';
let noticeTimeout;

const sortComparators = {
  featured: (gameA, gameB) => games.indexOf(gameA) - games.indexOf(gameB),
  title: (gameA, gameB) => gameA.title.localeCompare(gameB.title, 'id'),
  rating: (gameA, gameB) => Number(gameB.rating) - Number(gameA.rating) || gameA.title.localeCompare(gameB.title, 'id'),
  downloads: (gameA, gameB) => gameB.downloads - gameA.downloads || gameA.title.localeCompare(gameB.title, 'id')
};

function formatDownloads(downloads) {
  return `${(downloads / 1000).toFixed(1)}k`;
}

function showNotice(message) {
  actionNotice.textContent = message;
  actionNotice.hidden = false;
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    actionNotice.hidden = true;
  }, 3500);
}

function closeMenu() {
  navLinks.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

function renderGames(list) {
  grid.innerHTML = list.map((game, index) => `
    <article class="game-card" data-index="${games.indexOf(game)}" role="button" tabindex="0" aria-label="Lihat detail ${game.title}" style="animation-delay:${index * 45}ms">
      <div class="card-image">
        <img src="${game.image}" alt="Cuplikan game ${game.title}" loading="lazy">
        <span class="image-fallback" role="img" aria-label="Pratinjau game tidak tersedia" hidden>Pratinjau tidak tersedia</span>
        <span class="card-badge">${game.badge}</span>
      </div>
      <div class="card-body">
        <div class="card-line">
          <h3>${game.title}</h3>
          <span class="card-rating"><i data-lucide="star"></i>${game.rating}</span>
        </div>
        <div class="card-meta"><span>${genreLabels[game.genre]}</span><span>•</span><span>${formatDownloads(game.downloads)} unduhan</span></div>
      </div>
    </article>
  `).join('');
  emptyState.style.display = list.length ? 'none' : 'block';
  resultsStatus.textContent = list.length
    ? `${list.length} game ditemukan.`
    : 'Tidak ada game yang cocok dengan pencarianmu.';
  if (window.lucide) lucide.createIcons();
}

function renderPopularGames() {
  const topGames = [...games]
    .sort((gameA, gameB) => gameB.downloads - gameA.downloads)
    .slice(0, 3);
  popularList.innerHTML = topGames.map((game, index) => `
    <article>
      <span>${String(index + 1).padStart(2, '0')}</span>
      <strong>${game.title}</strong>
      <small>${formatDownloads(game.downloads)} unduhan</small>
    </article>
  `).join('');
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = games.filter(game => {
    const matchesFilter = activeFilter === 'All' || game.genre === activeFilter;
    const matchesSearch = !query || `${game.title} ${game.genre} ${genreLabels[game.genre]}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
  filtered.sort(sortComparators[activeSort] || sortComparators.featured);
  renderGames(filtered);
}

function closeSortMenu(restoreFocus) {
  if (!sortTrigger || !sortOptions) return;
  sortTrigger.setAttribute('aria-expanded', 'false');
  sortOptions.hidden = true;
  if (restoreFocus) sortTrigger.focus();
}

function openGameCard(card) {
  const game = games[Number(card.dataset.index)];
  dialogImage.hidden = false;
  dialogImage.parentElement.querySelector('.image-fallback').hidden = true;
  dialogImage.src = game.image;
  dialogImage.alt = `Cuplikan game ${game.title}`;
  document.getElementById('dialogGenre').textContent = genreLabels[game.genre];
  document.getElementById('dialogTitle').textContent = game.title;
  document.getElementById('dialogDescription').textContent = game.description;
  document.getElementById('dialogRating').textContent = game.rating;
  document.getElementById('dialogDownloads').textContent = formatDownloads(game.downloads);
  playNotice.textContent = '';
  playNotice.hidden = true;
  dialog.showModal();
  if (window.lucide) lucide.createIcons();
}

document.addEventListener('error', event => {
  if (!(event.target instanceof HTMLImageElement)) return;
  event.target.hidden = true;
  const fallback = event.target.parentElement.querySelector('.image-fallback');
  if (fallback) fallback.hidden = false;
}, true);

if (grid && searchInput) renderGames(games);
if (popularList) renderPopularGames();

if (searchInput) {
  searchInput.addEventListener('input', applyFilters);
  if (new URLSearchParams(window.location.search).get('focus') === 'search') searchInput.focus();
}
if (sortMenu && sortTrigger && sortOptions) {
  const sortOptionButtons = Array.from(sortOptions.querySelectorAll('.sort-option'));

  sortTrigger.addEventListener('click', () => {
    const isOpening = sortTrigger.getAttribute('aria-expanded') !== 'true';
    sortTrigger.setAttribute('aria-expanded', String(isOpening));
    sortOptions.hidden = !isOpening;
    if (isOpening) {
      const selectedOption = sortOptions.querySelector('[aria-checked="true"]');
      if (selectedOption) selectedOption.focus();
    }
  });

  sortOptions.addEventListener('click', event => {
    const selectedOption = event.target.closest('.sort-option');
    if (!selectedOption) return;
    activeSort = selectedOption.dataset.sort;
    sortValue.textContent = selectedOption.textContent.trim();
    sortOptionButtons.forEach(option => {
      option.setAttribute('aria-checked', String(option === selectedOption));
    });
    closeSortMenu(true);
    applyFilters();
  });

  sortMenu.addEventListener('keydown', event => {
    const currentIndex = sortOptionButtons.indexOf(document.activeElement);
    let nextIndex = -1;
    if (event.key === 'Escape' && sortTrigger.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      closeSortMenu(true);
      return;
    }
    if (event.key === 'ArrowDown') nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % sortOptionButtons.length;
    else if (event.key === 'ArrowUp') nextIndex = currentIndex < 0 ? sortOptionButtons.length - 1 : (currentIndex - 1 + sortOptionButtons.length) % sortOptionButtons.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = sortOptionButtons.length - 1;
    if (nextIndex < 0) return;
    event.preventDefault();
    sortTrigger.setAttribute('aria-expanded', 'true');
    sortOptions.hidden = false;
    sortOptionButtons[nextIndex].focus();
  });

  sortMenu.addEventListener('focusout', event => {
    if (!sortMenu.contains(event.relatedTarget)) closeSortMenu(false);
  });
  document.addEventListener('click', event => {
    if (!sortMenu.contains(event.target)) closeSortMenu(false);
  });
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  navLinks.classList.toggle('is-open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
});
navLinks.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  closeMenu();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.topbar')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    activeFilter = button.dataset.filter;
    applyFilters();
  });
});

if (grid) {
  grid.addEventListener('click', event => {
    const card = event.target.closest('.game-card');
    if (!card) return;
    openGameCard(card);
  });
  grid.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.game-card');
    if (!card) return;
    event.preventDefault();
    openGameCard(card);
  });
}

if (dialog) {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    playNotice.textContent = '';
    playNotice.hidden = true;
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

const themeToggle = document.querySelector('.theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem('fitch-theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
updateThemeIcon();

function updateThemeIcon() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeColorMeta.content = isDark ? '#1B262C' : '#E3FDFD';
  themeToggle.innerHTML = `<i class="theme-icon" data-lucide="${isDark ? 'sun' : 'moon'}"></i>`;
  if (window.lucide) lucide.createIcons();
}

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  if (nextTheme === 'dark') document.documentElement.dataset.theme = 'dark';
  else document.documentElement.removeAttribute('data-theme');
  localStorage.setItem('fitch-theme', nextTheme);
  updateThemeIcon();
});

const seeAllButton = document.querySelector('.text-button');
if (seeAllButton && searchInput) {
  seeAllButton.addEventListener('click', () => {
    searchInput.value = '';
    activeFilter = 'All';
    document.querySelectorAll('.filter').forEach(button => {
      const isActive = button.dataset.filter === 'All';
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    applyFilters();
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

document.querySelector('.search-toggle').addEventListener('click', () => {
  if (searchInput) {
    searchInput.focus();
    return;
  }
  window.location.href = 'browse.html?focus=search';
});

const playButton = document.querySelector('.play-button');
if (playButton) {
  playButton.addEventListener('click', () => {
    playNotice.textContent = 'Tautan untuk memainkan game ini belum tersedia.';
    playNotice.hidden = false;
  });
}

if (window.lucide) lucide.createIcons();
