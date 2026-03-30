let map = null;
let markerCluster = null;
let lastRenderedMarkers = [];
let mapReadyPromise = null;

const YANDEX_MAPS_PLACEHOLDER_TOKEN = 'PASTE_YANDEX_MAPS_API_KEY_HERE';
const YANDEX_MAPS_API_KEY = window.YANDEX_MAPS_API_KEY || YANDEX_MAPS_PLACEHOLDER_TOKEN;
const YANDEX_MAPS_LANG = window.YANDEX_MAPS_LANG || 'ru_RU';

const MARKER_COLORS = {
  vacancy:    '#6C63FF',
  internship: '#00D4AA',
  event:      '#FFA502',
  default:    '#6C63FF'
};

const TYPE_LABELS = {
  vacancy:    'Вакансия',
  internship: 'Стажировка',
  event:      'Мероприятие'
};

const FORMAT_LABELS = {
  office:  'Офис',
  remote:  'Удалённо',
  hybrid:  'Гибрид'
};

const GRADE_LABELS = {
  intern: 'Intern',
  junior: 'Junior',
  middle: 'Middle',
  senior: 'Senior'
};

function initMap() {
  if (mapReadyPromise) return mapReadyPromise;

  const mapElement = document.getElementById('map');
  if (!mapElement) return Promise.resolve(null);

  if (!YANDEX_MAPS_API_KEY || YANDEX_MAPS_API_KEY === YANDEX_MAPS_PLACEHOLDER_TOKEN) {
    renderMapMessage('Вставь токен Яндекс.Карт в window.YANDEX_MAPS_API_KEY, и карта заработает.');
    mapReadyPromise = Promise.resolve(null);
    return mapReadyPromise;
  }

  mapReadyPromise = loadYandexMapsApi()
    .then(createMapInstance)
    .catch(function(error) {
      console.error('Yandex Maps init failed:', error);
      renderMapMessage('Не удалось загрузить Яндекс.Карты. Проверь токен и доступ к API.');
      return null;
    });

  return mapReadyPromise;
}

function loadYandexMapsApi() {
  if (window.ymaps) {
    return new Promise(resolve => window.ymaps.ready(resolve));
  }

  const existingScript = document.getElementById('yandex-maps-script');
  if (existingScript) {
    return new Promise((resolve, reject) => {
      existingScript.addEventListener('load', () => window.ymaps.ready(resolve), { once: true });
      existingScript.addEventListener('error', reject, { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = 'yandex-maps-script';
    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${encodeURIComponent(YANDEX_MAPS_API_KEY)}&lang=${encodeURIComponent(YANDEX_MAPS_LANG)}`;
    script.async = true;
    script.onload = () => window.ymaps.ready(resolve);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function createMapInstance() {
  if (map) return map;

  map = new ymaps.Map('map', {
    center: [55.751244, 37.618423],
    zoom: 10,
    controls: ['zoomControl']
  }, {
    suppressMapOpenBlock: true,
    yandexMapDisablePoiInteractivity: true
  });

  markerCluster = new ymaps.Clusterer({
    groupByCoordinates: false,
    clusterDisableClickZoom: false,
    clusterOpenBalloonOnClick: false,
    preset: 'islands#invertedVioletClusterIcons'
  });

  map.geoObjects.add(markerCluster);
  map.events.add('click', function() {
    closeMapPopup();
  });

  if (lastRenderedMarkers.length) buildMarkers(lastRenderedMarkers);

  return map;
}

function renderMapMessage(message) {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  mapElement.innerHTML = `
    <div style="height:100%;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;background:var(--c-surface);color:var(--c-text-2);font-family:var(--font-mono);font-size:.88rem;line-height:1.7;">
      <div>
        <div style="font-size:1rem;font-weight:700;color:var(--c-text);margin-bottom:8px;">Яндекс.Карта не подключена</div>
        <div>${message}</div>
      </div>
    </div>`;
}

function buildMarkers(data) {
  lastRenderedMarkers = data;
  if (!markerCluster) return;

  markerCluster.removeAll();

  data.forEach(opp => {
    if (!opp.lat || !opp.lng) return;

    const isFavItem = isFav(opp.id);
    const marker = createMarker(opp, isFavItem);

    marker.events.add('click', function() {
      openMapPopup(opp);
    });

    markerCluster.add(marker);
  });
}

function createMarker(opp, favStatus) {
  const color = favStatus ? '#FF4757' : (MARKER_COLORS[opp.type] || MARKER_COLORS.default);

  return new ymaps.Placemark([opp.lat, opp.lng], {
    hintContent: `${opp.title} · ${opp.company}`
  }, {
    preset: 'islands#circleDotIcon',
    iconColor: color,
    openEmptyHint: true
  });
}

function refreshMarkerFav(id) {
  if (!lastRenderedMarkers.length) return;
  buildMarkers(lastRenderedMarkers);
}

let currentPopupId = null;

function openMapPopup(opp) {
  currentPopupId = opp.id;
  const card = document.getElementById('mapPopupCard');

  const logoEl = document.getElementById('mpcLogo');
  logoEl.src = opp.logo || '';
  logoEl.alt = opp.company;
  logoEl.style.display = opp.logo ? 'block' : 'none';

  let logoWrap = logoEl.parentElement.querySelector('.mpc__logo-letter');
  if (!opp.logo) {
    if (!logoWrap) {
      logoWrap = document.createElement('div');
      logoWrap.className = 'mpc__logo-letter mpc__logo';
      logoWrap.style.cssText = 'background:var(--c-primary-light);color:var(--c-primary);font-weight:800;font-size:.95rem;display:flex;align-items:center;justify-content:center;';
      logoEl.parentElement.insertBefore(logoWrap, logoEl);
    }
    logoWrap.textContent = opp.logoLetter || opp.company[0];
    logoWrap.style.display = 'flex';
  } else if (logoWrap) {
    logoWrap.style.display = 'none';
  }

  document.getElementById('mpcType').textContent = TYPE_LABELS[opp.type] || opp.type;
  document.getElementById('mpcTitle').textContent = opp.title;
  document.getElementById('mpcCompany').textContent = opp.company + ' · ' + opp.cityLabel;

  const favBtn = document.getElementById('mpcFavBtn');
  favBtn.classList.toggle('active', isFav(opp.id));

  const tagsEl = document.getElementById('mpcTags');
  tagsEl.innerHTML = opp.tags.slice(0, 5).map(t =>
    `<span class="mpc__tag">${t}</span>`
  ).join('');

  document.getElementById('mpcFormat').textContent = FORMAT_LABELS[opp.format] || opp.format;
  document.getElementById('mpcGrade').textContent = GRADE_LABELS[opp.grade] || opp.grade;

  const salaryEl = document.getElementById('mpcSalary');
  if (opp.salaryMin) {
    salaryEl.textContent = `${(opp.salaryMin/1000).toFixed(0)}–${(opp.salaryMax/1000).toFixed(0)}к ₽`;
    salaryEl.style.display = '';
  } else if (opp.prize) {
    salaryEl.textContent = opp.prize;
    salaryEl.style.display = '';
  } else {
    salaryEl.style.display = 'none';
  }

  document.getElementById('mpcDesc').textContent = opp.description;

  const deadlineEl = document.getElementById('mpcDeadline');
  if (opp.eventDate) {
    deadlineEl.textContent = formatDate(opp.eventDate);
  } else if (opp.deadline) {
    deadlineEl.textContent = `До ${formatDate(opp.deadline)}`;
  } else {
    deadlineEl.textContent = '';
  }

  card.classList.add('active');

  if (map && opp.lat && opp.lng) {
    map.panTo([opp.lat, opp.lng], {
      flying: true,
      duration: 250
    });
  }
}

function closeMapPopup() {
  document.getElementById('mapPopupCard').classList.remove('active');
  currentPopupId = null;
}

function toggleFavFromPopup() {
  if (currentPopupId === null) return;
  toggleFav(currentPopupId);
  const favBtn = document.getElementById('mpcFavBtn');
  favBtn.classList.toggle('active', isFav(currentPopupId));
  refreshMarkerFav(currentPopupId);

  if (document.getElementById('favOnly')?.checked) {
    applyFilters();
  }
}

function openVacancyCard(id) {
  window.location.href = `pages/vacancy.html?id=${id}`;
}

function applyToVacancy(id) {
  const opp = OPPORTUNITIES.find(o => o.id === id);
  if (!opp) return;
  if (opp.applicationType === 'external' && opp.applicationUrl) {
    window.open(opp.applicationUrl, '_blank', 'noopener');
  } else {
    showToast('Отклик отправлен', 'success');
    closeMapPopup();
  }
}

function formatDate(str) {
  if (!str) return '';
  const d = new Date(str);
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
}

function refreshMapViewport() {
  if (map?.container?.fitToViewport) {
    map.container.fitToViewport();
  }
}
