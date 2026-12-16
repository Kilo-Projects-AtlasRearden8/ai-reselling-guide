import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DOCS = path.join(ROOT, 'docs');
const SITE = path.join(ROOT, 'site');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function stripMarkdown(md) {
  return md
    .replace(/#{1,6}\s+/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`{3}[\s\S]*?`{3}/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/[\[\]()]/g, ' ')
    .replace(/\*\*|__|[*_]/g, ' ')
    .replace(/---|___|\*\*\*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

test('docs folder exists with markdown files', () => {
  assert.ok(fs.existsSync(DOCS), 'docs folder exists');
  const md = fs.readdirSync(DOCS).filter((f) => f.endsWith('.md'));
  assert.ok(md.length >= 3, `expected at least 3 docs, found ${md.length}`);
});

test('docs contain 3000+ words combined', () => {
  const files = fs.readdirSync(DOCS).filter((f) => f.endsWith('.md'));
  let total = 0;
  for (const f of files) total += wordCount(stripMarkdown(read(`docs/${f}`)));
  assert.ok(total >= 3000, `expected 3000+ words across docs, found ${total}`);
});

test('site folder contains HTML pages for each doc', () => {
  assert.ok(fs.existsSync(SITE), 'site folder exists');
  const docs = fs.readdirSync(DOCS).filter((f) => f.endsWith('.md'));
  const expected = docs.map((f) => f.replace('.md', '.html'));
  for (const name of expected) {
    assert.ok(fs.existsSync(path.join(SITE, name)), `site/${name} exists`);
  }
  assert.ok(fs.existsSync(path.join(SITE, 'index.html')), 'site/index.html exists');
  assert.ok(fs.existsSync(path.join(SITE, 'style.css')), 'site/style.css exists');
});

test('no stubs, TODOs, or placeholder content in docs or site', () => {
  const patterns = /TODO|FIXME|STUB|placeholder|lorem ipsum|lipsum|XXX|coming soon|TBD/i;
  const check = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const full = path.join(dir, f);
      if (fs.statSync(full).isDirectory()) { check(full); continue; }
      if (!f.endsWith('.md') && !f.endsWith('.html') && !f.endsWith('.css')) continue;
      const text = read(path.relative(ROOT, full));
      assert.ok(!patterns.test(text), `${full} contains placeholder/stub text`);
    }
  };
  check(DOCS);
  check(SITE);
});

test('HTML pages have basic structure', () => {
  for (const f of fs.readdirSync(SITE)) {
    if (!f.endsWith('.html')) continue;
    const html = read(`site/${f}`);
    assert.ok(/<html[^>]*>/i.test(html), `${f} has <html>`);
    assert.ok(/<head[^>]*>/i.test(html), `${f} has <head>`);
    assert.ok(/<body[^>]*>/i.test(html), `${f} has <body>`);
    assert.ok(/<\/html>/i.test(html), `${f} closes </html>`);
  }
});

test('all local links in HTML resolve to existing files', () => {
  const siteFiles = new Set(fs.readdirSync(SITE));
  for (const f of fs.readdirSync(SITE)) {
    if (!f.endsWith('.html')) continue;
    const html = read(`site/${f}`);
    const hrefs = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) continue;
      const target = href.replace(/\?.*$/, '').replace(/#.*$/, '');
      if (target.endsWith('.css') || target.endsWith('.md')) continue;
      assert.ok(siteFiles.has(target), `${f} links to missing file ${target}`);
    }
  }
});

test('README.md exists with Usage section and copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README has a Usage section');
  assert.ok(/```/g.test(readme), 'README contains fenced code blocks');
  const usageMatch = readme.match(/^## Usage[\s\S]*?(?=^## |\z)/m);
  assert.ok(usageMatch, 'Usage section could not be isolated');
  assert.ok(/```[\s\S]*?```/.test(usageMatch[0]), 'Usage section contains copy-paste commands in code blocks');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README credits Asdale Dynamics, LLC');
});

test('LICENSE exists with exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(/MIT License/.test(license), 'LICENSE is an MIT license');
  assert.ok(
    /Copyright \(c\) 2026 Asdale Dynamics, LLC/.test(license),
    'LICENSE contains exact copyright line: Copyright (c) 2026 Asdale Dynamics, LLC'
  );
});

test('docs and site credit Asdale Dynamics, LLC', () => {
  for (const f of fs.readdirSync(DOCS)) {
    if (!f.endsWith('.md')) continue;
    assert.ok(/Asdale Dynamics, LLC/.test(read(`docs/${f}`)), `docs/${f} credits Asdale Dynamics, LLC`);
  }
  for (const f of fs.readdirSync(SITE)) {
    if (!f.endsWith('.html')) continue;
    assert.ok(/Asdale Dynamics, LLC/.test(read(`site/${f}`)), `site/${f} credits Asdale Dynamics, LLC`);
  }
});
