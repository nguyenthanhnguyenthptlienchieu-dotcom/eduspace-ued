import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const requiredFiles = [
  'public/index.html',
  'public/styles.css',
  'src/app.js',
  'src/models/auth.model.js',
  'src/data/mock-data.js',
  'src/views/dashboard.view.js',
  'src/controllers/auth.controller.js',
  'database/schema.sql',
  'render.yaml',
];

test('cấu trúc MVC có đủ file bắt buộc', () => {
  for (const file of requiredFiles) assert.ok(existsSync(file), `Thiếu ${file}`);
});

test('index dùng ES module MVC', () => {
  const html = readFileSync('public/index.html', 'utf8');
  assert.match(html, /type="module"/);
  assert.match(html, /\/src\/app\.js/);
});

test('không có service role key trong mã nguồn', () => {
  const config = readFileSync('src/config/supabase.config.js', 'utf8');
  assert.doesNotMatch(config, /service_role\s*[:=]\s*['"][A-Za-z0-9_-]+/i);
});
