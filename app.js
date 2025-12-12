/* app.js - простая клиентская логика для каталога и переводов */
const TRANSLATIONS = {
  ru: {
    "hero.title":"Через игру — в будущее",
    "hero.subtitle":"Развивающая образовательная система для детей: когнитивное, социальное и эмоциональное развитие через игру.",
    "hero.cta1":"Посмотреть игры",
    "hero.cta2":"Узнать больше",
    "why.title":"Почему Intellectum?",
    "why.comprehensive.title":"Комплексное развитие",
    "why.comprehensive.text":"Развиваем мышление, эмоциональный интеллект и навыки командной работы.",
    "why.motivation.title":"Мотивация",
    "why.motivation.text":"Обучение через игру — ребёнок учится быстрее и с удовольствием.",
    "why.practical.title":"Практичность",
    "why.practical.text":"Игры показывают, как применять знания на практике.",
    "lifeSkills.title":"Карта жизненных навыков",
    "skills.thinking":"Критическое мышление",
    "skills.communication":"Коммуникация",
    "skills.planning":"Планирование",
    "skills.spatial":"Пространственное восприятие",
    "catalog.title":"Наши продукты",
    "filters.age.all":"Все возрасты",
    "filters.age.5":"5+",
    "filters.age.8":"8+",
    "filters.type.all":"Все типы",
    "filters.type.logic":"Логика",
    "filters.type.geometry":"Геометрия",
    "filters.type.strategy":"Стратегия",
    "filters.clear":"Сброс",
    "method.title":"Методология и научная основа",
    "method.text":"Система основана на теориях Пиаже, Выготского и Скиннера. Игры развивают навыки XXI века и социально-эмоциональные умения.",
    "method.skills.critical":"Критическое мышление (Critical Thinking)",
    "method.skills.coordination":"Координация глаз и рук (Hand-eye coordination)",
    "method.skills.spatial":"Пространственное восприятие (Spatial perception)",
    "contacts.title":"Контакты и партнёрство",
    "contacts.lead":"Предложения для школ и образовательных центров — напишите нам.",
    "form.name":"Имя",
    "form.email":"Email",
    "form.message":"Сообщение",
    "form.send":"Отправить"
  },
  kz: {
    // Minimal KZ translations as example; добавить полный перевод при необходимости
    "hero.title":"Ойын арқылы — болашаққа",
    "hero.subtitle":"Балалар үшін дамытушы білім беру жүйесі: когнитивтік, әлеуметтік және эмоционалдық даму арқылы ойын.",
    "hero.cta1":"Ойындарды қарау",
    "hero.cta2":"Көбірек білу",
    "why.title":"Неліктен Intellectum?",
    "why.comprehensive.title":"Кешенді даму",
    "why.comprehensive.text":"Ойлау, эмоционалдық интеллект және командалық жұмыс дағдыларын дамытамыз.",
    "why.motivation.title":"Мотивация",
    "why.motivation.text":"Ойын арқылы оқу — бала тезірек және қызыға оқиды.",
    "why.practical.title":"Практикалық",
    "why.practical.text":"Ойындар білімді практикада қалай қолдануға болатынын көрсетеді.",
    "lifeSkills.title":"Өмірлік дағдылар картасы",
    "skills.thinking":"Сын тұрғысынан ойлау",
    "skills.communication":"Коммуникация",
    "skills.planning":"Жоспарлау",
    "skills.spatial":"Кеңістікті қабылдау",
    "catalog.title":"Өнімдеріміз",
    "filters.age.all":"Барлық жастағы",
    "filters.age.5":"5+",
    "filters.age.8":"8+",
    "filters.type.all":"Барлық түрлері",
    "filters.type.logic":"Логика",
    "filters.type.geometry":"Геометрия",
    "filters.type.strategy":"Стратегия",
    "filters.clear":"Болдырмау",
    "method.title":"Әдістеме және ғылыми негіз",
    "method.text":"Жүйе Пиаже, Выготский және Скиннер теорияларына негізделген. Ойындар XXI ғасыр дағдыларын және әлеуметтік-эмоционалды дағдыларды дамытады.",
    "method.skills.critical":"Сын тұрғысынан ойлау (Critical Thinking)",
    "method.skills.coordination":"Көз-қол координациясы (Hand-eye coordination)",
    "method.skills.spatial":"Кеңістікті қабылдау (Spatial perception)",
    "contacts.title":"Байланыс және серіктестік",
    "contacts.lead":"Мектептер мен білім орталықтары үшін ұсыныстар — бізге жазыңыз.",
    "form.name":"Аты",
    "form.email":"Электрондық пошта",
    "form.message":"Хабарлама",
    "form.send":"Жіберу"
  }
};

const DEFAULT_LANG = 'ru';
let LANG = localStorage.getItem('site_lang') || DEFAULT_LANG;

const GAMES = [
  {
    id: 'spido',
    title: 'SPIDO',
    age: '5+',
    players: '2-4',
    types: ['logic'],
    thumb: 'assets/games/spido.jpg',
    description: 'Командная игра на сопоставление цветов и фигур. Развивает абстрактное мышление и эмпатию.',
    skills: ['Критическое мышление','Командная работа','Концентрация'],
    gallery: ['assets/games/spido-1.jpg','assets/games/spido-2.jpg']
  },
  {
    id: 'matrix',
    title: 'MATRIX',
    age: '8+',
    players: '1-4',
    types: ['logic'],
    thumb: 'assets/games/matrix.jpg',
    description: 'Матрица, объединяющая арифметику, геометрию и логику.',
    skills: ['Математическое мышление','Память','Концентрация'],
    gallery: []
  },
  {
    id: 'formus',
    title: 'FORMUS',
    age: '8+',
    players: '1-4',
    types: ['geometry'],
    thumb: 'assets/games/formus.jpg',
    description: '3D фигуры и геометрия. Пробуждает интерес к инженерии и дизайну.',
    skills: ['Пространственное восприятие','Креативность'],
    gallery: []
  }
  // Добавь остальные игры по ТЗ по аналогии
];

function t(key){
  return (TRANSLATIONS[LANG] && TRANSLATIONS[LANG][key]) || TRANSLATIONS.ru[key] || key;
}

/* i18n: перевести все элементы data-i18n */
function applyTranslations(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // also update any select option text (they have data-i18n on options)
}

/* render games list */
function renderGames(filter={}){
  const container = document.getElementById('gamesList');
  container.innerHTML = '';
  let list = GAMES.slice();

  if(filter.age && filter.age !== 'all'){
    list = list.filter(g => g.age === filter.age);
  }
  if(filter.type && filter.type !== 'all'){
    list = list.filter(g => g.types.includes(filter.type));
  }

  if(list.length === 0){
    container.innerHTML = `<p>Пока нет игр по запросу.</p>`;
    return;
  }

  for(const g of list){
    const card = document.createElement('article');
    card.className = 'card game-card';
    card.innerHTML = `
      <div class="game-thumb" role="img" aria-label="${g.title}">${g.title[0]}</div>
      <div class="game-info">
        <h4>${g.title}</h4>
        <div class="badges">
          <span class="badge">${g.age}</span>
          <span class="badge">${g.players} игрок(ов)</span>
        </div>
        <p style="color:var(--muted);margin-top:8px">${g.description}</p>
        <div style="margin-top:8px">
          <button class="btn" data-action="view" data-id="${g.id}">Подробнее</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  }
}

/* show game detail in modal or new section (упрощённо: alert или навигация на /#game-id) */
function showGameDetail(id){
  const g = GAMES.find(x=>x.id===id);
  if(!g) return;
  // Простая реализация: заменить контент каталога на детальную карточку
  const container = document.getElementById('gamesList');
  container.innerHTML = `
    <div class="card">
      <button class="btn" id="backToCatalog">← Назад</button>
      <h3>${g.title}</h3>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <div style="min-width:200px;">
          <img src="${g.thumb}" alt="${g.title}" style="width:100%;border-radius:8px" />
        </div>
        <div style="flex:1">
          <p>${g.description}</p>
          <p><strong>Возраст:</strong> ${g.age}</p>
          <p><strong>Игроки:</strong> ${g.players}</p>
          <p><strong>Навыки:</strong> ${g.skills.join(', ')}</p>
          <div style="margin-top:12px">
            <a class="btn primary" href="#" download>Скачать правила (PDF)</a>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById('backToCatalog').addEventListener('click', ()=>{
    renderGames(getCurrentFilters());
  });
}

/* filters */
function getCurrentFilters(){
  const age = document.getElementById('filterAge').value;
  const type = document.getElementById('filterType').value;
  return {age,type};
}

function initFilters(){
  document.getElementById('filterAge').addEventListener('change', ()=>{
    renderGames(getCurrentFilters());
  });
  document.getElementById('filterType').addEventListener('change', ()=>{
    renderGames(getCurrentFilters());
  });
  document.getElementById('clearFilters').addEventListener('click', ()=>{
    document.getElementById('filterAge').value='all';
    document.getElementById('filterType').value='all';
    renderGames(getCurrentFilters());
  });
}

/* SPA navigation basic */
function initNavigation(){
  document.querySelectorAll('[data-link]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const target = btn.getAttribute('data-link');
      document.querySelectorAll('main > section').forEach(s=> s.style.display = s.id===target ? 'block' : 'none');
      window.scrollTo({top:0,behavior:'smooth'});
      // close mobile menu
      const mobile = document.getElementById('mobileMenu');
      if(mobile) mobile.hidden = true;
    });
  });
  // show initial section
  document.querySelectorAll('main > section').forEach(s=> s.style.display = s.id==='home' ? 'block' : 'none');

  // mobile menu toggle
  const mt = document.querySelector('.menu-toggle');
  mt && mt.addEventListener('click', ()=>{
    const mm = document.getElementById('mobileMenu');
    if(mm.hidden){ mm.hidden = false; mt.setAttribute('aria-expanded','true'); }
    else { mm.hidden = true; mt.setAttribute('aria-expanded','false'); }
  });
}

/* delegating game card actions */
document.addEventListener('click', (e)=>{
  const v = e.target.closest('[data-action="view"]');
  if(v) { showGameDetail(v.dataset.id); }
});

/* contact form demo */
document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Спасибо! Ваше сообщение отправлено (демо).');
  e.target.reset();
});

/* language toggle */
function initLang(){
  const toggle = document.getElementById('langToggle');
  toggle.addEventListener('click', ()=>{
    LANG = LANG === 'ru' ? 'kz' : 'ru';
    localStorage.setItem('site_lang', LANG);
    applyTranslations();
  });
  applyTranslations();
}

function init(){
  initNavigation();
  initFilters();
  initLang();
  renderGames({});
  // apply translations for initial render
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', init);
