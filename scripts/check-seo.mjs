import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const path = (name) => resolve(process.cwd(), name);
const read = (name) => readFileSync(path(name), 'utf8');
const canonical = 'https://www.sukhad.online/';
const site = read('lib/site.ts');
const layout = read('app/layout.tsx');
const redirects = read('next.config.ts');
const robots = read('app/robots.txt');
const sitemap = read('app/sitemap.xml');

assert.match(site, /title: 'Sukhad Sahay \| Full-Stack Developer & Linux SysAdmin'/);
assert.match(site, /url: 'https:\/\/www\.sukhad\.online'/);
assert.match(layout, /alternates: \{ canonical: '\/' \}/);
assert.match(layout, /'@type': 'WebSite'/);
assert.match(layout, /'@type': 'Person'/);
assert.match(layout, /'@type': 'WebPage'/);
assert.match(layout, /application\/ld\+json/);
assert.match(redirects, /type: 'host' as const, value: 'sukhad\.online'/);
assert.match(redirects, /destination: 'https:\/\/www\.sukhad\.online\/:path\*'/);
assert.match(redirects, /permanent: true/);
assert.match(robots, /^User-agent: \*\nAllow: \/\n/m);
assert.match(robots, /Sitemap: https:\/\/www\.sukhad\.online\/sitemap\.xml/);
assert.match(sitemap, new RegExp('<loc>' + canonical.replaceAll('.', '\\.') + '<\\/loc>'));
assert.match(sitemap, /<lastmod>2026-11-15<\/lastmod>/);
assert.ok(!existsSync(path('app/robots.ts')) && !existsSync(path('app/sitemap.ts')), 'no duplicate metadata routes');
assert.match(read('preview.html'), /name="robots" content="noindex,nofollow"/);
assert.match(read('components/portfolio.tsx'), /<Copy size=\{21\}\/>/);
assert.match(read('components/portfolio.tsx'), /<CursorAura\/>/);
for (const icon of ['icon.svg', 'favicon.ico', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
  assert.ok(existsSync(path('public/' + icon)), `missing public/${icon}`);
}
console.log('SEO configuration and asset checks passed.');
