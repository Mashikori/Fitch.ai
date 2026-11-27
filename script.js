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
let noticeTimeout;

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

function setActiveNav(sectionId) {
  navLinks.querySelectorAll('a').forEach(link => {
    const isActive = link.hash === `#${sectionId}`;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const activeEntry = entries
      .filter(entry => entry.isIntersecting)
      .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio)[0];
    if (activeEntry) setActiveNav(activeEntry.target.id);
  }, { rootMargin: '-20% 0px -60% 0px' });
  document.querySelectorAll('.nav-links a').forEach(link => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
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
  renderGames(filtered);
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

renderGames(games);
renderPopularGames();

searchInput.addEventListener('input', applyFilters);
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  navLinks.classList.toggle('is-open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
});
navLinks.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  setActiveNav(link.hash.slice(1));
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

dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  playNotice.textContent = '';
  playNotice.hidden = true;
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const themeToggle = document.querySelector('.theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const savedTheme = localStorage.getItem('fitch-theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
updateThemeIcon();

function updateThemeIcon() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeColorMeta.content = isDark ? '#111214' : '#f3f1ec';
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

document.querySelector('[data-scroll="gameGrid"]').addEventListener('click', () => {
  document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.text-button').addEventListener('click', () => {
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

document.querySelector('.search-toggle').addEventListener('click', () => {
  document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => searchInput.focus(), 450);
});

document.querySelector('.login-button').addEventListener('click', () => {
  showNotice('Fitur masuk belum tersedia.');
});
document.querySelector('.play-button').addEventListener('click', () => {
  playNotice.textContent = 'Tautan untuk memainkan game ini belum tersedia.';
  playNotice.hidden = false;
});

if (window.lucide) lucide.createIcons();
