/**
 * ТРАМПЛИН — CURATOR.JS
 * Logic for curator/admin dashboard
 */

// ─── Mock Data ────────────────────────────────────────────────
const pendingVacancies = [
  { id: 101, type: 'vacancy', title: 'Frontend-разработчик', company: 'Digital Hub', grade: 'junior',
    format: 'hybrid', tags: ['JavaScript','React','CSS'], city: 'Москва', salary: '70 000 — 100 000 ₽',
    submitted: '2026-03-25', description: 'Разработка клиентской части современного SaaS-продукта.', status: 'pending' },
  { id: 102, type: 'internship', title: 'Go-стажёр в платёжной команде', company: 'PayCore',  grade: 'intern',
    format: 'office', tags: ['Go','PostgreSQL','Docker'],  city: 'Санкт-Петербург', salary: '40 000 ₽',
    submitted: '2026-03-24', description: 'Плата за удовольствие писать на Go в финтех-стартапе.', status: 'pending' },
  { id: 103, type: 'event', title: 'Хакатон «DevFest 2026»', company: 'Google',  grade: '',
    format: 'office', tags: ['Hackathon','AI','Cloud'],    city: 'Онлайн', salary: 'Призовой фонд 500 000 ₽',
    submitted: '2026-03-23', description: 'Двухдневный хакатон от Google DevFest.', status: 'pending' },
  { id: 104, type: 'vacancy', title: 'Data Scientist', company: 'Аналитика.рф', grade: 'middle',
    format: 'remote', tags: ['Python','SQL','Tableau'], city: 'Удалённо', salary: '120 000 — 160 000 ₽',
    submitted: '2026-03-22', description: 'Построение аналитических моделей для ритейл-клиентов.', status: 'approved' },
];

const companyQueue = [
  { id: 201, name: 'Digital Hub',     inn: '7743013927', website: 'digitalhub.ru', city: 'Москва',        contacts: 'hr@digitalhub.ru',  status: 'pending',  docs: true,  registered: '2026-03-20', initials: 'DH' },
  { id: 202, name: 'PayCore',         inn: '7840390215', website: 'paycore.io',    city: 'СПб',           contacts: 'jobs@paycore.io',  status: 'pending',  docs: false, registered: '2026-03-19', initials: 'PC' },
  { id: 203, name: 'Аналитика.рф',   inn: '5004025816', website: 'analitika.rf',  city: 'Удалённо',      contacts: 'hi@analitika.rf',  status: 'verified', docs: true,  registered: '2026-02-01', initials: 'АР' },
  { id: 204, name: 'RetailTech',      inn: '6670391054', website: 'retailtech.ru', city: 'Екатеринбург',  contacts: 'hr@retailtech.ru', status: 'rejected', docs: true,  registered: '2026-01-15', initials: 'RT' },
];

const usersData = [
  { id: 1, name: 'Алексей Иванов',   role: 'student',  email: 'alexey@example.com',   status: 'active',  registered: '2025-09-01' },
  { id: 2, name: 'Мария Соколова',   role: 'student',  email: 'maria@example.com',    status: 'active',  registered: '2025-09-15' },
  { id: 3, name: 'Дмитрий Козлов',   role: 'employer', email: 'hr@digitalhub.ru',     status: 'active',  registered: '2026-03-20' },
  { id: 4, name: 'Анна Петрова',     role: 'student',  email: 'anna@example.com',     status: 'blocked', registered: '2025-10-02' },
  { id: 5, name: 'Кирилл Новиков',   role: 'curator',  email: 'curator@tramplin.ru',  status: 'active',  registered: '2025-08-01' },
  { id: 6, name: 'Елена Смирнова',   role: 'student',  email: 'elena@example.com',    status: 'active',  registered: '2025-11-20' },
  { id: 7, name: 'Павел Орлов',      role: 'employer', email: 'hr@paycore.io',         status: 'active',  registered: '2026-03-19' },
  { id: 8, name: 'Юлия Морозова',    role: 'student',  email: 'yulia@example.com',    status: 'active',  registered: '2026-01-10' },
];

const tagCategories = [
  { key: 'languages',  label: 'Языки программирования',  tags: ['Python','JavaScript','TypeScript','Java','Go','Rust','C++','C#','Swift','Kotlin','Ruby','PHP','Scala','Dart'] },
  { key: 'frontend',   label: 'Фронтенд',                tags: ['React','Vue.js','Angular','Svelte','HTML','CSS','Sass','Webpack','Vite','Next.js','Nuxt.js','TailwindCSS'] },
  { key: 'backend',    label: 'Бэкенд',                  tags: ['Node.js','Django','FastAPI','Flask','Spring Boot','Express','NestJS','Laravel','Rails','ASP.NET'] },
  { key: 'devops',     label: 'DevOps',                  tags: ['Docker','Kubernetes','CI/CD','Linux','Git','Terraform','Ansible','Nginx','GitHub Actions','Jenkins'] },
  { key: 'data',       label: 'Data & ML',               tags: ['Machine Learning','TensorFlow','PyTorch','Pandas','NumPy','SQL','PostgreSQL','MongoDB','Spark','Airflow'] },
  { key: 'tools',      label: 'Инструменты',             tags: ['Figma','Jira','Confluence','Postman','VS Code','IntelliJ','Slack','GitHub','GitLab','Notion'] },
];

let modQueueData     = [...pendingVacancies];
let companyQueueData = [...companyQueue];
let usersTableData   = [...usersData];
let tagsState        = tagCategories.map(c => ({ ...c, tags: [...c.tags] }));

const MOD_STATUS_LABEL = { pending:'На проверке', approved:'Опубликована', rejected:'Отклонена' };
const COMP_STATUS      = { pending:'pending', verified:'verified', rejected:'rejected' };

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  renderModQueue(modQueueData);
  renderCompanyQueue(companyQueueData);
  renderTagCategories();
  renderUsersTable(usersTableData);
  updateModBadge();
  initSidebar();
});

// ─── TAB NAV ──────────────────────────────────────────────────
function showTab(tabId, linkEl) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
  document.getElementById('tab-' + tabId)?.classList.remove('hidden');
  document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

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

// ─── MODERATION ───────────────────────────────────────────────
function renderModQueue(data) {
  const cont = document.getElementById('modQueue');
  if (!cont) return;

  const pending = data.filter(v => v.status === 'pending');
  const rest    = data.filter(v => v.status !== 'pending');
  const sorted  = [...pending, ...rest];

  if (sorted.length === 0) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-state__icon"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="2"/><path d="M16 24L21 29L32 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="empty-state__title">Всё проверено!</div></div>`;
    return;
  }

  cont.innerHTML = sorted.map(v => {
    const typeLbl = { vacancy:'Вакансия', internship:'Стажировка', event:'Мероприятие' }[v.type] || v.type;
    const statusCls = { pending:'badge--pending', approved:'badge--approved', rejected:'badge--rejected' }[v.status];
    const statusLbl = MOD_STATUS_LABEL[v.status] || v.status;
    return `
      <div class="mod-card" id="mod-${v.id}">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="badge badge--type-${v.type}" style="font-size:.76rem;">${typeLbl}</span>
            <span class="badge ${statusCls}" style="font-size:.76rem;">${statusLbl}</span>
            ${v.grade ? `<span class="badge badge--pending" style="font-size:.72rem;">${v.grade}</span>` : ''}
            ${v.format ? `<span class="badge badge--pending" style="font-size:.72rem;">${v.format}</span>` : ''}
          </div>
          <h3 style="margin:0 0 2px;font-size:1rem;">${esc(v.title)}</h3>
          <div style="color:var(--c-text-3);font-size:.82rem;margin-bottom:8px;">${esc(v.company)} · ${esc(v.city)} · ${v.salary}</div>
          <p style="font-size:.83rem;color:var(--c-text-2);margin:0 0 10px;line-height:1.5;">${esc(v.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
            ${v.tags.map(t => `<span class="tag tag--tech">${esc(t)}</span>`).join('')}
          </div>
          <div style="font-size:.78rem;color:var(--c-text-3);">Подано: ${formatDate(v.submitted)}</div>
          ${v.status !== 'pending' ? '' : `
            <div style="margin-top:10px;">
              <textarea id="note-${v.id}" class="mod-note" placeholder="Комментарий для работодателя (опционально)..."></textarea>
            </div>
          `}
        </div>
        <div class="mod-card__actions">
          ${v.status === 'pending' ? `
            <button class="btn btn--primary btn--sm" onclick="approveVacancy(${v.id})" title="Опубликовать"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 8L7.2 9.8L10.5 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Опубликовать</button>
            <button class="btn btn--danger btn--sm" onclick="rejectVacancy(${v.id})" title="Отклонить"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><line x1="5.5" y1="5.5" x2="10.5" y2="10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="10.5" y1="5.5" x2="5.5" y2="10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>Отклонить</button>
            <button class="btn btn--ghost btn--sm" onclick="previewVacancy(${v.id})" title="Предпросмотр"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle"><path d="M1 8C1 8 3.5 3.5 8 3.5C12.5 3.5 15 8 15 8C15 8 12.5 12.5 8 12.5C3.5 12.5 1 8 1 8Z" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.3"/></svg>Предпросмотр</button>
            <button class="btn btn--ghost btn--sm" onclick="editVacancy(${v.id})" title="Редактировать"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5L13.5 4.5L5 13L2 14L3 11Z"/></svg>Изменить</button>
          ` : `
            <span class="badge ${statusCls}">${statusLbl}</span>
            ${v.status === 'rejected' ? `<button class="btn btn--outline btn--sm" onclick="restoreVacancy(${v.id})">Вернуть</button>` : ''}
            <button class="btn btn--ghost btn--sm" onclick="editVacancy(${v.id})">Изменить</button>
          `}
        </div>
      </div>`;
  }).join('');
}

function approveVacancy(id) {
  const v = modQueueData.find(v => v.id === id);
  if (!v) return;
  v.status = 'approved';
  renderModQueue(modQueueData);
  updateModBadge();
  showToast(`«${v.title}» опубликована`, 'success');
}
function rejectVacancy(id) {
  const v = modQueueData.find(v => v.id === id);
  if (!v) return;
  const note = document.getElementById('note-' + id)?.value || '';
  v.status = 'rejected';
  renderModQueue(modQueueData);
  updateModBadge();
  showToast(`«${v.title}» отклонена${note ? ` — "${note.slice(0,40)}"` : ''}`, 'error');
}
function restoreVacancy(id) {
  const v = modQueueData.find(v => v.id === id);
  if (!v) return;
  v.status = 'pending';
  renderModQueue(modQueueData);
  updateModBadge();
  showToast(`«${v.title}» возвращена на проверку`, 'info');
}
function previewVacancy(id) {
  window.open(`vacancy.html?id=${id}`, '_blank');
}

function filterModQueue(query) {
  const q = query.toLowerCase();
  const filtered = q ? modQueueData.filter(v => v.title.toLowerCase().includes(q) || v.company.toLowerCase().includes(q)) : modQueueData;
  renderModQueue(filtered);
}
function filterModQueueByType(type) {
  const filtered = type === 'all' ? modQueueData : modQueueData.filter(v => v.type === type);
  renderModQueue(filtered);
}
function updateModBadge() {
  const n = modQueueData.filter(v => v.status === 'pending').length;
  const b1 = document.getElementById('modBadge');
  const b2 = document.getElementById('modPendingBadge');
  if (b1) b1.textContent = n;
  if (b2) b2.textContent = `${n} на проверке`;
}

// ─── COMPANIES ────────────────────────────────────────────────
function renderCompanyQueue(data) {
  const cont = document.getElementById('companiesQueue');
  if (!cont) return;

  if (data.length === 0) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-state__icon"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="6" y="4" width="36" height="38" rx="3" stroke="currentColor" stroke-width="2"/><rect x="13" y="11" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="27" y="11" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="25" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="27" y="25" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.8"/></svg></div><div class="empty-state__title">Компаний нет</div></div>`;
    return;
  }
  cont.innerHTML = data.map(c => {
    const sCls = { pending:'badge--pending', verified:'badge--verified', rejected:'badge--rejected' }[c.status];
    const sLab = { pending:'На проверке', verified:'Верифицирована', rejected:'Отклонена' }[c.status];
    return `
      <div class="mod-card" id="comp-${c.id}">
        <div class="company-logo-thumb">${c.initials}</div>
        <div class="mod-card__content">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <strong style="font-size:1rem;">${esc(c.name)}</strong>
            <span class="badge ${sCls}">${sLab}</span>
            ${c.docs ? '<span class="badge badge--approved" style="font-size:.72rem;">Документы</span>' : '<span class="badge badge--rejected" style="font-size:.72rem;">Документов нет</span>'}
          </div>
          <div style="font-size:.82rem;color:var(--c-text-3);">ИНН: ${c.inn} · ${c.city} · <a href="https://${c.website}" target="_blank" rel="noopener">${c.website}</a></div>
          <div style="font-size:.82rem;color:var(--c-text-3);margin-top:3px;">${c.contacts}</div>
          <div style="font-size:.78rem;color:var(--c-text-3);margin-top:5px;">Зарегистрирована: ${formatDate(c.registered)}</div>
        </div>
        <div class="mod-card__actions">
          ${c.status === 'pending' ? `
            <button class="btn btn--primary btn--sm" onclick="verifyCompany(${c.id})" title="Верифицировать"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 8L7.2 9.8L10.5 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Верифицировать</button>
            <button class="btn btn--danger btn--sm" onclick="rejectCompany(${c.id})" title="Отклонить"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="margin-right:4px;vertical-align:middle"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/><line x1="5.5" y1="5.5" x2="10.5" y2="10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="10.5" y1="5.5" x2="5.5" y2="10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>Отклонить</button>
          ` : `
            ${c.status !== 'verified' ? `<button class="btn btn--outline btn--sm" onclick="restoreCompany(${c.id})">Вернуть</button>` : ''}
          `}
        </div>
      </div>`;
  }).join('');
}

function verifyCompany(id) {
  const c = companyQueueData.find(c => c.id === id);
  if (!c) return;
  c.status = 'verified';
  renderCompanyQueue(companyQueueData);
  showToast(`${c.name} верифицирована`, 'success');
}
function rejectCompany(id) {
  const c = companyQueueData.find(c => c.id === id);
  if (!c) return;
  c.status = 'rejected';
  renderCompanyQueue(companyQueueData);
  showToast(`${c.name} — отказано`, 'error');
}
function restoreCompany(id) {
  const c = companyQueueData.find(c => c.id === id);
  if (!c) return;
  c.status = 'pending';
  renderCompanyQueue(companyQueueData);
  showToast(`${c.name} возвращена на проверку`, 'info');
}
function filterCompanies(q) {
  q = q.toLowerCase();
  renderCompanyQueue(q ? companyQueueData.filter(c => c.name.toLowerCase().includes(q)) : companyQueueData);
}
function filterCompaniesByStatus(status) {
  renderCompanyQueue(status === 'all' ? companyQueueData : companyQueueData.filter(c => c.status === status));
}

// ─── TAGS ─────────────────────────────────────────────────────
function renderTagCategories() {
  const cont = document.getElementById('tagCategories');
  if (!cont) return;
  cont.innerHTML = tagsState.map((cat, catIdx) => `
    <div class="tag-cat">
      <div class="tag-cat__header">
        <span class="tag-cat__title">${cat.label} <span style="color:var(--c-text-3);font-weight:400;font-size:.82rem;">(${cat.tags.length})</span></span>
      </div>
      <div class="tag-pool">
        ${cat.tags.map((t, tagIdx) => `
          <span class="tag-item">
            ${esc(t)}
            <button title="Удалить тег" onclick="deleteTag(${catIdx},${tagIdx})">×</button>
          </span>
        `).join('')}
      </div>
      <div class="add-tag-row">
        <input type="text" id="newTag-${catIdx}" placeholder="Новый тег..." onkeydown="if(event.key==='Enter')addTag(${catIdx})" />
        <button class="btn btn--primary btn--sm" onclick="addTag(${catIdx})">+ Добавить</button>
      </div>
    </div>
  `).join('');
}

function addTag(catIdx) {
  const input = document.getElementById(`newTag-${catIdx}`);
  const val   = (input?.value || '').trim();
  if (!val) return;
  if (tagsState[catIdx].tags.some(t => t.toLowerCase() === val.toLowerCase())) {
    showToast('Такой тег уже существует', 'error'); return;
  }
  tagsState[catIdx].tags.push(val);
  renderTagCategories();
  showToast(`Тег «${val}» добавлен`, 'success');
}

function deleteTag(catIdx, tagIdx) {
  const tag = tagsState[catIdx].tags[tagIdx];
  if (!confirm(`Удалить тег «${tag}»?`)) return;
  tagsState[catIdx].tags.splice(tagIdx, 1);
  renderTagCategories();
  showToast(`Тег «${tag}» удалён`, 'info');
}

// ─── USERS ────────────────────────────────────────────────────
function renderUsersTable(data) {
  const tbody = document.getElementById('usersTable');
  if (!tbody) return;
  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--c-text-3);">Пользователей нет</td></tr>`;
    return;
  }
  const ROLE_L = { student:'Студент', employer:'Работодатель', curator:'Куратор' };
  tbody.innerHTML = data.map(u => {
    const sCls = u.status === 'active' ? 'badge--active' : 'badge--rejected';
    const sLbl = u.status === 'active' ? 'Активен' : 'Заблокирован';
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:32px;height:32px;border-radius:50%;background:var(--c-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.78rem;font-weight:700;flex-shrink:0;">${u.name.split(' ').slice(0,2).map(n=>n[0]).join('')}</div>
          <strong>${esc(u.name)}</strong>
        </div>
      </td>
      <td>${ROLE_L[u.role] || u.role}</td>
      <td style="font-size:.82rem;color:var(--c-text-3);">${esc(u.email)}</td>
      <td><span class="badge ${sCls}">${sLbl}</span></td>
      <td style="font-size:.82rem;color:var(--c-text-3);">${formatDate(u.registered)}</td>
      <td>
        <button class="icon-btn" title="Редактировать" onclick="editUser(${u.id})"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5L13.5 4.5L5 13L2 14L3 11Z"/></svg></button>
        <button class="icon-btn" title="${u.status==='active' ? 'Заблокировать':'Разблокировать'}"
                onclick="toggleUserStatus(${u.id})">${u.status==='active' ? '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="8" width="10" height="7" rx="1.5"/><path d="M5.5 8V5.5a2.5 2.5 0 0 1 5 0V8"/></svg>':'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="8" width="10" height="7" rx="1.5"/><path d="M5.5 8V5.5a2 2 0 0 1 2.5-1.9"/></svg>'}</button>
        <button class="icon-btn icon-btn--danger" title="Удалить" onclick="deleteUser(${u.id})"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,5 13,5"/><path d="M5 5V3.5A1.5 1.5 0 0 1 6.5 2h3A1.5 1.5 0 0 1 11 3.5V5"/><rect x="3" y="5" width="10" height="8" rx="1"/></svg></button>
      </td>
    </tr>`;
  }).join('');
}

function filterUsers(q) {
  q = q.toLowerCase();
  renderUsersTable(q ? usersTableData.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) : usersTableData);
}
function filterUsersByRole(role) {
  renderUsersTable(role === 'all' ? usersTableData : usersTableData.filter(u => u.role === role));
}
function filterUsersByStatus(status) {
  renderUsersTable(status === 'all' ? usersTableData : usersTableData.filter(u => u.status === status));
}
function toggleUserStatus(id) {
  const u = usersData.find(u => u.id === id);
  if (!u) return;
  u.status = u.status === 'active' ? 'blocked' : 'active';
  renderUsersTable(usersTableData);
  showToast(`${u.name}: статус → ${u.status === 'active' ? 'Активен' : 'Заблокирован'}`, 'info');
}
function deleteUser(id) {
  const u = usersData.find(u => u.id === id);
  if (!u || !confirm(`Удалить пользователя «${u.name}»? Это нельзя отменить.`)) return;
  const idx = usersTableData.indexOf(u);
  if (idx !== -1) { usersTableData.splice(idx, 1); usersData.splice(usersData.indexOf(u), 1); }
  renderUsersTable(usersTableData);
  showToast(`${u.name} удалён`, 'info');
}

// ─── UTILS ───────────────────────────────────────────────────
function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function formatDate(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('ru-RU', { day:'numeric', month:'long', year:'numeric' });
}
function logout() { window.location.href = '../index.html'; }

// ─── MODAL HELPERS ────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

// ─── EDIT USER ────────────────────────────────────────────────
function editUser(id) {
  const u = usersData.find(u => u.id === id);
  if (!u) return;
  const ROLE_L = { student:'Студент', employer:'Работодатель', curator:'Куратор' };
  const cont = document.getElementById('editUserContent');
  if (!cont) return;
  cont.innerHTML = `
    <h2 style="margin:0 0 20px;font-size:1.2rem;">Редактирование пользователя</h2>
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Имя</label>
        <input type="text" class="form-input" id="editUserName" value="${esc(u.name)}" style="border:1px solid var(--c-border-glow);border-radius:var(--radius-sm);padding:8px 12px;font-size:.85rem;font-family:'JetBrains Mono',monospace;background:var(--c-bg-2);color:var(--c-text);width:100%;outline:none;"/>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Email</label>
        <input type="email" class="form-input" id="editUserEmail" value="${esc(u.email)}" style="border:1px solid var(--c-border-glow);border-radius:var(--radius-sm);padding:8px 12px;font-size:.85rem;font-family:'JetBrains Mono',monospace;background:var(--c-bg-2);color:var(--c-text);width:100%;outline:none;"/>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Роль</label>
        <select class="status-select" id="editUserRole" style="width:100%;padding:8px 12px;">
          <option value="student" ${u.role==='student'?'selected':''}>Студент</option>
          <option value="employer" ${u.role==='employer'?'selected':''}>Работодатель</option>
          <option value="curator" ${u.role==='curator'?'selected':''}>Куратор</option>
        </select>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Статус</label>
        <select class="status-select" id="editUserStatus" style="width:100%;padding:8px 12px;">
          <option value="active" ${u.status==='active'?'selected':''}>Активен</option>
          <option value="blocked" ${u.status==='blocked'?'selected':''}>Заблокирован</option>
        </select>
      </div>
      <div style="display:flex;gap:10px;margin-top:10px;">
        <button class="btn btn--primary btn--sm" onclick="saveUserEdit(${u.id})">Сохранить</button>
        <button class="btn btn--ghost btn--sm" onclick="closeModal('modalEditUser')">Отмена</button>
      </div>
    </div>`;
  openModal('modalEditUser');
}

function saveUserEdit(id) {
  const u = usersData.find(u => u.id === id);
  if (!u) return;
  const name = document.getElementById('editUserName')?.value?.trim();
  const email = document.getElementById('editUserEmail')?.value?.trim();
  const role = document.getElementById('editUserRole')?.value;
  const status = document.getElementById('editUserStatus')?.value;
  if (name) u.name = name;
  if (email) u.email = email;
  if (role) u.role = role;
  if (status) u.status = status;
  renderUsersTable(usersTableData);
  closeModal('modalEditUser');
  showToast(`Пользователь «${u.name}» обновлён`, 'success');
}

// ─── EDIT VACANCY / OPPORTUNITY ───────────────────────────────
function editVacancy(id) {
  const v = modQueueData.find(v => v.id === id);
  if (!v) return;
  const cont = document.getElementById('editVacancyContent');
  if (!cont) return;
  const inputStyle = 'border:1px solid var(--c-border-glow);border-radius:var(--radius-sm);padding:8px 12px;font-size:.85rem;font-family:"JetBrains Mono",monospace;background:var(--c-bg-2);color:var(--c-text);width:100%;outline:none;';
  cont.innerHTML = `
    <h2 style="margin:0 0 20px;font-size:1.2rem;">Редактирование: ${esc(v.title)}</h2>
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Название</label>
        <input type="text" id="editVacTitle" value="${esc(v.title)}" style="${inputStyle}"/>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Компания</label>
        <input type="text" id="editVacCompany" value="${esc(v.company)}" style="${inputStyle}"/>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Описание</label>
        <textarea id="editVacDesc" rows="4" style="${inputStyle}resize:vertical;">${esc(v.description)}</textarea>
      </div>
      <div style="display:flex;gap:12px;">
        <div class="form-group" style="flex:1;">
          <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Город</label>
          <input type="text" id="editVacCity" value="${esc(v.city)}" style="${inputStyle}"/>
        </div>
        <div class="form-group" style="flex:1;">
          <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Зарплата</label>
          <input type="text" id="editVacSalary" value="${esc(v.salary)}" style="${inputStyle}"/>
        </div>
      </div>
      <div style="display:flex;gap:12px;">
        <div class="form-group" style="flex:1;">
          <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Грейд</label>
          <select class="status-select" id="editVacGrade" style="width:100%;padding:8px 12px;">
            <option value="" ${!v.grade?'selected':''}>—</option>
            <option value="intern" ${v.grade==='intern'?'selected':''}>Intern</option>
            <option value="junior" ${v.grade==='junior'?'selected':''}>Junior</option>
            <option value="middle" ${v.grade==='middle'?'selected':''}>Middle</option>
          </select>
        </div>
        <div class="form-group" style="flex:1;">
          <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Формат</label>
          <select class="status-select" id="editVacFormat" style="width:100%;padding:8px 12px;">
            <option value="office" ${v.format==='office'?'selected':''}>Офис</option>
            <option value="remote" ${v.format==='remote'?'selected':''}>Удалённо</option>
            <option value="hybrid" ${v.format==='hybrid'?'selected':''}>Гибрид</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Статус</label>
        <select class="status-select" id="editVacStatus" style="width:100%;padding:8px 12px;">
          <option value="pending" ${v.status==='pending'?'selected':''}>На проверке</option>
          <option value="approved" ${v.status==='approved'?'selected':''}>Опубликована</option>
          <option value="rejected" ${v.status==='rejected'?'selected':''}>Отклонена</option>
        </select>
      </div>
      <div class="form-group">
        <label style="font-size:.85rem;font-weight:600;margin-bottom:4px;display:block;">Теги (через запятую)</label>
        <input type="text" id="editVacTags" value="${v.tags.map(t => esc(t)).join(', ')}" style="${inputStyle}"/>
      </div>
      <div style="display:flex;gap:10px;margin-top:10px;">
        <button class="btn btn--primary btn--sm" onclick="saveVacancyEdit(${v.id})">Сохранить</button>
        <button class="btn btn--ghost btn--sm" onclick="closeModal('modalEditVacancy')">Отмена</button>
      </div>
    </div>`;
  openModal('modalEditVacancy');
}

function saveVacancyEdit(id) {
  const v = modQueueData.find(v => v.id === id);
  if (!v) return;
  const title = document.getElementById('editVacTitle')?.value?.trim();
  const company = document.getElementById('editVacCompany')?.value?.trim();
  const desc = document.getElementById('editVacDesc')?.value?.trim();
  const city = document.getElementById('editVacCity')?.value?.trim();
  const salary = document.getElementById('editVacSalary')?.value?.trim();
  const grade = document.getElementById('editVacGrade')?.value;
  const format = document.getElementById('editVacFormat')?.value;
  const status = document.getElementById('editVacStatus')?.value;
  const tagsStr = document.getElementById('editVacTags')?.value || '';

  if (title) v.title = title;
  if (company) v.company = company;
  if (desc) v.description = desc;
  if (city) v.city = city;
  if (salary) v.salary = salary;
  v.grade = grade;
  v.format = format;
  if (status) v.status = status;
  v.tags = tagsStr.split(',').map(t => t.trim()).filter(Boolean);

  renderModQueue(modQueueData);
  updateModBadge();
  closeModal('modalEditVacancy');
  showToast(`«${v.title}» обновлена`, 'success');
}

