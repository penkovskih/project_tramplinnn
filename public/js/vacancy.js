/**
 * ТРАМПЛИН — VACANCY.JS
 * Detail page for a single vacancy/internship/event
 * Reads `?id=N` from the URL, looks up OPPORTUNITIES array from data.js
 */

const TYPE_L  = { vacancy:'Вакансия', internship:'Стажировка', event:'Мероприятие', hackathon:'Хакатон' };
const GRADE_L = { intern:'Intern', junior:'Junior', middle:'Middle', senior:'Senior', lead:'Lead' };
const FORMAT_L = { office:'Офис', remote:'Удалённо', hybrid:'Гибрид' };

let currentOpp = null;

// ─── AUTH GUARD ───────────────────────────────────────────────
function isLoggedIn() {
  // In a real app this would check a session token/cookie.
  // For this demo: check localStorage flag set after "login".
  return !!localStorage.getItem('tramplin_auth');
}
function requireAuth(callback) {
  if (isLoggedIn()) {
    callback();
  } else {
    openModal('modalAuth');
    showToast('Войдите в систему, чтобы продолжить', 'info', 3000);
  }
}

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id'), 10);

  if (!id || !window.OPPORTUNITIES) {
    showNotFound(); return;
  }

  const opp = OPPORTUNITIES.find(o => o.id === id);
  if (!opp) { showNotFound(); return; }

  currentOpp = opp;
  renderVacancy(opp);
  renderRelated(opp);
  updateFavBtn();
});

// ─── RENDER VACANCY ───────────────────────────────────────────
function renderVacancy(opp) {
  document.title = `${opp.title} — ${opp.company} | Трамплин`;

  // breadcrumb
  setText('breadType', TYPE_L[opp.type] || opp.type);
  setText('breadTitle', opp.title);

  // hero
  setText('vLogo',    opp.logoLetter || opp.company[0]);
  setText('vCompany', opp.company);
  setText('vCity',    opp.cityLabel || opp.city);
  setText('vTitle',   opp.title);
  if (opp.isVerified) unhide('vVerifiedBadge');

  // meta chips
  const metaItems = [
    { text: TYPE_L[opp.type]   || opp.type   },
    opp.grade  ? { text: GRADE_L[opp.grade]  || opp.grade  } : null,
    opp.format ? { text: FORMAT_L[opp.format]|| opp.format } : null,
    opp.deadline ? { text: `Дедлайн: ${formatDate(opp.deadline)}` } : null,
  ].filter(Boolean);
  document.getElementById('vMeta').innerHTML = metaItems.map(m =>
    `<span class="meta-chip">${esc(m.text)}</span>`
  ).join('');

  // salary
  if (opp.salaryMin || opp.salaryMax) {
    let s = '';
    if (opp.salaryMin && opp.salaryMax) s = `${fmt(opp.salaryMin)} — ${fmt(opp.salaryMax)} ₽`;
    else if (opp.salaryMin) s = `от ${fmt(opp.salaryMin)} ₽`;
    else s = `до ${fmt(opp.salaryMax)} ₽`;
    setText('vSalaryText', s);
  } else {
    hide('vSalaryBlock');
  }

  // description
  setText('vDesc', opp.fullDescription || opp.description);

  // required skills
  if (opp.requiredSkills?.length) {
    document.getElementById('vRequired').innerHTML = opp.requiredSkills.map(s => `<li>${esc(s)}</li>`).join('');
  } else { hide('vRequiredBlock'); }

  // preferred skills
  if (opp.preferredSkills?.length) {
    document.getElementById('vPreferred').innerHTML = opp.preferredSkills.map(s => `<li>${esc(s)}</li>`).join('');
  } else { hide('vPreferredBlock'); }

  // offer (mock)
  const offers = [
    'Работа в команде профессионалов',
    opp.format === 'remote' ? 'Полностью удалённая работа' : null,
    opp.format === 'hybrid' ? 'Гибридный формат' : null,
    opp.relocation ? 'Помощь с релокацией' : null,
    opp.salaryMin ? `Зарплата от ${fmt(opp.salaryMin)} ₽` : null,
    'ДМС и корпоративные льготы',
    'Возможности для роста и обучения',
  ].filter(Boolean);
  document.getElementById('vOffer').innerHTML = offers.map(s => `<li>${esc(s)}</li>`).join('');

  // tags
  document.getElementById('vTags').innerHTML = (opp.tags || []).map(t =>
    `<span class="tag tag--tech">${esc(t)}</span>`
  ).join('');

  // extra info
  const extra = [
    opp.experience   ? ['Опыт',              opp.experience              ] : null,
    opp.education    ? ['Образование',        opp.education               ] : null,
    opp.cityLabel    ? ['Город',              opp.cityLabel               ] : null,
    opp.address      ? ['Адрес',              opp.address                 ] : null,
    opp.deadline     ? ['Дедлайн',            formatDate(opp.deadline)    ] : null,
    opp.published    ? ['Опубликовано',        formatDate(opp.published)   ] : null,
    opp.testTask     ? ['Тестовое задание',    'Предусмотрено'             ] : null,
  ].filter(Boolean);
  document.getElementById('vExtra').innerHTML = extra.map(([k, v]) =>
    `<li><span>${k}:</span><strong>${esc(v)}</strong></li>`
  ).join('');

  // apply button meta
  let applyMeta = `${opp.views || 0} просмотров`;
  if (opp.applications) applyMeta += ` · ${opp.applications} откликов`;
  setText('applyMeta', applyMeta);

  // configure apply button (with auth guard)
  const applyBtn = document.getElementById('applyBtn');
  if (opp.applicationType === 'external' && opp.applicationUrl) {
    applyBtn.onclick = () => requireAuth(() => window.open(opp.applicationUrl, '_blank', 'noopener'));
    applyBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:5px;vertical-align:middle"><path d="M6 2H2C1.4 2 1 2.4 1 3V12C1 12.6 1.4 13 2 13H11C11.6 13 12 12.6 12 12V8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M8 1H13V6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><line x1="13" y1="1" x2="6" y2="8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>Перейти на сайт`;
  } else if (opp.applicationType === 'email' && opp.contactEmail) {
    applyBtn.onclick = () => requireAuth(() => { window.location.href = `mailto:${opp.contactEmail}`; });
    applyBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:5px;vertical-align:middle"><rect x="1" y="2.5" width="12" height="9" rx="1.5" stroke="currentColor" stroke-width="1.3"/><path d="M1 4.5L7 8L13 4.5" stroke="currentColor" stroke-width="1.3"/></svg>Написать HR`;
  } else {
    applyBtn.onclick = () => requireAuth(() => applyOnPlatform());
  }

  // sidebar company info
  setText('sCompanyLogo', opp.logoLetter || opp.company[0]);
  setText('sCompanyName', opp.company);
  setText('sCompanyMeta', opp.isVerified ? 'Верифицированная компания' : 'Компания');
  document.getElementById('sCompanyInfo').innerHTML = [
    opp.cityLabel ? `<li><span>Город:</span><span>${esc(opp.cityLabel)}</span></li>` : '',
    opp.applicationUrl ? `<li><span>Сайт:</span><a href="https://${opp.applicationUrl.replace(/^https?:\/\//,'')}" target="_blank" rel="noopener" style="color:var(--c-primary);">Открыть</a></li>` : '',
    opp.contactEmail   ? `<li><span>Email:</span><a href="mailto:${esc(opp.contactEmail)}" style="color:var(--c-primary);">${esc(opp.contactEmail)}</a></li>` : '',
  ].join('');

  // stats
  document.getElementById('vStats').innerHTML = `
    <li><span>Просмотров</span><strong>${opp.views || 0}</strong></li>
    <li><span>Откликов</span><strong>${opp.applications || 0}</strong></li>
  `;
}

// ─── RELATED VACANCIES ────────────────────────────────────────
function renderRelated(opp) {
  const related = (OPPORTUNITIES || [])
    .filter(o => o.id !== opp.id && (o.type === opp.type || o.tags?.some(t => opp.tags?.includes(t))))
    .slice(0, 4);

  const cont = document.getElementById('relatedList');
  if (!cont) return;

  if (related.length === 0) {
    hide('relatedCard'); return;
  }

  cont.innerHTML = related.map(o => `
    <div class="related-card" onclick="goToVacancy(${o.id})">
      <div class="related-card__logo">${(o.logoLetter || o.company[0])}</div>
      <div>
        <div class="related-card__title">${esc(o.title)}</div>
        <div class="related-card__meta">${esc(o.company)} · ${TYPE_L[o.type] || o.type}</div>
      </div>
    </div>
  `).join('');
}

// ─── ACTIONS ─────────────────────────────────────────────────
function applyOnPlatform() {
  showToast('Отклик отправлен! Ждите ответа работодателя.', 'success', 4000);
  const btn = document.getElementById('applyBtn');
  btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" style="margin-right:5px;vertical-align:middle"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 8L7.2 9.8L10.5 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Отклик отправлен`;
  btn.disabled = true;
}

function toggleFav() {
  if (!currentOpp) return;
  requireAuth(() => {
    if (typeof toggleFav_data === 'function') {
      toggleFav_data(currentOpp.id);
    } else if (window.Storage) {
      const favs = Storage.get('favourites', []);
      const idx = favs.indexOf(currentOpp.id);
      if (idx === -1) { favs.push(currentOpp.id); showToast('Добавлено в избранное', 'success'); }
      else { favs.splice(idx, 1); showToast('Удалено из избранного', 'info'); }
      Storage.set('favourites', favs);
    }
    updateFavBtn();
  });
}

function updateFavBtn() {
  if (!currentOpp) return;
  const favs = window.Storage ? Storage.get('favourites', []) : [];
  const btn  = document.getElementById('favBtn');
  if (!btn) return;
  const isFaved = favs.includes(currentOpp.id);
  const heartSVG = `<svg width="14" height="14" viewBox="0 0 14 14" fill="${isFaved ? 'currentColor' : 'none'}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:5px;vertical-align:middle"><path d="M7 12C7 12 1.5 8 1.5 4.5C1.5 2.8 2.8 1.5 4.5 1.5C5.5 1.5 6.4 2 7 2.8C7.6 2 8.5 1.5 9.5 1.5C11.2 1.5 12.5 2.8 12.5 4.5C12.5 8 7 12 7 12Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  btn.innerHTML  = `${heartSVG}${isFaved ? 'В избранном' : 'В избранное'}`;
  btn.className  = isFaved ? 'btn btn--primary' : 'btn btn--ghost';
}

function shareVacancy() {
  const url = window.location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url)
      .then(() => showToast('Ссылка скопирована', 'success'))
      .catch(() => promptShare(url));
  } else {
    promptShare(url);
  }
}
function promptShare(url) {
  prompt('Скопируйте ссылку:', url);
}

function goToVacancy(id) {
  window.location.href = `vacancy.html?id=${id}`;
}

// ─── NOT FOUND ────────────────────────────────────────────────
function showNotFound() {
  hide('vacancyContent');
  unhide('notFound');
}

// ─── AUTH MODALS (stubs) ──────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

// ─── UTILS ───────────────────────────────────────────────────
function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
function hide(id) {
  document.getElementById(id)?.classList.add('hidden');
}
function unhide(id) {
  document.getElementById(id)?.classList.remove('hidden');
}
function fmt(n) {
  return Number(n).toLocaleString('ru-RU');
}
function formatDate(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('ru-RU', { day:'numeric', month:'long', year:'numeric' });
}

