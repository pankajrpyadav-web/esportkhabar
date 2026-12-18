// ============================================================
//  build.js — har article ka alag HTML page banata hai (Google ke liye).
//  Chalane ki zaroorat nahi: GitHub par data/articles.js save karte hi
//  GitHub Action (.github/workflows/build.yml) ise khud chala deta hai.
//  Haath se chalana ho to:  node build.js
//
//  Banta kya hai:
//    news/<id>.html       — Hindi page (ya jo bhasha ho)
//    en/news/<id>.html    — English page
//    sitemap.xml, robots.txt
//    index.html ke andar articles ki list (bina JavaScript ke bhi dikhe)
// ============================================================
const fs = require('fs');
const path = require('path');

const SITE = 'https://' + fs.readFileSync(path.join(__dirname, 'CNAME'), 'utf8').trim();
global.window = {};
require('./data/articles.js');
require('./data/points.js');
const G = window.GAMES;
const A = [...window.ARTICLES].sort((x, y) => y.date.localeCompare(x.date));

// ---------- checks: galti ho to build ruk jaaye, site na toote ----------
const seen = new Set();
for (const a of A) {
  const where = `Article "${a.id}"`;
  if (!/^[a-z0-9-]+$/.test(a.id || '')) throw new Error(`${where}: id mein sirf chhote letters, number aur - chalenge`);
  if (seen.has(a.id)) throw new Error(`${where}: yeh id do baar hai`);
  seen.add(a.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date || '')) throw new Error(`${where}: date "YYYY-MM-DD" format mein do`);
  if (!['india', 'international'].includes(a.region)) throw new Error(`${where}: region "india" ya "international" hona chahiye`);
  if (!a.hi && !a.en) throw new Error(`${where}: hi ya en mein se kam se kam ek bhasha chahiye`);
  for (const l of ['hi', 'en']) if (a[l]) {
    const c = a[l];
    if (!c.title || !c.summary || !Array.isArray(c.body) || !c.body.length) throw new Error(`${where} (${l}): title, summary aur body teeno chahiye`);
  }
}

const T = {
  hi: { home: 'होम', india: 'भारत', international: 'इंटरनेशनल', calendar: 'कैलेंडर', points: 'पॉइंट्स टेबल', more: 'और पढ़ें', switchTo: 'English में पढ़ें',
        tagline: 'भारतीय और इंटरनेशनल ईस्पोर्ट्स की ख़बरें, एक जगह।', sections: 'सेक्शन', games: 'गेम्स', latest: 'ताज़ा ख़बरें',
        only: 'यह लेख अभी सिर्फ़ हिंदी में उपलब्ध है।', locale: 'hi-IN', site: 'EsportKhabar — भारतीय और इंटरनेशनल ईस्पोर्ट्स न्यूज़' },
  en: { home: 'Home', india: 'India', international: 'International', calendar: 'Calendar', points: 'Points table', more: 'Read more', switchTo: 'हिंदी में पढ़ें',
        tagline: 'Indian and international esports news, in one place.', sections: 'Sections', games: 'Games', latest: 'Latest',
        only: 'This article is only available in English for now.', locale: 'en-IN', site: 'EsportKhabar — Indian and international esports news' }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const game = k => G[k] || G.other;
const fmt = (d, l) => new Date(d + 'T00:00:00').toLocaleDateString(T[l].locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const auth = (a, l) => typeof a.author === 'string' ? a.author : (a.author[l] || a.author.en || a.author.hi);
// URL of an article in a language (null if that language is missing)
const url = (a, l) => a[l] ? (l === 'hi' ? `/news/${a.id}.html` : `/en/news/${a.id}.html`) : null;
// the language a page is shown in when the requested one is missing
const pick = (a, l) => a[l] ? l : (l === 'hi' ? 'en' : 'hi');
const href = (a, l) => url(a, pick(a, l));

// same thumbnail as app.js, so cards look identical with or without JS
const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };
function thumb(a) {
  const g = game(a.game), r = seed(a.id), id = 'g' + a.id.replace(/\W/g, '');
  const shapes = Array.from({ length: 6 }, () => {
    const x = r() * 320, y = r() * 200, s = 20 + r() * 90;
    return `<polygon points="${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}" fill="#fff" opacity="${(0.04 + r() * 0.08).toFixed(2)}"/>`;
  }).join('');
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(g.name)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.color}"/><stop offset="1" stop-color="#14151a"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/>${shapes}<path d="M0 200 L120 120 L200 160 L320 90 L320 200Z" fill="#000" opacity=".25"/><text x="16" y="184" fill="#fff" font-family="Barlow Condensed,Impact,sans-serif" font-weight="800" font-size="34" opacity=".9">${esc(g.name.toUpperCase())}</text></svg>`;
}
const tag = (a, l) => `<span class="tag"><span class="r ${a.region}">${T[l][a.region]}</span><span class="g">${esc(game(a.game).name)}</span></span>`;
const card = (a, l) => { const p = pick(a, l), c = a[p]; return `<a class="card" href="${href(a, l)}"><span class="thumb">${thumb(a)}</span><div style="margin-top:10px">${tag(a, l)}</div><div lang="${p}"><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p></div><div class="meta">${fmt(a.date, l)} · ${esc(auth(a, l))}</div></a>`; };

const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Mukta:wght@400;600;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">';
const ICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%276%27 fill=%27%23e4002b%27/%3E%3Ctext x=%2716%27 y=%2723%27 text-anchor=%27middle%27 font-family=%27Arial Black,sans-serif%27 font-size=%2718%27 fill=%27%23fff%27%3EEK%3C/text%3E%3C/svg%3E">`;
const used = Object.keys(G).filter(k => A.some(a => a.game === k));

function page(a, l) {
  const c = a[l], other = l === 'hi' ? 'en' : 'hi', t = T[l];
  const canon = SITE + url(a, l), alt = url(a, other);
  const more = A.filter(x => x !== a && (x.game === a.game || x.region === a.region)).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org', '@type': 'NewsArticle', headline: c.title.slice(0, 110), description: c.summary,
    datePublished: a.date + 'T00:00:00+05:30', dateModified: (a.updated || a.date) + 'T00:00:00+05:30', inLanguage: l,
    mainEntityOfPage: canon, author: { '@type': 'Organization', name: auth(a, l) },
    publisher: { '@type': 'Organization', name: 'EsportKhabar', url: SITE + '/' }
  };
  // lang link also saves the reader's choice for the home page (same key as app.js)
  const langLink = alt
    ? `<a class="lang" href="${alt}" hreflang="${other}" onclick="try{localStorage.setItem('lang','${other}')}catch(e){}">${l === 'hi' ? 'EN' : 'हिं'}</a>`
    : '';
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.title)} | EsportKhabar</title>
<meta name="description" content="${esc(c.summary)}">
<link rel="canonical" href="${canon}">
<link rel="alternate" hreflang="${l}" href="${canon}">
${alt ? `<link rel="alternate" hreflang="${other}" href="${SITE + alt}">\n` : ''}<meta property="og:type" content="article">
<meta property="og:site_name" content="EsportKhabar">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.summary)}">
<meta property="og:url" content="${canon}">
<meta property="article:published_time" content="${a.date}">
<meta name="twitter:card" content="summary">
${ICON}
${FONTS}
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header class="top">
  <div class="wrap bar">
    <a class="logo" href="/" aria-label="EsportKhabar home">ESPORT<span>KHABAR</span></a>
    <nav class="scroll"><a href="/#home">${t.home}</a><a href="/#india"${a.region === 'india' ? ' class="on"' : ''}>${t.india}</a><a href="/#international"${a.region === 'international' ? ' class="on"' : ''}>${t.international}</a><a href="/#calendar">${t.calendar}</a><a href="/points/">${t.points}</a></nav>
    ${langLink}
  </div>
  <div class="games"><div class="wrap scroll">${used.map(k => `<a href="/#game-${k}"${k === a.game ? ' class="on"' : ''}><i style="background:${G[k].color}"></i>${esc(G[k].name)}</a>`).join('')}</div></div>
</header>
<main class="wrap">
<article class="art">
  <a class="back" href="/#${a.region}">← ${t[a.region]}</a>
  ${alt ? '' : `<p class="fb">${t.only}</p>`}
  <div>${tag(a, l)}</div>
  <h1>${esc(c.title)}</h1>
  <p class="dek">${esc(c.summary)}</p>
  <div class="meta">${esc(auth(a, l))} · <time datetime="${a.date}">${fmt(a.date, l)}</time></div>
  <div class="thumb">${thumb(a)}</div>
  ${c.body.map(p => `<p class="b">${esc(p)}</p>`).join('\n  ')}
  ${alt ? `<div class="share"><a class="btn" href="${alt}" hreflang="${other}" onclick="try{localStorage.setItem('lang','${other}')}catch(e){}">${t.switchTo}</a></div>` : ''}
</article>
${more.length ? `<section class="sec"><div class="sec-h ${a.region}"><h2>${t.more}</h2></div><div class="grid">${more.map(x => card(x, l)).join('')}</div></section>` : ''}
</main>
<footer class="foot">
  <div class="wrap fgrid">
    <div><a class="logo" href="/" aria-label="EsportKhabar home">ESPORT<span>KHABAR</span></a><p>${t.tagline}</p></div>
    <div><h4>${t.sections}</h4><a href="/#india">${t.india}</a><a href="/#international">${t.international}</a><a href="/#calendar">${t.calendar}</a></div>
    <div><h4>${t.games}</h4>${used.map(k => `<a href="/#game-${k}">${esc(G[k].name)}</a>`).join('')}</div>
  </div>
  <p class="wrap fine">© EsportKhabar</p>
</footer>
</body>
</html>
`;
}

// ---------- write article pages (old ones of deleted articles are removed) ----------
for (const dir of ['news', 'en/news']) {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
  for (const f of fs.readdirSync(path.join(__dirname, dir))) if (f.endsWith('.html')) fs.unlinkSync(path.join(__dirname, dir, f));
}
let pages = 0;
for (const a of A) for (const l of ['hi', 'en']) if (a[l]) {
  fs.writeFileSync(path.join(__dirname, url(a, l).slice(1)), page(a, l));
  pages++;
}

// ---------- article list inside index.html (crawlers and no-JS readers see real links) ----------
const idxPath = path.join(__dirname, 'index.html');
const idx = fs.readFileSync(idxPath, 'utf8');
const list = A.length
  ? `<h1 class="pagetitle">${T.hi.latest}</h1><div class="grid">${A.slice(0, 30).map(a => card(a, 'hi')).join('')}</div>`
  : '<p>Loading…</p>';
const START = '<!--STATIC-->', END = '<!--/STATIC-->';
if (!idx.includes(START)) throw new Error('index.html mein <!--STATIC--> marker nahi mila');
fs.writeFileSync(idxPath, idx.replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}${list}${END}`));


// ============================================================
//  POINTS TABLES  (data/points.js -> /points/ aur /points/<id>.html)
// ============================================================
const P = window.POINTS || [];
const STD = { place: [10, 6, 5, 4, 3, 2, 1, 1], kill: 1 };   // BGMI standard
const pseen = new Set();
const tables = P.map(pt => {
  const where = `Points table "${pt.id}"`;
  if (!/^[a-z0-9-]+$/.test(pt.id || '')) throw new Error(`${where}: id mein sirf chhote letters, number aur - chalenge`);
  if (pseen.has(pt.id)) throw new Error(`${where}: yeh id do baar hai`);
  pseen.add(pt.id);
  if (!pt.title || !pt.title.hi) throw new Error(`${where}: title.hi chahiye`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pt.updated || '')) throw new Error(`${where}: updated "YYYY-MM-DD" format mein do`);
  if (pt.teams && new Set(pt.teams).size !== pt.teams.length) throw new Error(`${where}: teams list mein ek naam do baar hai`);
  const sc = pt.scoring || STD;
  // Sirf overall totals mile hon (har match ka data nahi): standings mode
  if (pt.standings) {
    if (!Array.isArray(pt.standings) || !pt.standings.length) throw new Error(`${where}: standings khaali hai`);
    const names = new Set();
    const rows = pt.standings.map(([name, played, wwcd, place, kills, bonus = 0], i) => {
      const rw = `${where}, standings line ${i + 1}`;
      if (!name || names.has(name)) throw new Error(`${rw}: team ka naam khaali ya do baar hai`);
      names.add(name);
      for (const [k, v] of [['matches', played], ['WWCD', wwcd], ['place points', place], ['kill points', kills], ['bonus', bonus]])
        if (!Number.isInteger(v) || v < 0) throw new Error(`${rw} (${name}): ${k} ek number hona chahiye`);
      return { name, played, wwcd, place, kills, bonus, total: place + kills + bonus, per: [] };
    }).sort((a, b) => b.total - a.total || b.wwcd - a.wwcd || b.place - a.place || b.kills - a.kills || a.name.localeCompare(b.name));
    return { ...pt, rows, nMatches: Math.max(...rows.map(r => r.played)), sc, totalsOnly: true, hasBonus: rows.some(r => r.bonus) };
  }
  if (!Array.isArray(pt.teams) || !pt.teams.length) throw new Error(`${where}: teams ki list chahiye`);
  const row = Object.fromEntries(pt.teams.map(n => [n, { name: n, place: 0, kills: 0, wwcd: 0, played: 0, bonus: 0, per: [] }]));
  (pt.matches || []).forEach((m, i) => {
    const mw = `${where}, match ${i + 1}`;
    if (!Array.isArray(m.results)) throw new Error(`${mw}: results list chahiye`);
    const inMatch = new Set();
    m.results.forEach(([name, kills], pos) => {
      if (!row[name]) throw new Error(`${mw}: "${name}" teams list mein nahi hai (spelling check karo)`);
      if (inMatch.has(name)) throw new Error(`${mw}: "${name}" do baar hai`);
      if (!Number.isInteger(kills) || kills < 0) throw new Error(`${mw}: "${name}" ke kills ek number hone chahiye`);
      inMatch.add(name);
      const pp = sc.place[pos] || 0, r = row[name];
      r.place += pp; r.kills += kills * sc.kill; r.played++;
      if (pos === 0) r.wwcd++;
      r.per[i] = { pos: pos + 1, pts: pp + kills * sc.kill };
    });
  });
  // rank: total, phir WWCD, phir placement points, phir kills
  const rows = Object.values(row).map(r => ({ ...r, total: r.place + r.kills }))
    .sort((a, b) => b.total - a.total || b.wwcd - a.wwcd || b.place - a.place || b.kills - a.kills || a.name.localeCompare(b.name));
  return { ...pt, rows, nMatches: (pt.matches || []).length, sc };
}).sort((a, b) => b.updated.localeCompare(a.updated));

function shell(title, desc, canonPath, body, ld) {
  const t = T.hi;
  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | EsportKhabar</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE + canonPath}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EsportKhabar">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE + canonPath}">
${ICON}
${FONTS}
<link rel="stylesheet" href="/style.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<header class="top">
  <div class="wrap bar">
    <a class="logo" href="/" aria-label="EsportKhabar home">ESPORT<span>KHABAR</span></a>
    <nav class="scroll"><a href="/#home">${t.home}</a><a href="/#india">${t.india}</a><a href="/#international">${t.international}</a><a href="/#calendar">${t.calendar}</a><a href="/points/" class="on">${t.points}</a></nav>
  </div>
</header>
<main class="wrap">
${body}
</main>
<footer class="foot">
  <div class="wrap fgrid">
    <div><a class="logo" href="/" aria-label="EsportKhabar home">ESPORT<span>KHABAR</span></a><p>${t.tagline}</p></div>
    <div><h4>${t.sections}</h4><a href="/#india">${t.india}</a><a href="/#international">${t.international}</a><a href="/#calendar">${t.calendar}</a><a href="/points/">${t.points}</a></div>
  </div>
  <p class="wrap fine">© EsportKhabar</p>
</footer>
</body>
</html>
`;
}

function pointsPage(pt) {
  const g = game(pt.game), title = `${pt.title.hi} पॉइंट्स टेबल`;
  const leader = pt.rows[0];
  const desc = pt.nMatches
    ? `${pt.title.hi}: ${pt.nMatches} मैच के बाद पूरा पॉइंट्स टेबल। ${leader.name} ${leader.total} पॉइंट्स के साथ सबसे ऊपर।`
    : `${pt.title.hi} का पॉइंट्स टेबल — मैच शुरू होते ही अपडेट होगा।`;
  const head = `<tr><th>#</th><th class="tm">टीम</th><th>Total</th><th title="चिकन डिनर">WWCD</th><th title="प्लेसमेंट पॉइंट्स">Place</th><th title="किल पॉइंट्स">Kills</th>${pt.hasBonus ? '<th title="पिछले स्टेज से मिले बोनस पॉइंट्स">Bonus</th>' : ''}<th title="मैच">M</th></tr>`;
  const body = pt.rows.map((r, i) => `<tr${i < 3 && pt.nMatches ? ' class="top3"' : ''}><td>${i + 1}</td><td class="tm">${esc(r.name)}</td><td class="tot">${r.total}</td><td>${r.wwcd}</td><td>${r.place}</td><td>${r.kills}</td>${pt.hasBonus ? `<td>${r.bonus ? '+' + r.bonus : 0}</td>` : ''}<td>${r.played}</td></tr>`).join('');
  const perMatch = pt.nMatches && !pt.totalsOnly ? `<details class="pmx"><summary>हर मैच का हिसाब</summary><div class="tscroll"><table class="pt small"><tr><th class="tm">टीम</th>${pt.matches.map((m, i) => `<th>M${i + 1}${m.map ? `<br><span>${esc(m.map)}</span>` : ''}</th>`).join('')}</tr>${pt.rows.map(r => `<tr><td class="tm">${esc(r.name)}</td>${pt.matches.map((_, i) => r.per[i] ? `<td>#${r.per[i].pos}<br><b>${r.per[i].pts}</b></td>` : '<td>–</td>').join('')}</tr>`).join('')}</table></div></details>` : '';
  const ord = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
  const scoring = `<p class="note">स्कोरिंग: ${pt.sc.place.map((v, i) => `${ord(i + 1)} ${v}`).join(', ')}, हर किल ${pt.sc.kill} पॉइंट। बराबरी पर: ज़्यादा WWCD, फिर प्लेसमेंट पॉइंट्स, फिर किल्स।</p>`;
  return shell(title, desc, `/points/${pt.id}.html`, `<div class="art wide">
  <a class="back" href="/points/">← सारे पॉइंट्स टेबल</a>
  <div><span class="tag"><span class="r india" style="background:${g.color};color:#fff">${esc(g.name)}</span>${pt.live ? '<span class="now">LIVE</span>' : ''}</span></div>
  <h1>${esc(title)}</h1>
  <p class="dek">${pt.nMatches ? `${pt.nMatches} मैच के बाद` : 'मैच अभी शुरू नहीं हुए'}${pt.note ? ` · ${esc(pt.note)}` : ''}</p>
  <div class="meta">अपडेट: <time datetime="${pt.updated}">${fmt(pt.updated, 'hi')}</time>${pt.source ? ` · स्रोत: ${esc(pt.source)}` : ''}</div>
  <div class="tscroll"><table class="pt">${head}${body}</table></div>
  ${pt.totalsOnly ? `<p class="note">Total = प्लेसमेंट पॉइंट्स + किल पॉइंट्स${pt.hasBonus ? ' + बोनस' : ''}। बराबरी पर: ज़्यादा WWCD, फिर प्लेसमेंट पॉइंट्स, फिर किल्स।</p>` : scoring}
  ${perMatch}
</div>`, { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: desc, inLanguage: 'hi', dateModified: pt.updated + 'T00:00:00+05:30' });
}

fs.rmSync(path.join(__dirname, 'points'), { recursive: true, force: true });
fs.mkdirSync(path.join(__dirname, 'points'), { recursive: true });
for (const pt of tables) fs.writeFileSync(path.join(__dirname, 'points', pt.id + '.html'), pointsPage(pt));
fs.writeFileSync(path.join(__dirname, 'points', 'index.html'), shell('BGMI और ईस्पोर्ट्स पॉइंट्स टेबल', 'BGMI और दूसरे ईस्पोर्ट्स टूर्नामेंट के ताज़ा पॉइंट्स टेबल, हिंदी में — हर मैच के बाद अपडेट।', '/points/',
  `<h1 class="pagetitle">पॉइंट्स टेबल</h1><p class="pagesub">BGMI और दूसरे टूर्नामेंट के ताज़ा पॉइंट्स टेबल, हर मैच के बाद अपडेट।</p>
  ${tables.length ? `<div class="cal">${tables.map(pt => `<a class="ev" style="--c:${game(pt.game).color}" href="/points/${pt.id}.html"><div class="d">${fmt(pt.updated, 'hi')}</div><div><b>${esc(pt.title.hi)}</b>${pt.live ? '<span class="now">LIVE</span>' : ''}<div class="meta">${pt.nMatches} मैच · ${pt.nMatches ? `टॉप: ${esc(pt.rows[0].name)} (${pt.rows[0].total})` : 'जल्द शुरू'}</div></div><div class="p">देखें →</div></a>`).join('')}</div>` : '<p class="empty">अभी कोई पॉइंट्स टेबल नहीं है।</p>'}`));

// ---------- sitemap + robots ----------
const urls = [`  <url><loc>${SITE}/</loc></url>`, `  <url><loc>${SITE}/points/</loc></url>`];
for (const pt of tables) urls.push(`  <url><loc>${SITE}/points/${pt.id}.html</loc><lastmod>${pt.updated}</lastmod></url>`);
for (const a of A) for (const l of ['hi', 'en']) if (a[l]) urls.push(`  <url><loc>${SITE + url(a, l)}</loc><lastmod>${a.updated || a.date}</lastmod></url>`);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`OK: ${A.length} articles, ${pages} pages, ${tables.length} points tables, sitemap me ${urls.length} URLs`);
