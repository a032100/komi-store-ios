/* ============ Komi 商店 — iOS 网页版 ============ */

const state = {
  view: 'discover',
  feed: 'trending',
  category: 'all',
  lang: 'all',
  query: '',
  theme: localStorage.getItem('komi-theme') || 'dark',
  favourites: new Set(JSON.parse(localStorage.getItem('komi-favs') || '[]'))
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ---------- 主题 ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('#darkSwitch').checked = theme === 'dark';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0e0f13' : '#f4f6fa');
  localStorage.setItem('komi-theme', theme);
}

/* ---------- 辅助函数 ---------- */
function avatarColor(seed) {
  const palette = ['#5b8def', '#e0698a', '#3fb98a', '#e0a13c', '#8e6bd6', '#3fa7c4', '#d16f4a', '#6a7ac9'];
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return palette[h % palette.length];
}
function initials(name) { return name.slice(0, 2).toUpperCase(); }
function avatarHTML(app, cls = 'avatar') {
  return `<div class="${cls}" style="background:${avatarColor(app.owner)}">${initials(app.name)}</div>`;
}
function heartSVG(filled) {
  return `<svg viewBox="0 0 24 24"><path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" ${filled ? '' : 'fill="none" stroke="currentColor" stroke-width="2"'}/></svg>`;
}
function starSVG() { return `<svg viewBox="0 0 24 24"><path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27Z"/></svg>`; }
function forkSVG() { return `<svg viewBox="0 0 24 24"><path d="M6 3a3 3 0 1 0-1 5.83V11a3 3 0 0 0 3 3h3a3 3 0 0 1 3 3v1.17A3 3 0 1 0 16 15a3 3 0 0 0-2 2.83V17a3 3 0 0 1-3-3h-3a5 5 0 0 1-5-5V8.83A3 3 0 0 0 6 3Z"/></svg>`; }
function extSVG() { return `<svg viewBox="0 0 24 24"><path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7ZM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7Z"/></svg>`; }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 1900);
}

/* ---------- 卡片渲染 ---------- */
function cardHTML(app, showBadge = false) {
  const fav = state.favourites.has(app.id);
  const badge = showBadge && app.updatedHours < 12 ? '<span class="badge-new">新版本</span>' : '';
  return `
    <article class="app-card" data-id="${app.id}">
      ${badge}
      <div class="card-top">
        ${avatarHTML(app)}
        <div class="card-heading">
          <div class="repo-path">${app.owner} / ${app.repo}</div>
          <div class="app-name">${app.name}</div>
          <div class="app-desc">${app.desc}</div>
        </div>
        <button class="fav-btn ${fav ? 'on' : ''}" data-fav="${app.id}" aria-label="收藏">${heartSVG(fav)}</button>
      </div>
      <div class="card-meta">
        <span class="meta-item meta-star">${starSVG()}${compactNumber(app.stars)}</span>
        <span class="meta-item meta-fork">${forkSVG()}${compactNumber(app.forks)}</span>
        <span class="meta-item"><span class="lang-dot" style="background:${app.langColor}"></span>${app.lang}</span>
      </div>
      <div class="updated">${relativeTime(app.updatedHours)}更新</div>
      <div class="card-actions">
        <button class="view-details" data-detail="${app.id}">查看详情</button>
        <button class="ext-btn" data-open="${app.id}" aria-label="在 GitHub 打开">${extSVG()}</button>
      </div>
    </article>`;
}

function bindCards(container) {
  container.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFav(btn.dataset.fav);
    });
  });
  container.querySelectorAll('[data-detail]').forEach((btn) => {
    btn.addEventListener('click', () => openDetail(btn.dataset.detail));
  });
  container.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => openExternal(btn.dataset.open));
  });
}

function toggleFav(id) {
  if (state.favourites.has(id)) {
    state.favourites.delete(id);
    toast('已从收藏中移除');
  } else {
    state.favourites.add(id);
    toast('已保存到收藏');
  }
  localStorage.setItem('komi-favs', JSON.stringify([...state.favourites]));
  renderAll();
}

function openExternal(id) {
  const app = APPS.find((a) => a.id === id);
  if (app) window.open(`https://github.com/${app.owner}/${app.repo}/releases/latest`, '_blank');
}

/* ---------- 发现 ---------- */
function getFeedApps() {
  let list = [...APPS];
  if (state.category !== 'all') list = list.filter((a) => a.category === state.category);
  if (state.feed === 'trending') list.sort((a, b) => b.stars - a.stars);
  else if (state.feed === 'new') list.sort((a, b) => a.updatedHours - b.updatedHours);
  else if (state.feed === 'recent') list.sort((a, b) => a.updatedHours - b.updatedHours);
  return list.slice(0, 12);
}

function renderDiscover() {
  const list = getFeedApps();
  $('#discoverList').innerHTML = list.length
    ? list.map((a) => cardHTML(a, state.feed !== 'trending')).join('')
    : '<div class="empty-state"><p>该分类下暂无应用</p></div>';
  bindCards($('#discoverList'));
}

/* ---------- 搜索 ---------- */
function getSearchApps() {
  const q = state.query.toLowerCase().trim();
  let list = [...APPS];
  if (state.lang !== 'all') list = list.filter((a) => a.lang === state.lang);
  if (q) {
    list = list.filter((a) =>
      [a.name, a.owner, a.repo, a.desc, a.lang, a.about, ...a.topics]
        .join(' ').toLowerCase().includes(q)
    );
  }
  return list.sort((a, b) => b.stars - a.stars);
}

function renderSearch() {
  const list = getSearchApps();
  $('#resultCount').textContent = state.query || state.lang !== 'all'
    ? `共 ${list.length} 个结果`
    : '输入关键词搜索所有应用';
  $('#searchList').innerHTML = list.map((a) => cardHTML(a)).join('');
  $('#searchEmpty').hidden = list.length > 0;
  bindCards($('#searchList'));
}

/* ---------- 收藏 / 星标 ---------- */
function renderFavourites() {
  const list = APPS.filter((a) => state.favourites.has(a.id));
  $('#favList').innerHTML = list.map((a) => cardHTML(a)).join('');
  $('#favEmpty').hidden = list.length > 0;
  bindCards($('#favList'));
}

function renderStarred() {
  const list = [...APPS].sort((a, b) => b.stars - a.stars).slice(0, 12);
  $('#starredList').innerHTML = list.map((a) => cardHTML(a)).join('');
  bindCards($('#starredList'));
}

/* ---------- 详情弹层 ---------- */
function openDetail(id) {
  const app = APPS.find((a) => a.id === id);
  if (!app) return;
  const fav = state.favourites.has(app.id);
  $('#sheetContent').innerHTML = `
    <div class="detail-head">
      ${avatarHTML(app)}
      <div>
        <div class="repo-path">${app.owner} / ${app.repo}</div>
        <div class="detail-name">${app.name}</div>
        <div class="detail-by">由 ${app.owner} 开发</div>
        <span class="detail-version">${app.version}</span>
      </div>
      <button class="fav-btn ${fav ? 'on' : ''}" style="margin-left:auto" data-fav="${app.id}">${heartSVG(fav)}</button>
    </div>
    <p class="detail-desc">${app.desc}</p>
    <button class="install-latest" data-open="${app.id}">
      <span>在 GitHub 查看最新版本 ↗</span>
      <small>${app.version} · ${app.size}</small>
    </button>
    <p class="ios-warning">⚠️ iOS 无法安装 APK 文件。点击将在 Safari 中打开官方发布页面。</p>
    <div class="stat-grid">
      <div class="stat-box"><div class="stat-num">${compactNumber(app.forks)}</div><div class="stat-label">复刻</div></div>
      <div class="stat-box"><div class="stat-num">${compactNumber(app.stars)}</div><div class="stat-label">星标</div></div>
      <div class="stat-box"><div class="stat-num">${app.releases}</div><div class="stat-label">发布数</div></div>
    </div>
    <h3 class="detail-section-title">关于此应用</h3>
    <p class="about-body">${app.about}</p>
    <div class="topic-row">${app.topics.map((t) => `<span class="topic">#${t}</span>`).join('')}</div>
    <div class="detail-facts">
      <div class="fact-row"><span class="fact-key">编程语言</span><span class="fact-val">${app.lang}</span></div>
      <div class="fact-row"><span class="fact-key">分类</span><span class="fact-val">${CATEGORIES.find((c) => c.id === app.category)?.label || app.category}</span></div>
      <div class="fact-row"><span class="fact-key">最新版本</span><span class="fact-val">${app.version}</span></div>
      <div class="fact-row"><span class="fact-key">更新时间</span><span class="fact-val">${relativeTime(app.updatedHours)}</span></div>
      ${app.downloads ? `<div class="fact-row"><span class="fact-key">下载量</span><span class="fact-val">${compactNumber(app.downloads)}+</span></div>` : ''}
    </div>`;
  bindCards($('#sheetContent'));
  $('#sheetBackdrop').classList.add('show');
  $('#detailSheet').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  $('#sheetBackdrop').classList.remove('show');
  $('#detailSheet').classList.remove('show');
  document.body.style.overflow = '';
}

/* ---------- 导航 ---------- */
function switchView(view) {
  state.view = view;
  $$('.view').forEach((v) => v.classList.remove('active'));
  $(`#view-${view}`).classList.add('active');
  $$('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.view === view));
  if (view === 'favourites') renderFavourites();
  if (view === 'starred') renderStarred();
  if (view === 'search') renderSearch();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ---------- 初始化筛选标签 ---------- */
function buildChips() {
  $('#categoryChips').innerHTML = CATEGORIES
    .map((c) => `<button class="chip ${c.id === state.category ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`)
    .join('');
  $('#categoryChips').querySelectorAll('[data-cat]').forEach((b) => {
    b.addEventListener('click', () => {
      state.category = b.dataset.cat;
      $$('#categoryChips .chip').forEach((c) => c.classList.toggle('active', c === b));
      renderDiscover();
    });
  });

  const langs = ['all', ...new Set(APPS.map((a) => a.lang))];
  $('#langFilters').innerHTML = langs
    .map((l) => `<button class="filter-chip ${l === state.lang ? 'active' : ''}" data-lang="${l}">${l === 'all' ? '所有语言' : l}</button>`)
    .join('');
  $('#langFilters').querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      state.lang = b.dataset.lang;
      $$('#langFilters .filter-chip').forEach((c) => c.classList.toggle('active', c === b));
      renderSearch();
    });
  });
}

/* ---------- 事件绑定 ---------- */
function wireEvents() {
  $('#feedTabs').querySelectorAll('[data-feed]').forEach((b) => {
    b.addEventListener('click', () => {
      state.feed = b.dataset.feed;
      $$('#feedTabs .seg').forEach((s) => s.classList.toggle('active', s === b));
      renderDiscover();
    });
  });

  $('#bottomnav').querySelectorAll('[data-view]').forEach((b) => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });

  $('#themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    toast(state.theme === 'dark' ? '深色模式' : '浅色模式');
  });
  $('#darkSwitch').addEventListener('change', (e) => {
    state.theme = e.target.checked ? 'dark' : 'light';
    applyTheme(state.theme);
  });

  $('#searchTopBtn').addEventListener('click', () => switchView('search'));
  $('#brandBtn').addEventListener('click', () => switchView('discover'));

  $('#searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderSearch();
  });
  $('#clearSearch').addEventListener('click', () => {
    $('#searchInput').value = '';
    state.query = '';
    renderSearch();
  });

  $('#sheetClose').addEventListener('click', closeDetail);
  $('#sheetBackdrop').addEventListener('click', closeDetail);

  window.addEventListener('scroll', () => {
    $('#topbar').classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  // 支持 manifest 快捷方式使用的 ?view= 深链接
  const params = new URLSearchParams(location.search);
  const v = params.get('view');
  if (v && ['discover', 'search', 'favourites', 'starred', 'tweaks'].includes(v)) {
    setTimeout(() => switchView(v), 0);
  }
}

/* ---------- 启动 ---------- */
function renderAll() {
  renderDiscover();
  renderSearch();
  renderFavourites();
  renderStarred();
}

function init() {
  applyTheme(state.theme);
  buildChips();
  renderAll();
  wireEvents();

  // 原生 TrollStore 壳内从本地 file:// 加载，无需 Service Worker，跳过注册。
  // 作为 PWA 部署到 HTTPS 时仍会正常注册。
  if (!window.__KOMI_NATIVE__ && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

init();
