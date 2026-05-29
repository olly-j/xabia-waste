import { I18N } from './src/translations.js';
import {
  WASTE_TYPES,
  dateFromSliderOffset,
  getWasteStatuses,
  normalizeLanguage,
} from './src/schedule-rules.js';

const elements = {
  html: document.documentElement,
  season: document.getElementById('season-label'),
  time: document.getElementById('current-time'),
  date: document.getElementById('current-date'),
  slider: document.getElementById('time-slider'),
  output: document.getElementById('slider-output'),
  wasteList: document.getElementById('waste-list'),
  detailsGrid: document.getElementById('details-grid'),
  languageButtons: [...document.querySelectorAll('[data-lang]')],
};

const storedLanguage = localStorage.getItem('lang');
const urlLanguage = new URLSearchParams(location.search).get('lang');
const browserLanguage = navigator.language;

const state = {
  lang: normalizeLanguage(urlLanguage || storedLanguage || browserLanguage),
  now: new Date(),
};

function translate(key, params = {}) {
  const dictionary = I18N[state.lang] || I18N.en;
  const value = dictionary[key] || I18N.en[key] || key;
  return Object.entries(params).reduce(
    (text, [name, replacement]) => text.replace(`{${name}}`, replacement),
    value
  );
}

function formatTime(date) {
  return new Intl.DateTimeFormat(state.lang, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function formatDateLabel(date) {
  const today = new Date(state.now.getFullYear(), state.now.getMonth(), state.now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((target - today) / 86_400_000);

  if (diffDays === 0) return translate('today');
  if (diffDays === 1) return translate('tomorrow');
  if (diffDays === -1) return translate('yesterday');

  return new Intl.DateTimeFormat(state.lang, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function statusLabel(status) {
  return translate(status.state);
}

function formatOffset(value) {
  const minutes = Number(value) * 15;
  if (minutes === 0) return translate('now');
  const sign = minutes > 0 ? '+' : '-';
  const absolute = Math.abs(minutes);
  const hours = Math.floor(absolute / 60);
  const remainder = absolute % 60;
  if (hours && remainder) return `${sign}${hours}h ${remainder}m`;
  if (hours) return `${sign}${hours}h`;
  return `${sign}${remainder}m`;
}

function wasteById(id) {
  return WASTE_TYPES.find((type) => type.id === id);
}

function renderStaticTranslations() {
  elements.html.lang = state.lang === 'va' ? 'ca' : state.lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = translate(node.dataset.i18n);
  });
  elements.languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === state.lang;
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function renderDetails() {
  elements.detailsGrid.replaceChildren(
    ...WASTE_TYPES.map((type) => {
      const article = document.createElement('article');
      article.className = 'detail-card';
      article.innerHTML = `
        <svg class="detail-icon" aria-hidden="true"><use href="#${type.icon}"></use></svg>
        <h3>${translate(`${type.id}_name`)}</h3>
        <p>${translate(`${type.id}_desc`)}</p>
      `;
      return article;
    })
  );
}

function renderWasteStatus(date) {
  const { summer, statuses } = getWasteStatuses(date);
  elements.season.textContent = summer ? translate('summer') : translate('winter');
  elements.time.textContent = formatTime(date);
  elements.date.textContent = formatDateLabel(date);
  elements.output.textContent = formatOffset(elements.slider.value);

  elements.wasteList.replaceChildren(
    ...statuses.map((status) => {
      const type = wasteById(status.id);
      const item = document.createElement('li');
      item.className = 'status-item';
      item.innerHTML = `
        <svg class="status-icon" aria-hidden="true"><use href="#${type.icon}"></use></svg>
        <span>
          <span class="status-name">${translate(`${status.id}_name`)}</span>
          <span class="status-note">${translate('status_note', {
            window: status.window,
          })}</span>
        </span>
        <span class="status-badge ${status.state}">${statusLabel(status)}</span>
      `;
      return item;
    })
  );
}

function update() {
  const date = dateFromSliderOffset(elements.slider.value, state.now);
  renderWasteStatus(date);
}

function setLanguage(language) {
  state.lang = normalizeLanguage(language);
  localStorage.setItem('lang', state.lang);
  renderStaticTranslations();
  renderDetails();
  update();
}

elements.languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

elements.slider.addEventListener('input', update);

renderStaticTranslations();
renderDetails();
update();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // The app still works online if service worker registration fails.
    });
  });
}
