// AFTERWORD public pages — static build renderer.
// HTML templates copied from the Cloudflare worker (src/public.js + src/lib.js)
// with database queries replaced by plain data objects, for exact visual parity.
import { THEME_HEAD, THEME_BUTTON, READER_CSS, FS_SCRIPT } from './theme.js';

const BRAND = 'AFTERWORD';
const TAGLINE = 'Some stories never really end.';
const brandName = (cfg) => { const value = String(cfg?.site_name || '').trim(); return !value || value.toUpperCase() === 'VELVET' ? BRAND : value; };
const siteTagline = (cfg) => { const value = String(cfg?.tagline || '').trim(); return !value || value === 'Stories that stay with you.' ? TAGLINE : value; };
const ageGateTitle = (cfg) => { const value = String(cfg?.age_gate_title || '').trim(); return !value || value === 'A world of stories after dark' ? 'A quieter place for grown-up stories' : value; };

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const paras = (text) => String(text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('');

// Ad slot rendering — identical rules to the worker. Empty display/native slots
// keep their labelled placeholder; sticky/social render nothing without code.
export function slotHtml(slot) {
  if (!slot) return '';
  const code = (slot.code || '').trim();
  const key = slot.slot_key, fmt = slot.format;
  if (fmt === 'display') return `<div class="ad" data-slot="${key}"><span class="adl">Advertisement</span>${code || '<span class="adsz">300 × 250</span>'}</div>`;
  if (fmt === 'native') return `<div class="adn" data-slot="${key}"><span class="adl">Advertisement</span>${code || '<span class="adsz">Native</span>'}</div>`;
  if (fmt === 'sticky') return code ? `<div class="stk" data-slot="${key}">${code}</div>` : '';
  return ''; // session formats render at body end via sessionFormats()
}
export function sessionFormats(slots) {
  let out = '';
  for (const s of slots || []) {
    const code = (s.code || '').trim();
    if (!code) continue;
    if (['social_bar', 'popunder', 'in_page_push', 'interstitial'].includes(s.format)) out += `<!-- ${s.slot_key} -->${code}`;
  }
  return out;
}
export function smartButton(btn) {
  if (!btn || !btn.link_slug) return '';
  const style = ['coral', 'outline', 'dark'].includes(btn.style_variant) ? btn.style_variant : 'coral';
  return `<div class="sb"><span class="sbl">Sponsored</span><a class="sbtn ${style}" href="/go/${esc(btn.link_slug)}?p=${esc(btn.placement_id)}" rel="sponsored noopener" target="_blank">${esc(btn.button_label)}</a><p class="sbd">${esc(btn.description)}</p></div>`;
}

export function partRoute(slug, n) { return n <= 1 ? `/story/${slug}/` : `/story/${slug}/part-${n}/`; }

export function storyPage(story, part, slots, globals, related, cfg = {}, smart = '') {
  const n = part.page_number;
  const P = 'P0' + n;
  const brand = brandName(cfg);
  const pct = Math.round((n / 7) * 100);
  let rel = '';
  if (n === 7 && related && related.length) {
    rel = `<section class="rel" aria-label="More stories"><p class="reader-kicker">KEEP READING</p>` + related.map((r) => `<a href="${partRoute(r.slug, 1)}"><b>${esc(r.title)}</b><br><span class="meta">${esc(r.category_name || '')} · 7 parts</span></a>`).join('') + `</section>`;
  }
  const nextHref = n < 7 ? partRoute(story.slug, n + 1) : (related && related.length ? partRoute(related[0].slug, 1) : '/stories/');
  const nextBtn = `<a class="next" href="${nextHref}"><b>${n < 7 ? 'CONTINUE TO PART 0' + (n + 1) : 'DISCOVER YOUR NEXT STORY'}</b><span>${n < 7 ? 'NEXT IN THIS SEVEN-PART STORY' : 'EXPLORE THE AFTERWORD LIBRARY'}</span></a>`;
  const prev = n > 1 ? `<a class="prev" href="${partRoute(story.slug, n - 1)}">← Previous part</a>` : `<a class="prev" href="/stories/">Return to the library</a>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#fcfbf9">${THEME_HEAD}<title>${esc(part.heading)} — ${esc(story.title)} · ${esc(brand)}</title><meta name="description" content="${esc(story.description)}"><meta name="robots" content="noindex,follow"><style>${READER_CSS}</style></head><body>` +
    `<a class="skip-link" href="#main">Skip to story</a><header class="reader-header"><a class="reader-brand" href="/" aria-label="${esc(brand)} home">${esc(brand)}</a><span class="reader-title">${esc(story.title)} · ${n} of 7</span><a class="reader-library" href="/stories/">Library</a></header><div class="progress" role="progressbar" aria-label="Story progress" aria-valuemin="1" aria-valuemax="7" aria-valuenow="${n}" aria-valuetext="Part ${n} of 7"><span style="width:${pct}%"></span></div><div class="reader-util">${THEME_BUTTON}</div><main id="main" class="reader-main">` +
    `<div class="reader-title-block"><p class="reader-kicker">${esc(brand)} · PART 0${n} / 07</p><h1>${esc(part.heading)}</h1><p class="reader-meta">${esc(story.title)} · ${esc(story.category_name || 'An Afterword story')}${story.author_name ? ` · By ${esc(story.author_name)}` : ''}</p></div>` +
    `<div class="reading-tools"><span>READING SIZE</span><div class="font-controls"><button type="button" data-fs="17" aria-label="Small text" aria-pressed="false" onclick="setReaderSize(17)">A−</button><button type="button" data-fs="19" aria-label="Default text" aria-pressed="true" onclick="setReaderSize(19)">A</button><button type="button" data-fs="23" aria-label="Large text" aria-pressed="false" onclick="setReaderSize(23)">A+</button></div></div>` +
    `<article class="reading-copy">${paras(part.section_1)}${slotHtml(slots[P + '-IN-01'])}${paras(part.section_2)}${slotHtml(slots[P + '-IN-02'])}${paras(part.section_3)}</article>` +
    slotHtml(slots[P + '-BOTTOM']) + smart + rel + `${nextBtn}${prev}</main>` +
    `<footer class="reader-footer">${esc(brand)} · ${esc(siteTagline(cfg))} · Adults 18+ only</footer>` +
    slotHtml(slots[P + '-STICKY']) + sessionFormats([...Object.values(slots || {}), ...(globals || [])]) + FS_SCRIPT +
    `</body></html>`;
}

export function siteShell(cfg, title, body, slots, globals) {
  const brand = brandName(cfg);
  const tagline = siteTagline(cfg);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#fcfbf9">${THEME_HEAD}<title>${esc(title)} · ${esc(brand)}</title><meta name="robots" content="noindex,follow"><meta name="51ccd9502d035bffcc4a157dc0b065c25e4328eb" content="51ccd9502d035bffcc4a157dc0b065c25e4328eb"><link rel="stylesheet" href="/assets/site.css?v=7"></head><body>` +
    `<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="site-in head-in"><a class="logo" href="/" aria-label="${esc(brand)} home"><span>${esc(brand)}</span><small>AN INDEPENDENT FICTION JOURNAL</small></a><button type="button" class="menu-btn" data-menu-toggle aria-expanded="false" aria-controls="site-menu" aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg></button></div></header><div class="menu-panel" id="site-menu" hidden><div class="menu-in"><nav class="menu-nav" aria-label="Menu"><a href="/stories/">Stories</a><a href="/categories/">Categories</a><a href="/meet-people/">Meet People</a><a href="/call-me/">Call Me</a><a href="/search/">Search</a></nav><div class="menu-foot"><span class="menu-label">Theme</span>${THEME_BUTTON}</div></div></div>` +
    `<main id="main" class="wrap">${body}</main>` +
    `<footer class="site"><div class="wrap"><strong>${esc(brand)}</strong><br>${esc(tagline)}<br>Adults 18+ only · <a href="/18-plus/">Age notice</a> · Privacy · Terms · Content policy<br>Sponsored sections are advertising provided by our partners.</div></footer>` +
    slotHtml(slots && slots['H-STICKY'] ? slots['H-STICKY'] : (slots || {})['MP05-STICKY'] || (slots || {})['CM05-STICKY'] || (slots || {})['L-STICKY']) +
    sessionFormats([...Object.values(slots || {}), ...(globals || [])]) +
    `</body></html>`;
}

export function storyCard(s) {
  const minutes = Number(s.reading_time_minutes || 25);
  return `<article class="story-item"><span class="catl">${esc(s.category_name || 'FROM THE JOURNAL')}</span><h3><a href="${partRoute(s.slug, 1)}">${esc(s.title)}</a></h3><p>${esc(s.description)}</p><div class="card-foot"><span>7 parts</span><span>${esc(minutes)} min read</span>${s.author_name ? `<span>By ${esc(s.author_name)}</span>` : ''}</div></article>`;
}

// stories: published, newest first (published_order desc). featured first pick
// mirrors the worker query ORDER BY featured DESC, published_at DESC LIMIT 1.
export function homePage(cfg, slots, globals, stories, categories) {
  const featured = [...stories].sort((a, b) =>
    (Number(b.featured) - Number(a.featured)) || (b.published_order - a.published_order))[0] || null;
  const latest = stories.slice(0, 8);
  const picks = stories.filter((s) => s.featured).slice(0, 4);
  const brand = brandName(cfg);
  let b = `<div class="home-intro"><span>AN INDEPENDENT FICTION JOURNAL</span><p>Stories for a slower moment</p></div>`;
  if (featured) {
    b += `<section class="lead-story" aria-labelledby="featured-title"><div class="lead-meta"><span>Latest story</span><span>${esc(featured.category_name || 'The journal')}</span></div><h1 id="featured-title">${esc(featured.title)}</h1><p class="lead-excerpt">${esc(featured.description)}</p><p class="lead-byline">${esc(featured.author_name || brand + ' Editors')} · Seven parts · ${esc(featured.reading_time_minutes || 25)} min read</p><a class="read-link" href="${partRoute(featured.slug, 1)}">Read the first part <span aria-hidden="true">→</span></a></section>`;
  } else {
    b += `<section class="lead-story"><div class="lead-meta"><span>Welcome to ${esc(brand)}</span><span>The fiction journal</span></div><h1>Some stories never really end.</h1><p class="lead-excerpt">A considered collection of seven-part fiction. Find a quiet moment, choose a story and begin.</p><a class="read-link" href="/stories/">Explore the journal <span aria-hidden="true">→</span></a></section>`;
  }
  b += slotHtml(slots['H01-HERO']);
  const recent = latest.filter((s) => !featured || s.slug !== featured.slug).slice(0, 6);
  const editorPicks = picks.filter((s) => !featured || s.slug !== featured.slug).slice(0, 4);
  b += `<div class="home-layout"><div class="home-feed"><section class="section" aria-labelledby="latest-heading"><div class="section-heading"><div><span class="eyebrow">THE LATEST</span><h2 id="latest-heading">More to read</h2></div><a href="/stories/">All stories →</a></div><div class="story-list">${recent.map(storyCard).join('') || '<p class="sub">New stories are on their way. Please visit again soon.</p>'}</div></section>`;
  b += slotHtml(slots['H02-LATEST']) + `</div><aside class="home-sidebar" aria-label="About the journal and editor selections"><section class="side-section"><h2 class="side-title">A note about us</h2><p class="about-name">${esc(brand)}</p><p class="about-copy">${esc(siteTagline(cfg))} A small home for character-led fiction, intimate moments and stories told in seven parts.</p></section>`;
  if (editorPicks.length) {
    b += `<section class="side-section"><h2 class="side-title">Editor's selections</h2>${editorPicks.map((s) => `<article class="side-story"><a href="${partRoute(s.slug, 1)}">${esc(s.title)}</a><p>${esc(s.category_name || 'Fiction')} · 7 parts</p></article>`).join('')}</section>`;
  }
  if (categories.length) {
    b += `<section class="side-section"><h2 class="side-title">Browse by feeling</h2><div class="chips">${categories.map((c) => `<a class="chip" href="/categories/${esc(c.slug)}/">${esc(c.name)}</a>`).join('')}</div></section>`;
  }
  b += `</aside></div>`;
  b += slotHtml(slots['H03-CATEGORY']) + slotHtml(slots['H04-POPULAR']) + slotHtml(slots['H05-EDITOR']) + slotHtml(slots['H06-AUTHOR']) + slotHtml(slots['H07-FOOTER']);
  return siteShell(cfg, 'Stories and fiction', b, slots, globals);
}

// Static listing: page 1 only (12 per page; pagination links appear only when
// there are more stories than fit, matching the worker's pager rules — extra
// pages would need generating in build.mjs if the catalogue grows past 12).
export function listingPage(cfg, slots, globals, stories, opts = {}) {
  const cards = stories.slice(0, 12);
  let b = `<div class="page-intro"><span class="eyebrow">THE COLLECTION</span><h1>${esc(opts.title || 'Stories')}</h1><p class="sub">${esc(opts.sub || 'Every story is told in seven parts. Find a quiet moment and begin.')}</p></div>`;
  b += slotHtml(slots['L01-TOP']);
  b += `<div class="story-list">`;
  cards.forEach((story, i) => {
    b += storyCard(story);
    if (i === 3) b += slotHtml(slots['L02-FEED-01']);
    if (i === 9) b += slotHtml(slots['L03-FEED-02']);
  });
  b += `</div>`;
  if (!cards.length) b += `<p class="sub">No stories here yet.</p>`;
  b += slotHtml(slots['L04-BOTTOM']);
  b += `<nav class="pager" aria-label="Story pages"></nav>`;
  return siteShell(cfg, opts.title || 'Stories', b, slots, globals);
}

export function categoriesPage(cfg, slots, globals, categories, stories) {
  const count = (slug) => stories.filter((s) => s.category_slug === slug).length;
  const body = `<div class="page-intro"><span class="eyebrow">FIND YOUR MOOD</span><h1>Browse the shelves</h1><p class="sub">A collection arranged by feeling, theme and point of view.</p></div><div class="grid">${categories.map((c) => { const n = count(c.slug); return `<article class="story-item category-item"><span class="catl">THE COLLECTION</span><h3><a href="/categories/${esc(c.slug)}/">${esc(c.name)}</a></h3><p>${esc(c.description)}</p><div class="card-foot"><span>${n} ${n === 1 ? 'story' : 'stories'}</span></div></article>`; }).join('')}</div>`;
  return siteShell(cfg, 'Categories', body, slots, globals);
}

export function meetPage(cfg, slots, globals, profiles) {
  const rows = profiles.filter((p) => p.status === 'published')
    .sort((a, b) => a.sort_order - b.sort_order).slice(0, 12);
  const brand = brandName(cfg);
  let b = `<div class="page-intro"><span class="eyebrow">PARTNER DIRECTORY</span><h1>Meet People</h1><p class="sub">Profiles supplied by our advertising partners.</p></div><div class="disc"><strong>Sponsored content.</strong> The profiles below are provided by our advertising partners. ${esc(brand)} does not operate a dating service and stores no photos. Tapping a profile opens the partner's website.</div>`;
  b += slotHtml(slots['MP01-TOP']);
  b += `<div class="grid">`;
  rows.forEach((p, i) => {
    b += `<article class="card prof"><div class="mono" aria-hidden="true">${esc((p.display_name || '?').charAt(0))}</div><h3>${esc(p.display_name)}</h3><p class="meta">${esc(p.age)} · ${esc(p.city)}</p><p>${esc(p.introduction)}</p><a class="pbtn" href="/go/${esc(p.link_slug || '')}?p=MP-${esc(p.id)}" rel="sponsored noopener" target="_blank">View partner profile</a><p class="opens">Sponsored · Opens partner platform</p></article>`;
    if (i === 3) b += slotHtml(slots['MP02-FEED-01']);
    if (i === 9) b += slotHtml(slots['MP03-FEED-02']);
  });
  b += `</div>` + slotHtml(slots['MP04-BOTTOM']);
  return siteShell(cfg, 'Meet People — Sponsored', b, slots, globals);
}

export function callPage(cfg, slots, globals, profiles) {
  const rows = profiles.filter((p) => p.status === 'published')
    .sort((a, b) => a.sort_order - b.sort_order).slice(0, 12);
  const brand = brandName(cfg);
  let b = `<div class="page-intro"><span class="eyebrow">PARTNER DIRECTORY</span><h1>Call Me</h1><p class="sub">Calling and messaging options provided by our partners.</p></div><div class="disc"><strong>Sponsored content.</strong> Calls and messages happen on our partner's platform, not on ${esc(brand)}. ${esc(brand)} provides no calling service. Each button opens the partner's website.</div>`;
  b += slotHtml(slots['CM01-TOP']);
  b += `<div class="grid">`;
  rows.forEach((p, i) => {
    const btn = (ch, label, cls, act) => ch && ch.enabled && ch.link_slug ? `<a class="pbtn ${cls}" href="/go/${esc(ch.link_slug)}?p=CM-${act}-${esc(p.id)}" rel="sponsored noopener" target="_blank">${label}</a><p class="opens">Opens partner platform</p>` : '';
    b += `<article class="card prof"><div class="mono" aria-hidden="true">${esc((p.display_name || '?').charAt(0))}</div><h3>${esc(p.display_name)}</h3><p class="meta">${esc(p.age)} · ${esc(p.city)}</p><p>${esc(p.introduction)}</p>` +
      btn(p.video, 'Video Call', 'pri', 'VIDEO') + btn(p.voice, 'Voice Call', '', 'VOICE') + btn(p.message, 'Message', 'dark', 'MESSAGE') + `</article>`;
    if (i === 3) b += slotHtml(slots['CM02-FEED-01']);
    if (i === 9) b += slotHtml(slots['CM03-FEED-02']);
  });
  b += `</div>` + slotHtml(slots['CM04-BOTTOM']);
  return siteShell(cfg, 'Call Me — Sponsored', b, slots, globals);
}

// Search is client-side in the static build: same form and results markup as
// the worker, filtering an embedded story index by title/description.
export function searchPage(cfg, slots, globals, stories) {
  const index = stories.map((s) => ({
    slug: s.slug, title: s.title, description: s.description,
    category_name: s.category_name || '', author_name: s.author_name || '',
    reading_time_minutes: Number(s.reading_time_minutes || 25),
  }));
  const body = `<div class="page-intro"><span class="eyebrow">THE AFTERWORD JOURNAL</span><h1>Find a story</h1><p class="sub">Search by title or a word that stays with you.</p></div><form class="search-form" method="get" action="/search/"><div class="row"><label for="q">Search stories</label><input type="search" id="q" name="q" value="" maxlength="80" autocomplete="off"></div><button class="btn" type="submit">Search</button></form><div id="search-results"></div>` +
    `<script>(function(){var INDEX=${JSON.stringify(index).replace(/</g, '\\u003c')};` +
    `function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}` +
    `function card(s){return '<article class="story-item"><span class="catl">'+esc(s.category_name||'FROM THE JOURNAL')+'</span><h3><a href="/story/'+esc(s.slug)+'/">'+esc(s.title)+'</a></h3><p>'+esc(s.description)+'</p><div class="card-foot"><span>7 parts</span><span>'+esc(s.reading_time_minutes)+' min read</span>'+(s.author_name?'<span>By '+esc(s.author_name)+'</span>':'')+'</div></article>'}` +
    `var q=(new URLSearchParams(location.search).get('q')||'').slice(0,80);` +
    `if(q){document.getElementById('q').value=q;var needle=q.toLowerCase();` +
    `var hits=INDEX.filter(function(s){return s.title.toLowerCase().indexOf(needle)>-1||s.description.toLowerCase().indexOf(needle)>-1}).slice(0,24);` +
    `document.getElementById('search-results').innerHTML='<section class="section" aria-labelledby="search-results-heading"><div class="section-heading"><h2 id="search-results-heading">Results for \\u201C'+esc(q)+'\\u201D</h2></div><div class="story-list">'+(hits.map(card).join('')||'<p class="sub">Nothing matched. Try another title or word.</p>')+'</div></section>';}` +
    `})();</script>`;
  return siteShell(cfg, 'Search', body, slots, globals);
}

// Age gate: same copy/design as the worker. The form is intercepted by a small
// script that sets the vage=1 cookie (30 days, same as the worker) and sends
// the visitor to the page they asked for (?next=, set by middleware).
export function ageGatePage(cfg) {
  const brand = brandName(cfg);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#fcfbf9">${THEME_HEAD}<title>18+ · ${esc(brand)}</title><meta name="51ccd9502d035bffcc4a157dc0b065c25e4328eb" content="51ccd9502d035bffcc4a157dc0b065c25e4328eb"><link rel="stylesheet" href="/assets/site.css?v=7"></head><body><main class="gate"><div class="gate-tools">${THEME_BUTTON}</div><p class="logo"><span>${esc(brand)}</span><small>AN INDEPENDENT FICTION JOURNAL</small></p><p class="eyebrow">AN ADULT READING EXPERIENCE</p><h1>${esc(ageGateTitle(cfg))}</h1><p>${esc(cfg.age_gate_copy || 'This website contains adult-oriented fictional content and is intended exclusively for adults aged 18 or older.')}</p><form method="post" action="/18-plus/" id="age-gate-form"><input type="hidden" name="next" value="/"><button class="btn" type="submit">I am 18 or older — Enter</button></form><a class="exit" href="https://www.google.com" rel="noopener noreferrer">I am under 18 — Leave</a><p class="meta" style="margin-top:20px">By continuing, you confirm that you meet the applicable age requirement. Privacy · Terms · Content policy.</p></main>` +
    `<script>(function(){var next=new URLSearchParams(location.search).get('next')||'/';if(!(next.charAt(0)==='/'&&next.charAt(1)!=='/'))next='/';document.querySelector('#age-gate-form input[name="next"]').value=next;document.getElementById('age-gate-form').addEventListener('submit',function(e){e.preventDefault();document.cookie='vage=1; Max-Age=2592000; Path=/; SameSite=Lax';location.href=next;});})();</script>` +
    `</body></html>`;
}

export function notFoundPage(cfg, globals, message) {
  return siteShell(cfg, 'Not found', `<h1>Not found</h1><p class="sub">${esc(message || 'That page does not exist.')}</p>`, {}, globals);
}
