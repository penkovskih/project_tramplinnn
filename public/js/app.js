document.addEventListener('DOMContentLoaded', function() {
  if (typeof initMap === 'function') initMap();
  if (typeof initFilters === 'function') initFilters();
  initFilterPanel();

  const burger = document.getElementById('burgerBtn');
  if (burger) {
    burger.addEventListener('click', toggleMobileMenu);
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileMenu();
      toggleFilterPanel(false);
    }
  });

  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      closeMobileMenu();
      toggleFilterPanel(false);
    }
  });
});

function openModal(id) {
  closeAllModals();
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

function closeModalOutside(event, id) {
  if (event.target === event.currentTarget) closeModal(id);
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  setTimeout(() => openModal(toId), 150);
}

function handleLogin(e) {
  e.preventDefault();
  closeAllModals();
  showToast('Добро пожаловать!', 'success');
  setTimeout(() => {
    window.location.href = 'pages/seeker-dashboard.html';
  }, 800);
}

function handleRegister(e) {
  e.preventDefault();
  closeAllModals();
  showToast('Аккаунт создан! Добро пожаловать', 'success');
  setTimeout(() => {
    window.location.href = 'pages/seeker-dashboard.html';
  }, 800);
}

function handleRegisterEmployer(e) {
  e.preventDefault();
  closeAllModals();
  showToast('Заявка отправлена на верификацию', 'success');
}

function scrollToMap() {
  const section = document.getElementById('mapSection');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initFilterPanel() {
  const panel = document.getElementById('filterPanel');
  const overlay = document.getElementById('filterPanelOverlay');
  if (!panel || !overlay) return;

  overlay.addEventListener('click', function() {
    toggleFilterPanel(false);
  });
}

function toggleFilterPanel(force) {
  const panel = document.getElementById('filterPanel');
  const overlay = document.getElementById('filterPanelOverlay');
  if (!panel || !overlay) return;

  const shouldOpen = typeof force === 'boolean'
    ? force
    : !panel.classList.contains('is-open');

  panel.classList.toggle('is-open', shouldOpen);
  overlay.classList.toggle('is-open', shouldOpen);
  document.body.classList.toggle('filter-panel-open', shouldOpen);
}

function toggleMobileMenu() {
  const existingMenu = document.getElementById('mobileMenu');
  if (existingMenu) {
    closeMobileMenu();
    return;
  }

  const menu = document.createElement('div');
  const overlay = document.createElement('div');

  menu.id = 'mobileMenu';
  menu.className = 'mobile-menu';
  overlay.id = 'mobileMenuOverlay';
  overlay.className = 'mobile-menu-overlay';

  const links = [
    { href: 'javascript:void(0)', label: 'Карта возможностей', action: scrollToMap },
    { href: 'javascript:void(0)', label: 'Мероприятия' },
    { href: 'javascript:void(0)', label: 'Компании' },
    { href: 'javascript:void(0)', label: 'Блог' },
  ];

  links.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label;
    a.className = 'mobile-menu__link';
    if (link.action) {
      a.addEventListener('click', e => {
        e.preventDefault();
        closeMobileMenu();
        link.action();
      });
    }
    menu.appendChild(a);
  });

  const btnRow = document.createElement('div');
  btnRow.className = 'mobile-menu__actions';

  const btnLogin = document.createElement('button');
  btnLogin.className = 'btn btn--ghost btn--full';
  btnLogin.textContent = 'Войти';
  btnLogin.onclick = () => { closeMobileMenu(); openModal('modalAuth'); };

  const btnReg = document.createElement('button');
  btnReg.className = 'btn btn--primary btn--full';
  btnReg.textContent = 'Регистрация';
  btnReg.onclick = () => { closeMobileMenu(); openModal('modalRegister'); };

  btnRow.appendChild(btnLogin);
  btnRow.appendChild(btnReg);
  menu.appendChild(btnRow);

  overlay.addEventListener('click', closeMobileMenu);

  document.body.appendChild(overlay);
  document.body.appendChild(menu);
  document.body.classList.add('mobile-menu-open');

  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    menu.classList.add('is-open');
  });
}

function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileMenuOverlay');
  if (!menu && !overlay) return;

  menu?.classList.remove('is-open');
  overlay?.classList.remove('is-open');
  document.body.classList.remove('mobile-menu-open');

  window.setTimeout(() => {
    menu?.remove();
    overlay?.remove();
  }, 220);
}
