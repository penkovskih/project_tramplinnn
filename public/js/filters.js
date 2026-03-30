const filterState = {
  search: '',
  type: 'all',
  grade: 'all',
  format: 'all',
  salaryLevel: 'all',
  stack: [],
  city: 'all',
  favOnly: false
};

let currentView = 'map';

function initFilters() {
  renderStackTags(ALL_TECH_TAGS);
  applyFilters();
}

function toggleChip(btn, group) {
  const value = btn.dataset.value;
  const groupEl = btn.closest('.chip-group');

  if (value === 'all') {
    groupEl.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');
    filterState[group] = 'all';
  } else {
    groupEl.querySelector('[data-value="all"]')?.classList.remove('chip--active');
    btn.classList.toggle('chip--active');

    const active = [...groupEl.querySelectorAll('.chip--active')].map(c => c.dataset.value);
    filterState[group] = active.length === 0 ? 'all' : active[0];
  }

  applyFilters();
}

function renderStackTags(tags) {
  const list = document.getElementById('stackTagList');
  if (!list) return;
  list.innerHTML = tags.map(tag => `
    <button class="chip chip--stack ${filterState.stack.includes(tag) ? 'chip--active' : ''}"
            onclick="toggleStackTag(this, '${escapeAttr(tag)}')">${tag}</button>
  `).join('');
}

function filterStackTags() {
  const query = document.getElementById('stackSearch')?.value.trim().toLowerCase() || '';
  const filtered = query
    ? ALL_TECH_TAGS.filter(t => t.toLowerCase().includes(query))
    : ALL_TECH_TAGS;
  renderStackTags(filtered);
}

function toggleStackTag(btn, tag) {
  const idx = filterState.stack.indexOf(tag);
  if (idx === -1) {
    filterState.stack.push(tag);
    btn.classList.add('chip--active');
  } else {
    filterState.stack.splice(idx, 1);
    btn.classList.remove('chip--active');
  }
  applyFilters();
}

function applyFilters() {
  filterState.search   = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  filterState.city      = document.getElementById('cityFilter')?.value || 'all';
  filterState.favOnly   = document.getElementById('favOnly')?.checked || false;

  const filtered = OPPORTUNITIES.filter(opp => matchesFilters(opp, filterState));

  const countEl = document.getElementById('resultCount');
  if (countEl) countEl.textContent = filtered.length;

  if (typeof buildMarkers === 'function') buildMarkers(filtered);

  if (currentView === 'list') renderListView(filtered);
}

function matchesFilters(opp, f) {
  if (f.search) {
    const haystack = `${opp.title} ${opp.company} ${opp.description} ${opp.tags.join(' ')}`.toLowerCase();
    if (!haystack.includes(f.search)) return false;
  }

  if (f.type !== 'all' && opp.type !== f.type) return false;

  if (f.grade !== 'all' && opp.grade !== f.grade) return false;

  if (f.format !== 'all' && opp.format !== f.format) return false;

  if (f.salaryLevel !== 'all') {
    const hasSalary = Number.isFinite(opp.salaryMin) && Number.isFinite(opp.salaryMax);
    if (!hasSalary) return false;

    if (f.salaryLevel === 'low' && opp.salaryMax > 80000) return false;
    if (f.salaryLevel === 'mid' && (opp.salaryMin < 80000 || opp.salaryMax > 140000)) return false;
    if (f.salaryLevel === 'high' && opp.salaryMin < 140000) return false;
  }

  if (f.stack.length > 0) {
    const hasAll = f.stack.every(tag => opp.tags.includes(tag));
    if (!hasAll) return false;
  }

  if (f.city !== 'all' && opp.city !== f.city) return false;

  if (f.favOnly && !isFav(opp.id)) return false;

  return true;
}

function resetFilters() {
  filterState.search   = '';
  filterState.type     = 'all';
  filterState.grade    = 'all';
  filterState.format   = 'all';
  filterState.salaryLevel = 'all';
  filterState.stack    = [];
  filterState.city     = 'all';
  filterState.favOnly  = false;

  ['searchInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  const cityFilter = document.getElementById('cityFilter');
  if (cityFilter) cityFilter.value = 'all';

  const favOnly = document.getElementById('favOnly');
  if (favOnly) favOnly.checked = false;

  const stackSearch = document.getElementById('stackSearch');
  if (stackSearch) stackSearch.value = '';

  document.querySelectorAll('.chip-group').forEach(group => {
    group.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
    group.querySelector('[data-value="all"]')?.classList.add('chip--active');
  });

  renderStackTags(ALL_TECH_TAGS);
  applyFilters();
  showToast('Фильтры сброшены', 'info');
}

function switchView(view) {
  currentView = view;

  const mapEl   = document.getElementById('map');
  const listEl  = document.getElementById('listView');
  const btnMap  = document.getElementById('btnMapView');
  const btnList = document.getElementById('btnListView');

  if (view === 'map') {
    mapEl.classList.remove('hidden');
    listEl.classList.add('hidden');
    btnMap.classList.add('view-btn--active');
    btnList.classList.remove('view-btn--active');
    setTimeout(() => {
      if (typeof refreshMapViewport === 'function') refreshMapViewport();
    }, 50);
  } else {
    mapEl.classList.add('hidden');
    listEl.classList.remove('hidden');
    btnList.classList.add('view-btn--active');
    btnMap.classList.remove('view-btn--active');

    const filtered = OPPORTUNITIES.filter(opp => matchesFilters(opp, filterState));
    renderListView(filtered);
  }
}

function renderListView(data) {
  const grid = document.getElementById('listGrid');
  if (!grid) return;

  if (data.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
        <div class="empty-state__title">Ничего не найдено</div>
        <div class="empty-state__desc">Попробуйте изменить параметры поиска или сбросить фильтры</div>
        <button class="btn btn--primary" onclick="resetFilters()">Сбросить фильтры</button>
      </div>`;
    return;
  }

  grid.innerHTML = data.map(opp => renderOppCard(opp)).join('');
}

function renderOppCard(opp) {
  const fav = isFav(opp.id);
  const salary = opp.salaryMin
    ? `${(opp.salaryMin/1000).toFixed(0)}–${(opp.salaryMax/1000).toFixed(0)}к ₽/мес`
    : opp.prize ? opp.prize : 'Стажировка';

  const tags = opp.tags.slice(0, 4).map(t =>
    `<span class="tag tag--tech">${t}</span>`
  ).join('');

  const deadline = opp.eventDate
    ? formatDate(opp.eventDate)
    : opp.deadline ? `До ${formatDate(opp.deadline)}` : '';

  const typeClass = `opp-card__type--${opp.type}`;
  const typeLabel = TYPE_LABELS[opp.type] || opp.type;
  const formatLabel = FORMAT_LABELS[opp.format] || opp.format;
  const gradeLabel = GRADE_LABELS[opp.grade] || opp.grade;

  return `
    <div class="opp-card ${fav ? 'is-fav' : ''}" onclick="openVacancyCard(${opp.id})">
      <div class="opp-card__header">
        <div class="opp-card__logo">${opp.logoLetter || opp.company[0]}</div>
        <div class="opp-card__info">
          <div class="opp-card__type ${typeClass}">${typeLabel}</div>
          <div class="opp-card__title" title="${escapeHtml(opp.title)}">${escapeHtml(opp.title)}</div>
          <div class="opp-card__company">${escapeHtml(opp.company)}</div>
        </div>
        <button class="opp-card__fav-btn ${fav ? 'active' : ''}"
                onclick="event.stopPropagation(); cardToggleFav(this, ${opp.id})"
                title="В избранное">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="opp-card__tags">
        ${tags}
        <span class="tag tag--grade">${gradeLabel}</span>
        <span class="tag tag--format">${formatLabel}</span>
      </div>
      <div class="opp-card__meta">
        <span class="opp-card__meta-item">${escapeHtml(opp.cityLabel)}</span>
        <span class="opp-card__meta-item">${opp.views}</span>
      </div>
      <div class="opp-card__footer">
        <span class="opp-card__salary">${salary}</span>
        <span class="opp-card__deadline">${deadline}</span>
      </div>
    </div>`;
}

function cardToggleFav(btn, id) {
  const nowFav = toggleFav(id);
  btn.classList.toggle('active', nowFav);
  btn.querySelector('svg').setAttribute('fill', nowFav ? 'currentColor' : 'none');
  const card = btn.closest('.opp-card');
  if (card) card.classList.toggle('is-fav', nowFav);
  refreshMarkerFav(id);

  if (filterState.favOnly) applyFilters();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return String(str).replace(/'/g, "\\'");
}
