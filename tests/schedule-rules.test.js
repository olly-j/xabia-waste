import test from 'node:test';
import assert from 'node:assert/strict';
import { dateFromSliderOffset, getWasteStatuses, isSummer, isWithinWindow, normalizeLanguage } from '../src/schedule-rules.js';

test('summer season includes May through September', () => {
  assert.equal(isSummer(new Date('2026-05-01T00:00:00')), true);
  assert.equal(isSummer(new Date('2026-09-30T23:59:00')), true);
  assert.equal(isSummer(new Date('2026-10-01T00:00:00')), false);
});

test('window helper supports ranges that cross midnight', () => {
  assert.equal(isWithinWindow(new Date('2026-01-01T23:30:00'), 23, 0, 8, 0), true);
  assert.equal(isWithinWindow(new Date('2026-01-01T07:59:00'), 23, 0, 8, 0), true);
  assert.equal(isWithinWindow(new Date('2026-01-01T12:00:00'), 23, 0, 8, 0), false);
});

test('household waste windows switch by season', () => {
  const winter = getWasteStatuses(new Date('2026-01-15T19:15:00')).statuses;
  const summerEarly = getWasteStatuses(new Date('2026-07-15T20:45:00')).statuses;
  const summerOpen = getWasteStatuses(new Date('2026-07-15T21:15:00')).statuses;

  assert.equal(winter.find((item) => item.id === 'general').state, 'allowed');
  assert.equal(summerEarly.find((item) => item.id === 'general').state, 'blocked');
  assert.equal(summerOpen.find((item) => item.id === 'general').state, 'allowed');
});

test('glass is blocked during quiet hours', () => {
  assert.equal(getWasteStatuses(new Date('2026-01-15T22:59:00')).statuses.find((item) => item.id === 'glass').state, 'allowed');
  assert.equal(getWasteStatuses(new Date('2026-01-15T23:00:00')).statuses.find((item) => item.id === 'glass').state, 'blocked');
  assert.equal(getWasteStatuses(new Date('2026-01-15T08:01:00')).statuses.find((item) => item.id === 'glass').state, 'allowed');
});

test('slider offsets are 15 minute increments', () => {
  const now = new Date('2026-01-01T12:00:00');
  assert.equal(dateFromSliderOffset(4, now).toISOString(), '2026-01-01T13:00:00.000Z');
  assert.equal(dateFromSliderOffset(-2, now).toISOString(), '2026-01-01T11:30:00.000Z');
});

test('language normalization falls back safely', () => {
  assert.equal(normalizeLanguage('es-ES'), 'es');
  assert.equal(normalizeLanguage('pt'), 'en');
});
