/**
 * ТРАМПЛИН — DATA.JS
 * Mock dataset: vacancies, internships, events
 * Full content model per ТЗ
 */

// ===================== SYSTEM TAGS =====================
const SYSTEM_TAGS = {
  languages: [
    'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Go', 'Rust',
    'Kotlin', 'Swift', 'PHP', 'Ruby', 'Scala', 'R', 'MATLAB', '1C'
  ],
  frontend: [
    'React', 'Vue.js', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte',
    'HTML', 'CSS', 'SASS/SCSS', 'Tailwind CSS', 'Bootstrap', 'jQuery'
  ],
  backend: [
    'Node.js', 'Django', 'FastAPI', 'Flask', 'Spring Boot', 'ASP.NET',
    'Laravel', 'NestJS', 'Express.js', 'GraphQL', 'REST API', 'gRPC'
  ],
  mobile: [
    'React Native', 'Flutter', 'Android', 'iOS', 'Xamarin', 'Ionic'
  ],
  devops: [
    'Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub', 'GitVerse',
    'Jenkins', 'GitLab CI', 'GitHub Actions', 'Ansible', 'Terraform',
    'AWS', 'GCP', 'Azure', 'Linux', 'Nginx', 'Apache'
  ],
  data: [
    'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Keras',
    'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter', 'Apache Spark',
    'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch',
    'Apache Kafka', 'ClickHouse', 'BigQuery', 'Power BI', 'Tableau'
  ],
  qa: [
    'QA', 'Selenium', 'Cypress', 'Jest', 'Pytest', 'JUnit',
    'Postman', 'Apache JMeter', 'BDD', 'TDD', 'Manual Testing'
  ],
  tools: [
    'Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Jira', 'Confluence',
    'Trello', 'Notion', 'Slack', 'VS Code', 'IntelliJ IDEA', 'Unity', 'Unreal Engine'
  ],
  soft: [
    'Teamwork', 'Communication', 'Problem Solving', 'Critical Thinking',
    'Time Management', 'Adaptability', 'Leadership', 'Creativity', 'English B2+'
  ],
  grades: ['Intern', 'Junior', 'Middle', 'Senior', 'Lead'],
  formats: ['Офис', 'Удалённо', 'Гибрид', 'Подработка', 'Полная занятость', 'Частичная занятость']
};

// All tags flat list
const ALL_TECH_TAGS = [
  ...SYSTEM_TAGS.languages,
  ...SYSTEM_TAGS.frontend,
  ...SYSTEM_TAGS.backend,
  ...SYSTEM_TAGS.mobile,
  ...SYSTEM_TAGS.devops,
  ...SYSTEM_TAGS.data,
  ...SYSTEM_TAGS.qa,
  ...SYSTEM_TAGS.tools
];

// ===================== MOCK OPPORTUNITIES =====================
const OPPORTUNITIES = [
  {
    id: 1,
    type: 'vacancy',
    status: 'active',
    title: 'Frontend Developer (Junior)',
    company: 'Яндекс',
    companyId: 1,
    logo: '',
    logoLetter: 'Я',
    description: 'Ищем Junior Frontend разработчика в команду Яндекс.Маркет. Будешь работать с React, TypeScript, участвовать в code review и развиваться вместе с командой.',
    fullDescription: `Мы ищем талантливого Junior Frontend разработчика, который хочет строить карьеру в крупной технологической компании.

Что предстоит делать:
— Разрабатывать новые фичи для Яндекс.Маркет
— Участвовать в code review
— Писать тесты (Jest, React Testing Library)
— Оптимизировать производительность интерфейса

Требования:
— Знание HTML, CSS, JavaScript ES6+
— Базовый опыт с React
— Понимание Git
— Желание учиться и развиваться`,
    tags: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Git'],
    grade: 'junior',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 90000,
    salaryMax: 130000,
    salaryCurrency: '₽',
    deadline: '2026-05-01',
    published: '2026-03-15',
    views: 1240,
    applications: 87,
    lat: 55.7348,
    lng: 37.5882,
    address: 'ул. Льва Толстого, 16, Москва',
    isVerified: true,
    isFeatured: true,
    applicationType: 'platform',
    contactEmail: 'hr@yandex.ru',
    requiredSkills: ['React', 'TypeScript', 'JavaScript'],
    preferredSkills: ['Next.js', 'GraphQL'],
    experience: '0–1 год',
    education: 'Высшее (IT-специальность)',
    relocation: false,
    testTask: true,
    testTaskDesc: 'Небольшое тестовое задание (4–6 часов)',
  },
  {
    id: 2,
    type: 'internship',
    status: 'active',
    title: 'Python-разработчик (стажёр)',
    company: 'Сбер',
    companyId: 2,
    logo: '',
    logoLetter: 'С',
    description: 'Оплачиваемая стажировка в команде платформенных сервисов Сбербанка. 3 месяца, возможен оффер.',
    fullDescription: `6-месячная оплачиваемая стажировка в Sber DevOps Platform.

Задачи:
— Написание микросервисов на FastAPI
— Работа с PostgreSQL и Redis
— Участие в ежедневных стендапах
— Код-ревью и работа в команде по Scrum

Идеальный кандидат:
— Студент 3–5 курса IT-специальности
— Знает Python (Django/FastAPI как плюс)
— Имеет базовый опыт с SQL
— Понимает принципы REST API`,
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Git'],
    grade: 'intern',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 60000,
    salaryMax: 80000,
    salaryCurrency: '₽',
    deadline: '2026-04-15',
    published: '2026-03-10',
    views: 2050,
    applications: 234,
    lat: 55.7558,
    lng: 37.6176,
    address: 'ул. Вавилова, 19, Москва',
    isVerified: true,
    isFeatured: true,
    applicationType: 'platform',
    contactEmail: 'internship@sber.ru',
    requiredSkills: ['Python', 'Git'],
    preferredSkills: ['FastAPI', 'Docker'],
    experience: '0 лет',
    education: 'Студент 3–5 курса',
    relocation: false,
    testTask: false,
  },
  {
    id: 3,
    type: 'event',
    eventType: 'hackathon',
    status: 'active',
    title: 'AI Hackathon 2026 by Сбер',
    company: 'Сбер',
    companyId: 2,
    logo: '',
    logoLetter: 'С',
    description: '48-часовой хакатон по искусственному интеллекту. Призовой фонд — 2 000 000 ₽. Лучшие команды получат офферы.',
    fullDescription: `AI Hackathon 2026 — крупнейший студенческий хакатон по ИИ в России.

Что вас ждёт:
— 48 часов разработки
— Менторы из Сбера
— Призовой фонд 2 000 000 ₽
— Офферы для топ-команд
— Нетворкинг с индустрией

Треки:
1. Computer Vision
2. NLP / LLM-приложения
3. FinTech AI
4. Healthcare AI

Кто может участвовать: студенты и аспиранты любой специальности`,
    tags: ['Machine Learning', 'Python', 'TensorFlow', 'PyTorch'],
    grade: 'intern',
    format: 'office',
    city: 'moscow',
    cityLabel: 'Москва',
    salaryMin: null,
    salaryMax: null,
    prize: '2 000 000 ₽',
    eventDate: '2026-04-24',
    eventDateEnd: '2026-04-26',
    deadline: '2026-04-20',
    published: '2026-03-01',
    views: 5420,
    applications: 890,
    lat: 55.7488,
    lng: 37.5400,
    address: 'Технодом, Москва',
    isVerified: true,
    isFeatured: true,
    applicationType: 'external',
    applicationUrl: 'https://hackathon.sber.ru',
    teamSize: '2–4 человека',
    registrationOpen: true,
  },
  {
    id: 4,
    type: 'vacancy',
    status: 'active',
    title: 'Backend Developer (Java)',
    company: 'Тинькофф',
    companyId: 3,
    logo: '',
    logoLetter: 'Т',
    description: 'Разработка высоконагруженных финтех-сервисов на Java/Spring. Отличная возможность для старта карьеры в финтехе.',
    fullDescription: 'Полное описание вакансии Backend Developer в Тинькофф...',
    tags: ['Java', 'Spring Boot', 'Kotlin', 'PostgreSQL', 'Kafka'],
    grade: 'junior',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 100000,
    salaryMax: 150000,
    salaryCurrency: '₽',
    deadline: '2026-05-15',
    published: '2026-03-18',
    views: 980,
    applications: 65,
    lat: 55.7814,
    lng: 37.6481,
    address: 'м. Павелецкая, Москва',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
    requiredSkills: ['Java', 'Spring Boot'],
    preferredSkills: ['Kotlin', 'Apache Kafka'],
    experience: '0–1 год',
  },
  {
    id: 5,
    type: 'vacancy',
    status: 'active',
    title: 'Mobile Developer (iOS)',
    company: 'VK',
    companyId: 4,
    logo: '',
    logoLetter: 'VK',
    description: 'Разработка iOS-приложений VK. Swift, UIKit, SwiftUI. Работа в гибридном формате.',
    fullDescription: 'Полное описание вакансии iOS Developer в VK...',
    tags: ['Swift', 'iOS', 'SwiftUI', 'UIKit', 'Git'],
    grade: 'junior',
    format: 'hybrid',
    city: 'spb',
    cityLabel: 'Санкт-Петербург (гибрид)',
    salaryMin: 110000,
    salaryMax: 160000,
    salaryCurrency: '₽',
    deadline: '2026-04-30',
    published: '2026-03-20',
    views: 760,
    applications: 43,
    lat: 59.9311,
    lng: 30.3609,
    address: 'ул. Херсонская, 12–14, СПб',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 6,
    type: 'vacancy',
    status: 'active',
    title: 'Data Analyst (Intern)',
    company: 'Ozon',
    companyId: 5,
    logo: '',
    logoLetter: 'O',
    description: 'Стажировка в команде аналитики Ozon. Работа с BigQuery, SQL, BI-инструментами.',
    fullDescription: 'Полное описание вакансии Data Analyst в Ozon...',
    tags: ['SQL', 'Python', 'Power BI', 'BigQuery', 'Pandas'],
    grade: 'intern',
    format: 'remote',
    city: 'remote',
    cityLabel: 'Удалённо',
    salaryMin: 50000,
    salaryMax: 70000,
    salaryCurrency: '₽',
    deadline: '2026-04-10',
    published: '2026-03-12',
    views: 1890,
    applications: 156,
    lat: 55.7512,
    lng: 37.8000,
    address: 'Удалённо (офис в Москве)',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 7,
    type: 'event',
    eventType: 'meetup',
    status: 'active',
    title: 'IT Meetup: Карьера в Tech 2026',
    company: 'Трамплин',
    companyId: 0,
    logo: '',
    logoLetter: 'TP',
    description: 'Встреча студентов и работодателей. Доклады, нетворкинг, демо-дни. Бесплатно для студентов.',
    fullDescription: 'Полное описание митапа...',
    tags: ['Teamwork', 'Communication', 'Leadership'],
    grade: 'intern',
    format: 'office',
    city: 'moscow',
    cityLabel: 'Москва',
    salaryMin: null,
    salaryMax: null,
    prize: null,
    eventDate: '2026-04-12',
    eventDateEnd: '2026-04-12',
    deadline: '2026-04-11',
    published: '2026-03-05',
    views: 3200,
    applications: 340,
    lat: 55.7514,
    lng: 37.6055,
    address: 'Цифровое деловое пространство, Москва',
    isVerified: true,
    isFeatured: true,
    applicationType: 'platform',
    isFree: true,
  },
  {
    id: 8,
    type: 'vacancy',
    status: 'active',
    title: 'QA Engineer (Junior)',
    company: 'Kaspersky',
    companyId: 6,
    logo: '',
    logoLetter: 'K',
    description: 'Тестирование продуктов информационной безопасности. Ручное и автоматизированное тестирование.',
    fullDescription: 'Полное описание вакансии QA в Kaspersky...',
    tags: ['QA', 'Python', 'Selenium', 'Pytest', 'Linux'],
    grade: 'junior',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 85000,
    salaryMax: 120000,
    salaryCurrency: '₽',
    deadline: '2026-05-01',
    published: '2026-03-21',
    views: 540,
    applications: 38,
    lat: 55.6984,
    lng: 37.3961,
    address: 'ул. Ленинградское ш., Москва',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 9,
    type: 'vacancy',
    status: 'active',
    title: 'DevOps Engineer (Стажёр)',
    company: 'Авито',
    companyId: 7,
    logo: '',
    logoLetter: 'А',
    description: 'Оплачиваемая стажировка в DevOps-команде Авито. Docker, Kubernetes, CI/CD.',
    fullDescription: 'Полное описание стажировки DevOps в Авито...',
    tags: ['Docker', 'Kubernetes', 'CI/CD', 'Python', 'Linux', 'Git'],
    grade: 'intern',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 70000,
    salaryMax: 90000,
    salaryCurrency: '₽',
    deadline: '2026-04-25',
    published: '2026-03-19',
    views: 820,
    applications: 72,
    lat: 55.7954,
    lng: 37.4840,
    address: 'ул. Врубеля, 4, Москва',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 10,
    type: 'vacancy',
    status: 'active',
    title: 'UI/UX Designer (Стажёр)',
    company: '1С',
    companyId: 8,
    logo: '',
    logoLetter: '1С',
    description: 'Проектирование интерфейсов корпоративных продуктов 1С. Figma, прототипирование, юзертесты.',
    fullDescription: 'Полное описание вакансии дизайнера в 1С...',
    tags: ['Figma', 'Adobe XD', 'UI/UX', 'Teamwork'],
    grade: 'intern',
    format: 'office',
    city: 'moscow',
    cityLabel: 'Москва',
    salaryMin: 55000,
    salaryMax: 75000,
    salaryCurrency: '₽',
    deadline: '2026-04-28',
    published: '2026-03-17',
    views: 430,
    applications: 29,
    lat: 55.8281,
    lng: 37.4353,
    address: 'ул. Дмитровское ш., 9, Москва',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 11,
    type: 'vacancy',
    status: 'active',
    title: 'Full Stack Developer',
    company: 'Иннополис',
    companyId: 9,
    logo: '',
    logoLetter: 'И',
    description: 'Разработка web-приложений для умного города. React + Node.js + PostgreSQL.',
    fullDescription: 'Полное описание...',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'TypeScript'],
    grade: 'junior',
    format: 'hybrid',
    city: 'kazan',
    cityLabel: 'Казань (гибрид)',
    salaryMin: 80000,
    salaryMax: 110000,
    salaryCurrency: '₽',
    deadline: '2026-05-10',
    published: '2026-03-22',
    views: 340,
    applications: 21,
    lat: 55.7517,
    lng: 49.1821,
    address: 'Иннополис, Казань',
    isVerified: true,
    isFeatured: false,
    applicationType: 'platform',
  },
  {
    id: 12,
    type: 'internship',
    status: 'active',
    title: 'ML Engineer (Стажёр)',
    company: 'Яндекс',
    companyId: 1,
    logo: '',
    logoLetter: 'Я',
    description: 'Оплачиваемая стажировка в Яндекс Исследования. Работа с LLM, RAG, FineTuning.',
    fullDescription: 'Полное описание...',
    tags: ['Python', 'Machine Learning', 'PyTorch', 'Deep Learning', 'NLP'],
    grade: 'intern',
    format: 'hybrid',
    city: 'moscow',
    cityLabel: 'Москва (гибрид)',
    salaryMin: 80000,
    salaryMax: 110000,
    salaryCurrency: '₽',
    deadline: '2026-04-20',
    published: '2026-03-14',
    views: 3100,
    applications: 445,
    lat: 55.7350,
    lng: 37.5890,
    address: 'ул. Льва Толстого, 16, Москва',
    isVerified: true,
    isFeatured: true,
    applicationType: 'platform',
  },
];

// ===================== LOCAL STORAGE HELPERS =====================
const Storage = {
  get: (key, def = null) => {
    try {
      const v = localStorage.getItem('tramplin_' + key);
      return v ? JSON.parse(v) : def;
    } catch { return def; }
  },
  set: (key, val) => {
    try { localStorage.setItem('tramplin_' + key, JSON.stringify(val)); } catch {}
  }
};

// ===================== FAVOURITES =====================
let favourites = Storage.get('favourites', []);

function isFav(id) {
  return favourites.includes(id);
}

function toggleFav(id) {
  if (isFav(id)) {
    favourites = favourites.filter(f => f !== id);
    showToast('Удалено из избранного', 'info');
  } else {
    favourites.push(id);
    showToast('Добавлено в избранное', 'success');
  }
  Storage.set('favourites', favourites);
  return isFav(id);
}

// ===================== TOAST — singleton / queue =====================
(function() {
  var _queue = [];
  var _active = false;

  function _show(msg, type, duration) {
    var toast = document.getElementById('toast');
    if (!toast) { _active = false; _next(); return; }
    _active = true;
    toast.textContent = msg;
    toast.className = 'toast toast--' + type + ' show';
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function() {
      toast.className = 'toast';
      _active = false;
      setTimeout(_next, 260);   // wait for fade-out transition
    }, duration);
  }

  function _next() {
    if (_active || !_queue.length) return;
    var item = _queue.shift();
    _show(item.msg, item.type, item.duration);
  }

  window.showToast = function showToast(msg, type, duration) {
    type = type || 'info';
    duration = duration || 3000;
    // deduplicate: skip if same message already queued or active
    var toast = document.getElementById('toast');
    if (_active && toast && toast.textContent === msg) return;
    for (var i = 0; i < _queue.length; i++) { if (_queue[i].msg === msg) return; }
    if (_active) {
      _queue.push({ msg: msg, type: type, duration: duration });
    } else {
      _show(msg, type, duration);
    }
  };
})();
