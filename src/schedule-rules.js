export const LANGUAGES = ['en', 'es', 'va', 'de', 'fr', 'nl'];

export const WASTE_TYPES = [
  {
    id: 'organic',
    icon: 'icon-leaf',
    source: 'https://www.javea.com/en/xabia-actualiza-los-horarios-para-tirar-la-basura-y-advierte-habra-sanciones/',
  },
  {
    id: 'general',
    icon: 'icon-bin',
    source: 'https://www.javea.com/en/xabia-actualiza-los-horarios-para-tirar-la-basura-y-advierte-habra-sanciones/',
  },
  {
    id: 'glass',
    icon: 'icon-glass',
    source: 'https://www.javea.com/en/xabia-actualiza-los-horarios-para-tirar-la-basura-y-advierte-habra-sanciones/',
  },
  {
    id: 'recycling',
    icon: 'icon-recycle',
    source: 'https://www.ajxabia.com/ver/1284/recogida-de-residuos.html',
  },
  {
    id: 'bulky',
    icon: 'icon-sofa',
    source: 'https://www.ajxabia.com/ver/1282/ecoparc.html',
  },
];

export function normalizeLanguage(value = 'en') {
  const normal = String(value).toLowerCase().slice(0, 2);
  return LANGUAGES.includes(normal) ? normal : 'en';
}

export function isSummer(date) {
  const year = date.getFullYear();
  const start = new Date(year, 4, 1, 0, 0, 0, 0);
  const end = new Date(year, 8, 30, 23, 59, 59, 999);
  return date >= start && date <= end;
}

export function isWithinWindow(date, startHour, startMinute, endHour, endMinute) {
  const current = date.getHours() * 60 + date.getMinutes();
  const start = startHour * 60 + startMinute;
  const end = endHour * 60 + endMinute;
  if (end >= start) return current >= start && current <= end;
  return current >= start || current <= end;
}

export function getWasteStatuses(date) {
  const summer = isSummer(date);
  const householdAllowed = summer
    ? isWithinWindow(date, 21, 0, 23, 59)
    : isWithinWindow(date, 19, 0, 23, 59);
  const glassAllowed = !isWithinWindow(date, 23, 0, 8, 0);

  return {
    summer,
    statuses: [
      {
        id: 'organic',
        state: householdAllowed ? 'allowed' : 'blocked',
        window: summer ? '21:00-24:00' : '19:00-24:00',
      },
      {
        id: 'general',
        state: householdAllowed ? 'allowed' : 'blocked',
        window: summer ? '21:00-24:00' : '19:00-24:00',
      },
      {
        id: 'glass',
        state: glassAllowed ? 'allowed' : 'blocked',
        window: '08:00-23:00',
      },
      {
        id: 'recycling',
        state: 'allowed',
        window: 'Verify local container signage',
      },
      {
        id: 'bulky',
        state: 'check',
        window: 'Ecoparc / municipal guidance',
      },
    ],
  };
}

export function dateFromSliderOffset(offset, now = new Date()) {
  return new Date(now.getTime() + Number(offset) * 15 * 60 * 1000);
}
