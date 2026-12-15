// AFTERWORD static build — Node stdlib only, no dependencies.
// Reads content/*.md + data/*.json, writes dist/. Also keeps the /go/
// redirects in vercel.json in sync with data/ads.json links.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CSS } from './src/theme.js';
import {
  storyPage, homePage, listingPage, categoriesPage, meetPage, callPage,
  searchPage, ageGatePage, notFoundPage, smartButton,
} from './src/render.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const readJson = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

const site = readJson('data/site.json');
const profiles = readJson('data/profiles.json');
const ads = readJson('data/ads.json');
const cfg = site.config;
const categories = [...site.categories].sort((a, b) => a.sort_order - b.sort_order);

// ---------- stories from Markdown ----------
function parseStory(meta) {
  const raw = readFileSync(join(ROOT, meta.file), 'utf8');
  const head = {};
  const lines = raw.split('\n');
  let i = 0;
  while (i < lines.length && lines[i].trim() !== '') {
    const m = lines[i].match(/^([^:]+):\s*(.*)$/);
    if (m) head[m[1].trim().toLowerCase()] = m[2].trim();
    i++;
  }
  const body = lines.slice(i).join('\n');
  const partChunks = body.split(/^## Part (\d+) — (.+)$/m).slice(1);
  const parts = [];
  for (let k = 0; k < partChunks.length; k += 3) {
    const n = Number(partChunks[k]);
    const heading = partChunks[k + 1].trim();
    const sections = partChunks[k + 2].split(/^\s*§\s*$/m).map((s) => s.trim()).filter(Boolean);
    if (sections.length !== 3) {
      throw new Error(`${meta.file} part ${n}: expected 3 sections split by §, got ${sections.length}`);
    }
    parts.push({ page_number: n, heading, section_1: sections[0], section_2: sections[1], section_3: sections[2] });
  }
  parts.sort((a, b) => a.page_number - b.page_number);
  if (parts.length !== 7 || parts.some((p, idx) => p.page_number !== idx + 1)) {
    throw new Error(`${meta.file}: expected parts 1-7, got ${parts.map((p) => p.page_number).join(',')}`);
  }
  const category = categories.find((c) => c.name === head.category);
  if (!category) throw new Error(`${meta.file}: category "${head.category}" not in data/site.json categories`);
  const words = parts.reduce((sum, p) =>
    sum + [p.section_1, p.section_2, p.section_3].join(' ').split(/\s+/).filter(Boolean).length, 0);
  return {
    slug: meta.slug,
    title: head.title,
    description: head.description || '',
    author_name: head.author || '',
    category_name: category.name,
    category_slug: category.slug,
    reading_time_minutes: Number((head['reading time'] || '').match(/\d+/)?.[0] || 25),
    word_count: words,
    featured: Boolean(meta.featured),
    published_order: meta.published_order || 0,
    parts,
  };
}

// Newest first, like the worker's ORDER BY published_at DESC.
const stories = site.stories.map(parseStory)
  .sort((a, b) => b.published_order - a.published_order);

// ---------- ad slots ----------
const slotsFor = (pageType) => {
  const map = {};
  for (const s of ads.slots) if (s.page_type === pageType && s.enabled) map[s.slot_key] = s;
  return map;
};
const globals = ads.slots.filter((s) => s.page_type === 'global' && s.enabled);
const buttonFor = (placement) => {
  const btn = ads.smartlink_buttons.find((b) => b.placement_id === placement && b.enabled);
  return btn ? smartButton(btn) : '';
};

// ---------- write dist ----------
rmSync(DIST, { recursive: true, force: true });
const written = [];
function write(relPath, content) {
  const full = join(DIST, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
  written.push({ path: relPath, bytes: Buffer.byteLength(content) });
}

write('index.html', homePage(cfg, slotsFor('home'), globals, stories, categories));
write('stories/index.html', listingPage(cfg, slotsFor('listing'), globals, stories));
write('categories/index.html', categoriesPage(cfg, slotsFor('listing'), globals, categories, stories));
for (const cat of categories) {
  const inCat = stories.filter((s) => s.category_slug === cat.slug);
  write(`categories/${cat.slug}/index.html`,
    listingPage(cfg, slotsFor('listing'), globals, inCat,
      { title: cat.name, sub: cat.description, base: `/categories/${cat.slug}/` }));
}
write('search/index.html', searchPage(cfg, slotsFor('listing'), globals, stories));
write('meet-people/index.html', meetPage(cfg, slotsFor('meet'), globals, profiles.meet));
write('call-me/index.html', callPage(cfg, slotsFor('call'), globals, profiles.call));
write('18-plus/index.html', ageGatePage(cfg));

for (const story of stories) {
  const related = stories.filter((s) => s.slug !== story.slug).slice(0, 3);
  for (const part of story.parts) {
    const n = part.page_number;
    const smart = n === 1 ? buttonFor('P01-SMART-01')
      : n === 6 ? buttonFor('P06-SMART-02')
      : n === 7 ? buttonFor('P07-SMART-03') : '';
    const html = storyPage(story, part, slotsFor('p0' + n), globals,
      n === 7 ? related : [], cfg, smart);
    write(n === 1 ? `story/${story.slug}/index.html`
                  : `story/${story.slug}/part-${n}/index.html`, html);
  }
}

write('404.html', notFoundPage(cfg, globals));
write('assets/site.css', SITE_CSS);
const FAVICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>.a{fill:#782633}.bd{fill:#FCFBF9;stroke:#782633}@media (prefers-color-scheme:dark){.a{fill:#d18b96}.bd{fill:#211f1d;stroke:#d18b96}}</style><rect class="bd" x="2" y="2" width="60" height="60" rx="9" stroke-width="2.5"/><text class="a" x="32" y="46" font-family="Georgia,Times New Roman,serif" font-size="40" text-anchor="middle">A</text></svg>';
write('favicon.svg', FAVICON_SVG);
write('favicon.ico', FAVICON_SVG);
write('robots.txt', 'User-agent: *\nDisallow: /\n');
write('51ccd9502d035bffcc4a.txt', '51ccd9502d035bffcc4a157dc0b065c25e4328eb');

// ---------- keep vercel.json /go/ redirects in sync with ads.json links ----------
const vercelPath = join(ROOT, 'vercel.json');
if (existsSync(vercelPath)) {
  const vercel = JSON.parse(readFileSync(vercelPath, 'utf8'));
  // Both slash variants: trailingSlash:true rewrites /go/x to /go/x/ before
  // redirect matching, so the slash form must exist or sponsored links 404.
  const goRedirects = ads.links.flatMap((l) => [
    { source: `/go/${l.slug}`, destination: l.destination_url, permanent: false },
    { source: `/go/${l.slug}/`, destination: l.destination_url, permanent: false },
  ]);
  const other = (vercel.redirects || []).filter((r) => !r.source.startsWith('/go/'));
  const next = { ...vercel, redirects: [...goRedirects, ...other] };
  const serialized = JSON.stringify(next, null, 2) + '\n';
  if (serialized !== readFileSync(vercelPath, 'utf8')) {
    writeFileSync(vercelPath, serialized);
    console.log('vercel.json: /go/ redirects updated from data/ads.json — commit this change.');
  }
}

const htmlPages = written.filter((w) => w.path.endsWith('.html'));
const total = written.reduce((s, w) => s + w.bytes, 0);
console.log(`Built ${htmlPages.length} HTML pages, ${written.length} files, ${(total / 1024).toFixed(1)} KB total into dist/`);
for (const s of stories) console.log(`  story ${s.slug}: ${s.word_count} words, ${s.reading_time_minutes} min, featured=${s.featured}`);
