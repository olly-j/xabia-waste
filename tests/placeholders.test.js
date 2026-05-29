import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const files = [
  'index.html',
  'app.js',
  'src/schedule-rules.js',
  'src/translations.js',
  'styles.css',
  'manifest.webmanifest',
  'service-worker.js',
];

test('production files do not contain known placeholder monetization or analytics values', () => {
  const combined = files.map((file) => readFileSync(file, 'utf8')).join('\n');
  const forbidden = [
    'G-XXXXXXXXXX',
    'YOUR_AD_SLOT',
    'B08XXXXX',
    'B08YYYYY',
    'B08ZZZZZ',
    'adsbygoogle',
    'ollyj0a-21',
    'ratingValue',
    'ratingCount',
  ];

  for (const token of forbidden) {
    assert.equal(combined.includes(token), false, `unexpected placeholder token: ${token}`);
  }
});
