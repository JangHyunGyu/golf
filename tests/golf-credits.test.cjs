'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');

test('index pages load credit button without auto attendance popup', () => {
  for (const file of ['index.html', 'index-en.html', 'index-jp.html']) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    assert.match(html, /service-credits\.css\?v=/, `${file} missing credit css`);
    assert.match(html, /<script src="assets\/js\/service-credits\.js\?v=[^"]+" defer><\/script>/, `${file} missing non-auto credit js`);
    assert.doesNotMatch(html, /data-credit-auto-attendance="true"/, `${file} must NOT auto-popup attendance`);
  }
});

test('analysis pages load credit button with auto attendance popup and bumped analysis.js', () => {
  for (const file of ['analysis.html', 'analysis-en.html', 'analysis-jp.html']) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    assert.match(html, /service-credits\.css\?v=/, `${file} missing credit css`);
    assert.match(html, /data-credit-auto-attendance="true"/, `${file} must auto-popup attendance`);
    assert.match(html, /analysis\.js\?v=1\.0\.11/, `${file} missing bumped analysis.js`);
  }
});

test('service-credits.js supports ko/en/ja copy and 50-credit pricing', () => {
  const src = fs.readFileSync(path.join(root, 'assets', 'js', 'service-credits.js'), 'utf8');
  assert.match(src, /var PRICE = 50;/);
  assert.match(src, /50 크레딧/);
  assert.match(src, /50 credits/);
  assert.match(src, /50クレジット/);
  assert.match(src, /root\.GolfCredits = api;/);
  assert.match(src, /root\.HaremCredits = api;/);
  assert.match(src, /X-Device-Fp/);
});

test('analysis.js checks balance before upload and handles 402 gracefully', () => {
  const src = fs.readFileSync(path.join(root, 'assets', 'js', 'analysis.js'), 'utf8');
  assert.ok(src.indexOf('golfCredits.beforeSend()') < src.indexOf('analysisApiUrl(API_URL, "init")'));
  assert.match(src, /X-Credit-Turn-Id/);
  assert.match(src, /initRes\.status === 402/);
  assert.match(src, /analyzeRes\.status === 402/);
});
