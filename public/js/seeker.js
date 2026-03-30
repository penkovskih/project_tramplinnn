/**
 * ТРАМПЛИН — SEEKER.JS
 * Logic for seeker (student) dashboard
 */

// ─── Mock data ────────────────────────────────────────────────
const userSkills = ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS', 'Git', 'Python', 'SQL'];

const userInterests = ['Frontend', 'Backend', 'Full Stack', 'Mobile', 'ML/AI', 'DevOps', 'Data Science', 'UI/UX', 'QA', 'GameDev', 'Хакатоны', 'Open Source'];
const selectedInterests = ['Frontend', 'Full Stack', 'Хакатоны'];

const portfolioProjects = [
  { id: 1, title: 'TaskTracker App', desc: 'React + Node.js task manager с drag-and-drop', initials: 'TT', url: 'https://github.com/alexey-ivanov/tasktracker', tech: ['React', 'Node.js', 'MongoDB'] },
  { id: 2, title: 'Weather Dashboard', desc: 'Дашборд с погодой через OpenWeatherAPI', initials: 'WD', url: 'https://github.com/alexey-ivanov/weather', tech: ['JavaScript', 'CSS', 'REST API'] },
  { id: 3, title: 'Portfolio Website', desc: 'Личный сайт-портфолио на чистом HTML/CSS/JS', initials: 'PW', url: 'https://alexey.dev', tech: ['HTML', 'CSS', 'JavaScript'] },
];

const myContacts = [
  { id: 1, name: 'Мария Соколова', university: 'НИУ ВШЭ', skills: ['Python', 'ML', 'TensorFlow'], initials: 'МС', mutual: 3, interests: ['ML/AI', 'Data Science'] },
  { id: 2, name: 'Дмитрий Козлов', university: 'МФТИ', skills: ['Go', 'Docker', 'Kubernetes'], initials: 'ДК', mutual: 5, interests: ['DevOps', 'Backend'] },
  { id: 3, name: 'Анна Петрова', university: 'МГУ', skills: ['React', 'TypeScript', 'Figma'], initials: 'АП', mutual: 7, interests: ['Frontend', 'UI/UX'] },
  { id: 4, name: 'Кирилл Новиков', university: 'ИТМО', skills: ['Java', 'Spring Boot', 'SQL'], initials: 'КН', mutual: 2, interests: ['Backend', 'Full Stack'] },
  { id: 5, name: 'Елена Смирнова', university: 'МГТУ', skills: ['JavaScript', 'Vue.js', 'Node.js'], initials: 'ЕС', mutual: 6, interests: ['Frontend', 'Full Stack', 'Хакатоны'] },
  { id: 6, name: 'Павел Орлов', university: 'МГТУ', skills: ['Python', 'FastAPI', 'PostgreSQL'], initials: 'ПО', mutual: 4, interests: ['Backend', 'Open Source'] },
  { id: 7, name: 'Юлия Морозова', university: 'РУДН', skills: ['Swift', 'iOS', 'Xcode'], initials: 'ЮМ', mutual: 1, interests: ['Mobile'] },
  { id: 8, name: 'Артём Лебедев', university: 'МГТУ', skills: ['C++', 'Unreal Engine', 'Unity'], initials: 'АЛ', mutual: 8, interests: ['GameDev', 'Хакатоны'] },
];

const contactRequests = [
  { id: 101, name: 'Никита Захаров', university: 'ВШЭ', skills: ['React', 'CSS', 'Git'], initials: 'НЗ', message: 'Привет! Видел твои проекты на GitHub — впечатляет. Предлагаю контакт.' },
  { id: 102, name: 'Светлана Воробьёва', university: 'МФТИ', skills: ['Python', 'Data Science'], initials: 'СВ', message: 'Хотим собрать команду на хакатон AI Hackathon 2026. Ты интересуешься?' },
  { id: 103, name: 'Максим Попов', university: 'ИТМО', skills: ['Go', 'DevOps', 'Linux'], initials: 'МП', message: '' },
];

const suggestedContacts = [
  { id: 201, name: 'Ольга Тихонова', university: 'МГТУ', skills: ['React', 'TypeScript'], initials: 'ОТ', reason: 'Общий стек' },
  { id: 202, name: 'Иван Степанов', university: 'МГТУ', skills: ['Node.js', 'MongoDB'], initials: 'ИС', reason: 'Один вуз' },
  { id: 203, name: 'Ксения Фёдорова', university: 'МФТИ', skills: ['JavaScript', 'CSS'], initials: 'КФ', reason: 'Общий стек' },
  { id: 204, name: 'Роман Кузнецов', university: 'НИУ ВШЭ', skills: ['React', 'Redux'], initials: 'РК', reason: 'Рекомендация контакта' },
];

const myApplications = [
  { id: 1, vacTitle: 'Frontend Developer (Junior)', company: 'Яндекс', date: '2026-03-15', status: 'invited' },
  { id: 2, vacTitle: 'Python-разработчик (стажёр)', company: 'Сбер', date: '2026-03-12', status: 'pending' },
  { id: 3, vacTitle: 'Full Stack Developer', company: 'Иннополис', date: '2026-03-18', status: 'pending' },
  { id: 4, vacTitle: 'QA Engineer (Junior)', company: 'Kaspersky', date: '2026-03-10', status: 'rejected' },
  { id: 5, vacTitle: 'Data Analyst (Intern)', company: 'Ozon', date: '2026-03-20', status: 'reserve' },
  { id: 6, vacTitle: 'Mobile Developer (iOS)', company: 'VK', date: '2026-03-08', status: 'invited' },
];

const STATUS_LABELS = {
  pending:  { label: 'На рассмотрении', cls: 'badge--pending' },
  invited:  { label: 'Приглашение', cls: 'badge--approved' },
  rejected: { label: 'Отказ', cls: 'badge--rejected' },
  reserve:  { label: 'Резерв', cls: 'badge--reserve' },
};

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  renderSkills();
  renderInterests();
  renderPortfolio();
  renderContacts();
  renderContactRequests();
  renderSuggestedContacts();
  renderApplications('all');
  renderFavourites();
  renderReports();
  initSidebar();
});

// ─── TAB NAVIGATION ──────────────────────────────────────────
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

// ─── SKILLS ──────────────────────────────────────────────────
function renderSkills() {
  const list = document.getElementById('skillsList');
  if (!list) return;
  list.innerHTML = userSkills.map((s, i) => `
    <span class="skill-pill skill-pill--removable" onclick="removeSkill(${i})">
      ${s} <span style="margin-left:4px;opacity:.6;">×</span>
    </span>
  `).join('');
}

function removeSkill(idx) {
  userSkills.splice(idx, 1);
  renderSkills();
  showToast('Навык удалён', 'info');
}

function openAddSkillModal() {
  openModal('modalAddSkill');
  renderSkillModal('');
}

function renderSkillModal(query) {
  const listEl = document.getElementById('skillModalList');
  if (!listEl) return;
  const filtered = ALL_TECH_TAGS.filter(t =>
    !userSkills.includes(t) && (!query || t.toLowerCase().includes(query.toLowerCase()))
  );
  listEl.innerHTML = filtered.slice(0, 60).map(t => `
    <span class="skill-pill" style="cursor:pointer;" onclick="addSkill('${escStr(t)}')">${t}</span>
  `).join('');
}

function searchSkillModal() {
  const q = document.getElementById('skillSearchInput')?.value || '';
  renderSkillModal(q);
}

function addSkill(skill) {
  if (!userSkills.includes(skill)) {
    userSkills.push(skill);
    renderSkills();
    showToast(`Навык «${skill}» добавлен`, 'success');
  }
  closeModal('modalAddSkill');
}

// ─── INTERESTS ───────────────────────────────────────────────
function renderInterests() {
  const grid = document.getElementById('interestsGrid');
  if (!grid) return;
  grid.innerHTML = userInterests.map(i => `
    <button class="interest-pill ${selectedInterests.includes(i) ? 'selected' : ''}"
            onclick="toggleInterest(this, '${i}')">${i}</button>
  `).join('');
}

function toggleInterest(btn, interest) {
  const idx = selectedInterests.indexOf(interest);
  if (idx === -1) {
    selectedInterests.push(interest);
    btn.classList.add('selected');
  } else {
    selectedInterests.splice(idx, 1);
    btn.classList.remove('selected');
  }
}

// ─── PORTFOLIO ────────────────────────────────────────────────
function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  grid.innerHTML = portfolioProjects.map(p => `
    <div class="portfolio-item">
      <div class="portfolio-item__thumb" style="background:var(--c-primary-light);color:var(--c-primary);font-weight:800;font-size:1.1rem;display:flex;align-items:center;justify-content:center;border-radius:var(--radius-sm);">${p.initials}</div>
      <div class="portfolio-item__info">
        <div class="portfolio-item__title">${escHtml(p.title)}</div>
        <div class="portfolio-item__link">
          <a href="${escHtml(p.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">→ Открыть</a>
        </div>
        <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:4px;">
          ${p.tech.map(t => `<span class="tag tag--tech" style="font-size:.72rem;">${t}</span>`).join('')}
        </div>
        <p style="font-size:.8rem;color:var(--c-text-3);margin-top:8px;">${escHtml(p.desc)}</p>
        <div style="display:flex;gap:6px;margin-top:12px;">
          <button class="btn btn--ghost btn--sm" onclick="editProject(${p.id})">Изменить</button>
          <button class="btn btn--sm" style="border:1px solid var(--c-danger);color:var(--c-danger);" onclick="deleteProject(${p.id})">Удалить</button>
        </div>
      </div>
    </div>
  `).join('') + `
    <div class="portfolio-item" style="cursor:pointer;" onclick="openAddProjectModal()">
      <div class="upload-area" style="height:100%;min-height:200px;border:2px dashed var(--c-border);border-radius:var(--radius-md);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
        <div style="font-size:1.5rem;opacity:.5;"><svg width="24" height="24" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/></svg></div>
        <div style="font-weight:700;color:var(--c-text-2)">Добавить проект</div>
      </div>
    </div>`;
}

function openAddProjectModal() {
  showToast('Форма добавления проекта (в разработке)', 'info');
}
function editProject(id) {
  showToast('Редактирование проекта (в разработке)', 'info');
}
function deleteProject(id) {
  if (!confirm('Удалить проект?')) return;
  const idx = portfolioProjects.findIndex(p => p.id === id);
  if (idx !== -1) portfolioProjects.splice(idx, 1);
  renderPortfolio();
  showToast('Проект удалён', 'info');
}

// ─── CONTACTS ────────────────────────────────────────────────
function renderContacts() {
  const list = document.getElementById('contactsList');
  if (!list) return;
  list.innerHTML = myContacts.map(c => {
    const commonInterests = (c.interests || []).filter(i => selectedInterests.includes(i));
    return `
    <div class="contact-card">
      <div class="contact-card__avatar">${c.initials}</div>
      <div class="contact-card__info">
        <div class="contact-card__name">${escHtml(c.name)}</div>
        <div class="contact-card__meta">${escHtml(c.university)}</div>
        <div style="margin-top:5px;display:flex;flex-wrap:wrap;gap:3px;">
          ${c.skills.slice(0, 3).map(s => `<span class="tag tag--tech" style="font-size:.7rem;">${s}</span>`).join('')}
        </div>
        ${(c.interests && c.interests.length) ? `
        <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">
          ${c.interests.map(i => `<span class="chip chip--stack${commonInterests.includes(i) ? ' chip--active' : ''}" style="font-size:.7rem;padding:2px 8px;cursor:default;">${escHtml(i)}</span>`).join('')}
        </div>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
        <span class="contact-card__mutual">${c.mutual} общих</span>
        <button class="btn btn--ghost btn--sm" onclick="messageContact(${c.id})">Написать</button>
      </div>
    </div>`;
  }).join('');
}

function renderContactRequests() {
  const list = document.getElementById('requestsList');
  if (!list) return;
  list.innerHTML = contactRequests.map(r => `
    <div class="contact-card" style="flex-wrap:wrap;">
      <div class="contact-card__avatar">${r.initials}</div>
      <div class="contact-card__info">
        <div class="contact-card__name">${escHtml(r.name)}</div>
        <div class="contact-card__meta">${escHtml(r.university)}</div>
        ${r.message ? `<div style="font-size:.82rem;color:var(--c-text-2);margin-top:6px;font-style:italic;">"${escHtml(r.message)}"</div>` : ''}
      </div>
      <div style="display:flex;gap:8px;margin-left:auto;align-items:center;">
        <button class="btn btn--primary btn--sm" onclick="acceptRequest(${r.id})">Принять</button>
        <button class="btn btn--ghost btn--sm" onclick="declineRequest(${r.id})">Отклонить</button>
      </div>
    </div>
  `).join('');
}

function renderSuggestedContacts() {
  const list = document.getElementById('suggestList');
  if (!list) return;
  list.innerHTML = suggestedContacts.map(s => `
    <div class="contact-card">
      <div class="contact-card__avatar">${s.initials}</div>
      <div class="contact-card__info">
        <div class="contact-card__name">${escHtml(s.name)}</div>
        <div class="contact-card__meta">${escHtml(s.university)}</div>
        <div class="contact-card__mutual">${s.reason}</div>
      </div>
      <button class="btn btn--ghost btn--sm" onclick="sendRequest(${s.id})">+ Добавить</button>
    </div>
  `).join('');
}

function switchContactTab(tab) {
  ['contacts', 'requests', 'suggest'].forEach(t => {
    document.getElementById('ctab-' + t + '-content')?.classList.add('hidden');
    document.getElementById('ctab-' + t)?.classList.remove('active');
  });
  document.getElementById('ctab-' + tab + '-content')?.classList.remove('hidden');
  document.getElementById('ctab-' + tab)?.classList.add('active');
}

function acceptRequest(id) {
  const idx = contactRequests.findIndex(r => r.id === id);
  if (idx !== -1) {
    const r = contactRequests.splice(idx, 1)[0];
    myContacts.push({ id: r.id, name: r.name, university: r.university, skills: r.skills, initials: r.initials, mutual: 0 });
    renderContactRequests();
    renderContacts();
    showToast(`${r.name} добавлен(а) в контакты`, 'success');
  }
}

function declineRequest(id) {
  const idx = contactRequests.findIndex(r => r.id === id);
  if (idx !== -1) contactRequests.splice(idx, 1);
  renderContactRequests();
  showToast('Заявка отклонена', 'info');
}

function sendRequest(id) {
  showToast('Запрос в контакты отправлен', 'success');
  const idx = suggestedContacts.findIndex(s => s.id === id);
  if (idx !== -1) suggestedContacts.splice(idx, 1);
  renderSuggestedContacts();
}

function messageContact(id) {
  showToast('Мессенджер (в разработке)', 'info');
}

// ─── APPLICATIONS ────────────────────────────────────────────
function renderApplications(statusFilter) {
  const tbody = document.getElementById('applicationsTable');
  if (!tbody) return;

  const filtered = statusFilter === 'all'
    ? myApplications
    : myApplications.filter(a => a.status === statusFilter);

  tbody.innerHTML = filtered.map(a => {
    const s = STATUS_LABELS[a.status] || { label: a.status, cls: 'badge--pending' };
    return `
      <tr>
        <td><strong>${escHtml(a.vacTitle)}</strong></td>
        <td>${escHtml(a.company)}</td>
        <td>${formatDate(a.date)}</td>
        <td><span class="badge ${s.cls}">${s.label}</span></td>
        <td class="table-actions">
          <button class="icon-btn" title="Открыть вакансию"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z"/><circle cx="8" cy="8" r="2.5"/></svg></button>
          <button class="icon-btn icon-btn--danger" title="Отозвать отклик" onclick="withdrawApplication(${a.id})"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="3" y1="3" x2="13" y2="13"/><line x1="13" y1="3" x2="3" y2="13"/></svg></button>
        </td>
      </tr>`;
  }).join('');
}

function filterApplications() {
  const val = document.getElementById('appStatusFilter')?.value || 'all';
  renderApplications(val);
}

function withdrawApplication(id) {
  if (!confirm('Отозвать отклик?')) return;
  const idx = myApplications.findIndex(a => a.id === id);
  if (idx !== -1) myApplications.splice(idx, 1);
  filterApplications();
  showToast('Отклик отозван', 'info');
}

// ─── FAVOURITES ──────────────────────────────────────────────
function renderFavourites() {
  const grid = document.getElementById('favouritesGrid');
  if (!grid) return;
  const favItems = typeof OPPORTUNITIES !== 'undefined'
    ? OPPORTUNITIES.filter(o => isFav(o.id))
    : [];

  if (favItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
        <div class="empty-state__title">Нет избранного</div>
        <div class="empty-state__desc">Сохраняйте понравившиеся вакансии с главной страницы</div>
        <a href="../index.html" class="btn btn--primary">Открыть карту возможностей</a>
      </div>`;
    return;
  }
  grid.innerHTML = favItems.map(opp => renderOppCard(opp)).join('');
}

// ─── SAVE ACTIONS ─────────────────────────────────────────────
function saveProfile() { showToast('Профиль сохранён', 'success'); }

// ─── REPORTS / ANALYTICS ──────────────────────────────────────
function renderReports() {
  const total = myApplications.length;
  const invited = myApplications.filter(a => a.status === 'invited').length;
  const pending = myApplications.filter(a => a.status === 'pending').length;
  const rejected = myApplications.filter(a => a.status === 'rejected').length;
  const reserve = myApplications.filter(a => a.status === 'reserve').length;

  // Stats cards
  const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  el('rptTotalApps', total);
  el('rptInvited', invited);
  el('rptPending', pending);
  el('rptContacts', myContacts.length);

  // Status bars
  const barsEl = document.getElementById('rptStatusBars');
  if (barsEl) {
    const statuses = [
      { label: 'Приглашения', count: invited, color: '#2ED573' },
      { label: 'На рассмотрении', count: pending, color: '#FFB347' },
      { label: 'Резерв', count: reserve, color: '#00D4FF' },
      { label: 'Отказы', count: rejected, color: '#FF5E73' },
    ];
    barsEl.innerHTML = statuses.map(s => {
      const pct = total > 0 ? Math.round((s.count / total) * 100) : 0;
      return `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:.82rem;margin-bottom:4px;">
            <span>${s.label}</span>
            <span style="font-weight:700;color:${s.color};">${s.count} (${pct}%)</span>
          </div>
          <div style="height:8px;background:var(--c-bg-2);border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:${s.color};border-radius:4px;transition:width .3s;"></div>
          </div>
        </div>`;
    }).join('');
  }

  // Conversion
  const convEl = document.getElementById('rptConversion');
  if (convEl) {
    const convRate = total > 0 ? Math.round((invited / total) * 100) : 0;
    const responseRate = total > 0 ? Math.round(((invited + rejected + reserve) / total) * 100) : 0;
    convEl.innerHTML = `
      <div style="text-align:center;padding:10px 0;">
        <div style="font-size:2.2rem;font-weight:800;color:var(--c-primary);font-family:'JetBrains Mono',monospace;">${convRate}%</div>
        <div style="font-size:.85rem;color:var(--c-text-3);margin-top:4px;">Конверсия в приглашение</div>
      </div>
      <div style="border-top:1px solid var(--c-border-glow);padding-top:12px;">
        <div style="display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:6px;">
          <span>Получили ответ</span>
          <strong>${responseRate}%</strong>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:.85rem;">
          <span>Без ответа</span>
          <strong>${100 - responseRate}%</strong>
        </div>
      </div>`;
  }

  // Skills
  const skillsEl = document.getElementById('rptSkills');
  if (skillsEl) {
    skillsEl.innerHTML = userSkills.map(sk =>
      `<span class="tag tag--tech">${escHtml(sk)}</span>`
    ).join('');
  }
  const hintEl = document.getElementById('rptSkillsHint');
  if (hintEl) {
    hintEl.textContent = `У вас ${userSkills.length} навыков. Добавьте больше навыков в профиле для повышения видимости.`;
  }

  // Activity
  const actEl = document.getElementById('rptActivity');
  if (actEl) {
    actEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:.85rem;">
        <span>Навыков в профиле</span><strong>${userSkills.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.85rem;">
        <span>Проектов в портфолио</span><strong>${portfolioProjects.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.85rem;">
        <span>Контактов</span><strong>${myContacts.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.85rem;">
        <span>Входящих заявок</span><strong>${contactRequests.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.85rem;">
        <span>Интересы выбрано</span><strong>${selectedInterests.length} из ${userInterests.length}</strong>
      </div>`;
  }

  // History table
  const histEl = document.getElementById('rptHistoryTable');
  if (histEl) {
    histEl.innerHTML = myApplications.map(a => {
      const s = STATUS_LABELS[a.status] || { label: a.status, cls: 'badge--pending' };
      return `<tr>
        <td><strong>${escHtml(a.vacTitle)}</strong></td>
        <td>${escHtml(a.company)}</td>
        <td style="font-size:.82rem;color:var(--c-text-3);">${formatDate(a.date)}</td>
        <td><span class="badge ${s.cls}">${s.label}</span></td>
      </tr>`;
    }).join('');
  }
}
function savePrivacy()  { showToast('Настройки приватности сохранены', 'success'); }
function saveSettings() { showToast('Настройки сохранены', 'success'); }
function changePassword() { showToast('Пароль изменён', 'success'); }

function confirmDeactivate() {
  if (confirm('Деактивировать аккаунт? Вы можете войти снова и восстановить его.')) {
    showToast('Аккаунт деактивирован', 'info');
  }
}
function confirmDelete() {
  if (confirm('ВНИМАНИЕ! Удалить аккаунт безвозвратно? Все данные будут удалены.')) {
    showToast('Аккаунт удалён', 'error', 5000);
  }
}

function previewAvatar(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const av = document.getElementById('avatarPreview');
    if (!av) return;
    av.style.background = `url(${e.target.result}) center/cover`;
    av.textContent = '';
  };
  reader.readAsDataURL(file);
}

// ─── UTILS ───────────────────────────────────────────────────
function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function escStr(str) { return String(str).replace(/'/g,"\\'"); }

function formatDate(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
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

// Stub: renderOppCard from filters.js — works when loaded from index
// For standalone seeker page, define minimal fallback
if (typeof renderOppCard === 'undefined') {
  window.renderOppCard = function(opp) {
    return `<div class="opp-card"><div class="opp-card__header"><div class="opp-card__logo">${opp.logoLetter||'?'}</div><div class="opp-card__info"><div class="opp-card__title">${escHtml(opp.title)}</div><div class="opp-card__company">${escHtml(opp.company)}</div></div></div></div>`;
  };
}

// ALL_TECH_TAGS stub for seeker page
if (typeof ALL_TECH_TAGS === 'undefined') {
  window.ALL_TECH_TAGS = ['Python','JavaScript','TypeScript','React','Vue.js','Angular','Node.js','Django','FastAPI',
    'Go','Java','Kotlin','C++','C#','Swift','SQL','PostgreSQL','MongoDB','Docker','Kubernetes',
    'Git','Linux','Machine Learning','TensorFlow','PyTorch','Figma'];
}
