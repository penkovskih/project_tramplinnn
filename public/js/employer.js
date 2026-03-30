/**
 * ТРАМПЛИН — EMPLOYER.JS
 * Logic for employer dashboard
 */

// ─── Mock Data ────────────────────────────────────────────────
const employerVacancies = [
  { id: 1, title: 'Python-разработчик (стажёр)', grade: 'intern', format: 'hybrid', responses: 234, views: 2050, status: 'active', created: '2026-03-10', deadline: '2026-04-15' },
  { id: 2, title: 'ML Engineer (стажёр)', grade: 'intern', format: 'hybrid', responses: 445, views: 3100, status: 'active', created: '2026-03-14', deadline: '2026-04-20' },
  { id: 3, title: 'DevOps (Junior)', grade: 'junior', format: 'office', responses: 87, views: 940, status: 'moderation', created: '2026-03-01', deadline: '2026-04-10' },
  { id: 4, title: 'Data Engineer', grade: 'middle', format: 'remote', responses: 34, views: 510, status: 'draft', created: '2026-03-20', deadline: '' },
  { id: 5, title: 'Frontend Dev (Junior)', grade: 'junior', format: 'hybrid', responses: 120, views: 1800, status: 'closed', created: '2026-01-15', deadline: '2026-02-28' },
];

const responses = [
  { id: 1, name: 'Алексей Иванов', initials: 'АИ', university: 'МГТУ', vacancyId: 1, vacTitle: 'Python-разработчик (стажёр)', skills: ['Python', 'FastAPI', 'Git'], date: '2026-03-22', status: 'new', github: 'github.com/alexey-ivanov', grade: 'Junior' },
  { id: 2, name: 'Мария Соколова', initials: 'МС', university: 'НИУ ВШЭ', vacancyId: 1, vacTitle: 'Python-разработчик (стажёр)', skills: ['Python', 'ML', 'TensorFlow', 'SQL'], date: '2026-03-21', status: 'review', github: 'github.com/maria-sokolova', grade: 'Intern' },
  { id: 3, name: 'Дмитрий Козлов', initials: 'ДК', university: 'МФТИ', vacancyId: 2, vacTitle: 'ML Engineer (стажёр)', skills: ['Python', 'PyTorch', 'Deep Learning'], date: '2026-03-20', status: 'invited', github: 'github.com/d-kozlov', grade: 'Intern' },
  { id: 4, name: 'Анна Петрова', initials: 'АП', university: 'МГУ', vacancyId: 2, vacTitle: 'ML Engineer (стажёр)', skills: ['Python', 'TensorFlow', 'Pandas'], date: '2026-03-19', status: 'new', github: 'github.com/anna-petrova', grade: 'Intern' },
  { id: 5, name: 'Кирилл Новиков', initials: 'КН', university: 'ИТМО', vacancyId: 3, vacTitle: 'DevOps (Junior)', skills: ['Docker', 'Kubernetes', 'Linux', 'Python'], date: '2026-03-18', status: 'rejected', github: 'github.com/k-novikov', grade: 'Junior' },
  { id: 6, name: 'Елена Смирнова', initials: 'ЕС', university: 'МГТУ', vacancyId: 3, vacTitle: 'DevOps (Junior)', skills: ['Docker', 'CI/CD', 'Git'], date: '2026-03-17', status: 'reserve', github: '', grade: 'Junior' },
  { id: 7, name: 'Павел Орлов', initials: 'ПО', university: 'МГТУ', vacancyId: 1, vacTitle: 'Python-разработчик (стажёр)', skills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'], date: '2026-03-16', status: 'new', github: 'github.com/pavel-orlov', grade: 'Junior' },
  { id: 8, name: 'Юлия Морозова', initials: 'ЮМ', university: 'РУДН', vacancyId: 2, vacTitle: 'ML Engineer (стажёр)', skills: ['Python', 'Scikit-learn', 'SQL'], date: '2026-03-15', status: 'review', github: '', grade: 'Intern' },
];

let createTagsSelected = [];
let filteredResponses = [...responses];
let filteredVacancies = [...employerVacancies];

const VAC_STATUS = {
  active: { label: 'Акт.',           cls: 'badge--active' },
  moderation: { label: 'На модерации', cls: 'badge--moderation' },
  draft:  { label: 'Черновик',      cls: 'badge--draft'  },
  closed: { label: 'Закрыта',       cls: 'badge--closed' },
};

const RESP_STATUS = {
  new:      { label: 'Новый',           cls: 'badge--new'      },
  review:   { label: 'На рассмотрении', cls: 'badge--pending'  },
  invited:  { label: 'Приглашён',          cls: 'badge--approved' },
  rejected: { label: 'Отказ',           cls: 'badge--rejected' },
  reserve:  { label: 'Резерв',          cls: 'badge--reserve'  },
};

const FORMAT_L = { office: 'Офис', remote: 'Удалённо', hybrid: 'Гибрид' };
const GRADE_L  = { intern: 'Intern', junior: 'Junior', middle: 'Middle' };

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  renderOverviewVacancies();
  renderRecentResponses();
  renderVacanciesTable(employerVacancies);
  renderResponses(responses);
  initCreateTagPool();
  initSidebar();

  // Application type change
  document.getElementById('vAppType')?.addEventListener('change', function() {
    document.getElementById('vEmailGroup').style.display = this.value === 'email' ? '' : 'none';
    document.getElementById('vUrlGroup').style.display   = this.value === 'external' ? '' : 'none';
  });
});

// ─── TAB NAVIGATION ──────────────────────────────────────────
function showTab(tabId, linkEl) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
  document.getElementById('tab-' + tabId)?.classList.remove('hidden');
  document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  if (window.innerWidth <= 768) closeSidebar();
}
function showTabById(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
  document.getElementById('tab-' + tabId)?.classList.remove('hidden');

  if (window.innerWidth <= 768) closeSidebar();
}

function initSidebar() {
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) closeSidebar();
  });
}

function toggleSidebar(force) {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (!sidebar || !overlay) return;

  const shouldOpen = typeof force === 'boolean'
    ? force
    : !sidebar.classList.contains('open');

  sidebar.classList.toggle('open', shouldOpen);
  overlay.classList.toggle('open', shouldOpen);
  document.body.classList.toggle('dashboard-sidebar-open', shouldOpen);
}

function closeSidebar() {
  toggleSidebar(false);
}

// ─── OVERVIEW ────────────────────────────────────────────────
function renderOverviewVacancies() {
  const tbody = document.getElementById('overviewVacanciesTable');
  if (!tbody) return;
  const active = employerVacancies.filter(v => v.status === 'active').slice(0, 4);
  tbody.innerHTML = active.map(v => {
    const s = VAC_STATUS[v.status];
    return `<tr>
      <td><strong>${esc(v.title)}</strong></td>
      <td>${v.responses}</td>
      <td>${v.views}</td>
      <td><span class="badge ${s.cls}">${s.label}</span></td>
      <td class="table-actions">
        <button class="icon-btn" onclick="editVacancy(${v.id})" title="Редактировать"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5L13.5 4.5L5 13L2 14L3 11Z"/></svg></button>
        <button class="icon-btn" onclick="openResponsesFor(${v.id})" title="Отклики"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="1" y="3" width="14" height="10" rx="1.5"/><path d="M1 5.5L8 9.5L15 5.5"/></svg></button>
      </td>
    </tr>`;
  }).join('');
}

function renderRecentResponses() {
  const cont = document.getElementById('recentResponses');
  if (!cont) return;
  const recent = responses.filter(r => r.status === 'new').slice(0, 4);
  if (recent.length === 0) {
    cont.innerHTML = '<div class="empty-state" style="padding:30px"><div class="empty-state__icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3H10l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></div><div class="empty-state__title">Новых откликов нет</div></div>';
    return;
  }
  cont.innerHTML = `<div style="display:flex;flex-direction:column;gap:10px;">` +
    recent.map(r => responseCardHtml(r, true)).join('') + `</div>`;
}

// ─── VACANCIES TABLE ─────────────────────────────────────────
function renderVacanciesTable(data) {
  const tbody = document.getElementById('vacanciesTable');
  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--c-text-3);">Нет вакансий</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(v => {
    const s = VAC_STATUS[v.status];
    const canCycle = v.status !== 'closed' && v.status !== 'moderation';
    return `<tr>
      <td>
        <strong>${esc(v.title)}</strong>
        <div style="font-size:.78rem;color:var(--c-text-3);margin-top:2px;">Создана: ${formatDate(v.created)}</div>
      </td>
      <td>${GRADE_L[v.grade] || v.grade}</td>
      <td>${FORMAT_L[v.format] || v.format}</td>
      <td>
        <strong>${v.responses}</strong>
        <span style="color:var(--c-text-3);font-size:.8rem;"> откл.</span>
      </td>
      <td>
        <button class="status-toggle badge ${s.cls}" ${canCycle ? `onclick="cycleVacancyStatus(${v.id})"` : 'disabled'}
          title="${canCycle ? 'Нажмите для смены статуса' : (v.status === 'moderation' ? 'Ожидает проверки куратором' : '')}">${s.label}</button>
      </td>
      <td class="table-actions">
        <button class="icon-btn" onclick="editVacancy(${v.id})" title="Редактировать"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5L13.5 4.5L5 13L2 14L3 11Z"/></svg></button>
        <button class="icon-btn" onclick="previewVacancy(${v.id})" title="Просмотр"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/><circle cx="8" cy="8" r="2"/></svg></button>
        <button class="icon-btn" onclick="openResponsesFor(${v.id})" title="Отклики"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="1" y="3" width="14" height="10" rx="1.5"/><path d="M1 5.5L8 9.5L15 5.5"/></svg></button>
        <button class="icon-btn icon-btn--danger" onclick="deleteVacancy(${v.id})" title="Удалить"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,5 13,5"/><path d="M5 5V3.5A1.5 1.5 0 0 1 6.5 2h3A1.5 1.5 0 0 1 11 3.5V5"/><rect x="3" y="5" width="10" height="8" rx="1"/></svg></button>
      </td>
    </tr>`;
  }).join('');
}

function filterVacancies(query) {
  const q = query.toLowerCase();
  filteredVacancies = employerVacancies.filter(v =>
    v.title.toLowerCase().includes(q)
  );
  renderVacanciesTable(filteredVacancies);
}

function filterVacanciesByStatus(status) {
  filteredVacancies = status === 'all'
    ? employerVacancies
    : employerVacancies.filter(v => v.status === status);
  renderVacanciesTable(filteredVacancies);
}

// Цикл статусов: active → draft → moderation (→ заблокировано до ответа куратора)
const STATUS_CYCLE = { active: 'draft', draft: 'moderation' };

function cycleVacancyStatus(id) {
  const v = employerVacancies.find(v => v.id === id);
  if (!v || v.status === 'closed' || v.status === 'moderation') return;
  const next = STATUS_CYCLE[v.status];
  if (!next) return;
  v.status = next;
  if (next === 'moderation') {
    showToast(`«${v.title}» отправлена на модерацию`, 'info');
  } else {
    showToast(`Статус изменён → ${VAC_STATUS[next].label}`, 'success');
  }
  renderVacanciesTable(filteredVacancies);
  renderOverviewVacancies();
}

function changeVacancyStatus(id, status) {
  const v = employerVacancies.find(v => v.id === id);
  if (v) {
    v.status = status;
    showToast(`Статус изменён → ${VAC_STATUS[status].label}`, 'success');
    renderOverviewVacancies();
  }
}

function editVacancy(id) {
  showToast('Редактирование вакансии (в разработке)', 'info');
}

function previewVacancy(id) {
  const v = employerVacancies.find(v => v.id === id);
  if (v) showToast(`Просмотр: ${v.title}`, 'info');
}

function deleteVacancy(id) {
  if (!confirm('Удалить вакансию? Это действие нельзя отменить.')) return;
  const idx = employerVacancies.findIndex(v => v.id === id);
  if (idx !== -1) employerVacancies.splice(idx, 1);
  filterVacanciesByStatus('all');
  showToast('Вакансия удалена', 'info');
}

function openResponsesFor(vacId) {
  showTabById('responses');
  const sel = document.getElementById('respVacFilter');
  if (sel) sel.value = String(vacId);
  filterResponsesByVac(String(vacId));
}

// ─── RESPONSES ────────────────────────────────────────────────
function renderResponses(data) {
  const cont = document.getElementById('responsesList');
  if (!cont) return;

  if (data.length === 0) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-state__icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3H10l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></div><div class="empty-state__title">Откликов не найдено</div></div>`;
    return;
  }
  cont.innerHTML = data.map(r => responseCardHtml(r, false)).join('');
  updateResponseBadge();
}

function responseCardHtml(r, compact) {
  const s = RESP_STATUS[r.status] || { label: r.status, cls: 'badge--pending' };
  return `
    <div class="mod-card" id="resp-${r.id}">
      <div class="contact-card__avatar" style="width:48px;height:48px;border-radius:50%;background:var(--c-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;">${r.initials}</div>
      <div class="mod-card__content">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <strong style="font-size:1rem;">${esc(r.name)}</strong>
          <span class="badge ${s.cls}">${s.label}</span>
        </div>
        <div style="font-size:.82rem;color:var(--c-text-3);margin:3px 0 8px;">
          ${esc(r.university)} · ${esc(r.grade)} · ${esc(r.vacTitle)} · ${formatDate(r.date)}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
          ${r.skills.map(s => `<span class="tag tag--tech">${s}</span>`).join('')}
        </div>
        ${r.github ? `<a href="https://${r.github}" target="_blank" rel="noopener" style="font-size:.82rem;color:var(--c-primary);">${r.github}</a>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;min-width:140px;align-items:flex-end;">
        ${compact ? '' : `
          <select class="status-select" onchange="changeResponseStatus(${r.id}, this.value)" style="width:100%;text-align:center;">
            <option value="new"      ${r.status==='new'      ? 'selected':''}>Новый</option>
            <option value="review"   ${r.status==='review'   ? 'selected':''}>Рассматривается</option>
            <option value="invited"  ${r.status==='invited'  ? 'selected':''}>Приглашён</option>
            <option value="reserve"  ${r.status==='reserve'  ? 'selected':''}>Резерв</option>
            <option value="rejected" ${r.status==='rejected' ? 'selected':''}>Отказ</option>
          </select>
          <button class="btn btn--primary btn--sm" onclick="viewProfile(${r.id})">Смотреть профиль</button>
          <button class="btn btn--ghost btn--sm" onclick="sendMessage(${r.id})">Написать</button>
        `}
      </div>
    </div>`;
}

function changeResponseStatus(id, status) {
  const r = responses.find(r => r.id === id);
  if (!r) return;
  r.status = status;
  const s = RESP_STATUS[status];
  showToast(`${r.name}: статус → ${s.label}`, 'success');
  updateResponseBadge();
}

function updateResponseBadge() {
  const newCount = responses.filter(r => r.status === 'new').length;
  const badge = document.getElementById('responseBadge');
  if (badge) badge.textContent = newCount;
}

function filterResponses(query) {
  const q = query.toLowerCase();
  const statusFilter = document.getElementById('respStatusFilter')?.value || 'all';
  const vacFilter = document.getElementById('respVacFilter')?.value || 'all';
  filteredResponses = responses.filter(r => {
    const matchQ = !q || r.name.toLowerCase().includes(q) || r.vacTitle.toLowerCase().includes(q);
    const matchS = statusFilter === 'all' || r.status === statusFilter;
    const matchV = vacFilter === 'all' || String(r.vacancyId) === vacFilter;
    return matchQ && matchS && matchV;
  });
  renderResponses(filteredResponses);
}

function filterResponsesByStatus(status) { filterResponses(document.querySelector('#tab-responses .filter-input')?.value || ''); }
function filterResponsesByVac(vacId) { filterResponses(document.querySelector('#tab-responses .filter-input')?.value || ''); }

function viewProfile(id) {
  const r = responses.find(r => r.id === id);
  if (!r) return;
  const s = RESP_STATUS[r.status] || { label: r.status, cls: 'badge--pending' };
  const cont = document.getElementById('profileModalContent');
  if (!cont) return;
  cont.innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;">
      <div style="width:64px;height:64px;border-radius:50%;background:var(--c-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.3rem;flex-shrink:0;">${r.initials}</div>
      <div>
        <h2 style="margin:0 0 4px;font-size:1.2rem;">${esc(r.name)}</h2>
        <div style="font-size:.85rem;color:var(--c-text-3);">${esc(r.university)} · ${esc(r.grade)}</div>
        <span class="badge ${s.cls}" style="margin-top:6px;">${s.label}</span>
      </div>
    </div>
    <div style="margin-bottom:16px;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:8px;">Вакансия</div>
      <div style="font-size:.85rem;color:var(--c-text-2);">${esc(r.vacTitle)}</div>
      <div style="font-size:.78rem;color:var(--c-text-3);margin-top:2px;">Дата отклика: ${formatDate(r.date)}</div>
    </div>
    <div style="margin-bottom:16px;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:8px;">Навыки</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${r.skills.map(sk => `<span class="tag tag--tech">${esc(sk)}</span>`).join('')}
      </div>
    </div>
    ${r.github ? `
    <div style="margin-bottom:16px;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:8px;">GitHub</div>
      <a href="https://${esc(r.github)}" target="_blank" rel="noopener" style="color:var(--c-primary);font-size:.85rem;">${esc(r.github)}</a>
    </div>` : ''}
    <div style="margin-bottom:16px;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:8px;">Изменить статус</div>
      <select class="status-select" onchange="changeResponseStatus(${r.id}, this.value);viewProfile(${r.id})" style="width:100%;">
        <option value="new" ${r.status==='new'?'selected':''}>Новый</option>
        <option value="review" ${r.status==='review'?'selected':''}>Рассматривается</option>
        <option value="invited" ${r.status==='invited'?'selected':''}>Приглашён</option>
        <option value="reserve" ${r.status==='reserve'?'selected':''}>Резерв</option>
        <option value="rejected" ${r.status==='rejected'?'selected':''}>Отказ</option>
      </select>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;">
      <button class="btn btn--primary btn--sm" onclick="sendMessage(${r.id})">Написать кандидату</button>
      <button class="btn btn--ghost btn--sm" onclick="closeModal('modalProfile')">Закрыть</button>
    </div>
  `;
  openModal('modalProfile');
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}
function closeModalOutside(e, id) {
  if (e.target === e.currentTarget) closeModal(id);
}
function sendMessage(id) {
  showToast('Мессенджер (в разработке)', 'info');
}

// ─── CREATE VACANCY ──────────────────────────────────────────
const ALL_TECH_TAGS_LOCAL = ['Python','JavaScript','TypeScript','React','Vue.js','Angular',
  'Node.js','Django','FastAPI','Flask','Spring Boot','Go','Java','Kotlin','C++','C#','Swift',
  'SQL','PostgreSQL','MySQL','MongoDB','Redis','Docker','Kubernetes','CI/CD','Git','Linux',
  'Machine Learning','TensorFlow','PyTorch','Pandas','NumPy','Figma','HTML','CSS','REST API'];

function initCreateTagPool() {
  renderCreateTagPool('');
}

function searchCreateTags() {
  const q = document.getElementById('createVacTag')?.value || '';
  renderCreateTagPool(q);
}

function renderCreateTagPool(query) {
  const pool = document.getElementById('createTagPool');
  if (!pool) return;
  const filtered = query
    ? ALL_TECH_TAGS_LOCAL.filter(t => t.toLowerCase().includes(query.toLowerCase()))
    : ALL_TECH_TAGS_LOCAL;
  pool.innerHTML = filtered.slice(0, 40).map(t => `
    <button type="button"
            class="chip chip--stack ${createTagsSelected.includes(t) ? 'chip--active' : ''}"
            onclick="toggleCreateTag('${t}')">${t}</button>
  `).join('');
}

function toggleCreateTag(tag) {
  const idx = createTagsSelected.indexOf(tag);
  if (idx === -1) createTagsSelected.push(tag);
  else createTagsSelected.splice(idx, 1);
  renderCreateTagPool(document.getElementById('createVacTag')?.value || '');
  renderSelectedTags();
}

function renderSelectedTags() {
  const el = document.getElementById('selectedTagsDisplay');
  if (!el) return;
  el.innerHTML = createTagsSelected.map(t =>
    `<span class="tag tag--tech">${t} <button type="button" onclick="toggleCreateTag('${t}')" style="background:none;border:none;cursor:pointer;color:inherit;margin-left:2px;">×</button></span>`
  ).join('');
}

function selectType(btn) {
  btn.closest('.chip-group').querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
  btn.classList.add('chip--active');
}

function submitVacancy(e) {
  e.preventDefault();
  const title = document.getElementById('vTitle')?.value || 'Новая вакансия';
  employerVacancies.push({
    id: Date.now(), title: title,
    grade: document.getElementById('vGrade')?.value || 'junior',
    format: document.getElementById('vFormat')?.value || 'hybrid',
    responses: 0, views: 0, status: 'moderation',
    created: new Date().toISOString().slice(0,10), deadline: document.getElementById('vDeadline')?.value || ''
  });
  filteredVacancies = [...employerVacancies];
  renderVacanciesTable(filteredVacancies);
  renderOverviewVacancies();
  showToast('Вакансия отправлена на модерацию куратору', 'success', 4000);
  showTabById('vacancies');
}

function saveAsDraft() {
  showToast('Черновик сохранён', 'info');
}

// ─── COMPANY PROFILE ─────────────────────────────────────────
function saveCompanyProfile() {
  showToast('Профиль компании сохранён', 'success');
}

function removeCompanyTag(btn) {
  btn.closest('.tag-manage-item').remove();
}

// ─── UTILS ───────────────────────────────────────────────────
function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function formatDate(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('ru-RU', { day:'numeric', month:'long' });
}

