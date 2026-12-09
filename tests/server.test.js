import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('server có endpoint health và bind 0.0.0.0', () => {
  const source = readFileSync('server.js', 'utf8');
  assert.match(source, /\/health/);
  assert.match(source, /0\.0\.0\.0/);
});

test('Render dùng npm start', () => {
  const yaml = readFileSync('render.yaml', 'utf8');
  assert.match(yaml, /startCommand: npm start/);
  assert.match(yaml, /healthCheckPath: \/health/);
});
