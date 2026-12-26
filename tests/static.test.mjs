import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('publish only the page and its local images, fail on stale output', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'founder-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of ['assets', 'index.html']) cpSync(path, join(cwd, path), { recursive: true });
  writeFileSync(join(cwd, 'STATUS.md'), 'private');
  writeFileSync(join(cwd, 'assets/notes.md'), 'private');
  const config = JSON.parse(readFileSync('vercel.json'));
  const build = () => execFileSync(process.execPath, [join(process.cwd(), config.buildCommand.split(' ')[1])], { cwd, stdio: 'pipe' });
  build();
  const dist = join(cwd, config.outputDirectory);
  assert.deepEqual(readdirSync(dist).sort(), ['assets', 'index.html']);
  assert.deepEqual(readdirSync(join(dist, 'assets')).sort(), ['510tech-wordmark.svg', 'steven-scatina.jpg']);
  writeFileSync(join(dist, 'notes.md'), 'stale');
  assert.throws(build, /Unexpected file/);
});

test('each header link targets a unique section', () => {
  const page = readFileSync('index.html', 'utf8');
  const nav = page.match(/<nav>([\s\S]*?)<\/nav>/)[1];
  const links = Array.from(nav.matchAll(/href="#([^"]+)"/g), match => match[1]);
  assert.deepEqual(links, ['work', 'how', 'contact']);
  for (const id of links) assert.equal(page.split('id="' + id + '"').length, 2);
});
