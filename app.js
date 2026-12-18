{
// ---------- UI text in both languages ----------
const T = {
  hi: {
    home: 'होम', india: 'भारत', international: 'इंटरनेशनल', calendar: 'कैलेंडर', search: 'ख़बरें खोजें',
    top: 'टॉप ख़बरें', indSec: 'भारतीय ईस्पोर्ट्स', intlSec: 'इंटरनेशनल', upcoming: 'आने वाले टूर्नामेंट', latest: 'ताज़ा ख़बरें',
    all: 'सब देखें →', more: 'और पढ़ें', copy: 'लिंक कॉपी करें', copied: 'कॉपी हो गया', live: 'लाइव', to: 'से',
    empty: 'इस सेक्शन में अभी कोई लेख नहीं है।', notFound: 'लेख नहीं मिला।',
    indTitle: 'भारतीय ईस्पोर्ट्स', indSub: 'BGMI, वैलोरेंट, फ़्री फ़ायर और भारतीय सीन की हर ख़बर।',
    intlTitle: 'इंटरनेशनल ईस्पोर्ट्स', intlSub: 'ग्लोबल टूर्नामेंट, ट्रांसफ़र और नतीजे।',
    calTitle: 'टूर्नामेंट कैलेंडर', calSub: 'भारत और दुनिया के आने वाले इवेंट।',
    gameSub: n => `${n} की सारी ख़बरें।`, results: n => `${n} नतीजे`,
    sample: 'सैंपल कंटेंट — टीमें और टूर्नामेंट काल्पनिक हैं।',
    fallback: 'यह लेख अभी सिर्फ़ अंग्रेज़ी में उपलब्ध है।',
    tagline: 'भारतीय और इंटरनेशनल ईस्पोर्ट्स की ख़बरें, एक जगह।', sections: 'सेक्शन', games: 'गेम्स',
    fine: 'इस डेमो के सभी लेख, टीमें और मैच सैंपल हैं। असली कंटेंट डालने के लिए data/articles.js एडिट करें।',
    locale: 'hi-IN', switchTo: 'English में पढ़ें'
  },
  en: {
    home: 'Home', india: 'India', international: 'International', calendar: 'Calendar', search: 'Search news',
    top: 'Top stories', indSec: 'Indian esports', intlSec: 'International', upcoming: 'Upcoming tournaments', latest: 'Latest',
    all: 'See all →', more: 'Read more', copy: 'Copy link', copied: 'Copied', live: 'LIVE', to: 'to',
    empty: 'No articles in this section yet.', notFound: 'Article not found.',
    indTitle: 'Indian esports', indSub: 'Every story from BGMI, Valorant, Free Fire and the Indian scene.',
    intlTitle: 'International esports', intlSub: 'Global tournaments, transfers and results.',
    calTitle: 'Tournament calendar', calSub: 'Upcoming events in India and around the world.',
    gameSub: n => `All ${n} news.`, results: n => `${n} result${n === 1 ? '' : 's'}`,
    sample: 'Sample content — teams and tournaments are fictional.',
    fallback: 'This article is only available in Hindi for now.',
    tagline: 'Indian and international esports news, in one place.', sections: 'Sections', games: 'Games',
    fine: 'All articles, teams and matches in this demo are samples. Edit data/articles.js to add real content.',
    locale: 'en-IN', switchTo: 'हिंदी में पढ़ें'
  }
};

let lang = 'hi';
try { const s = localStorage.getItem('lang'); if (s === 'en' || s === 'hi') lang = s; } catch {}
const t = k => T[lang][k];

const G = window.GAMES, A = [...window.ARTICLES].sort((x, y) => y.date.localeCompare(x.date));
const view = document.getElementById('view'), q = document.getElementById('q'), lb = document.getElementById('lang');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const game = k => G[k] || G.other;
const reg = r => t(r);
// article text in the current language, falling back to the other one
const L = a => a[lang] || a[lang === 'hi' ? 'en' : 'hi'];
const isFallback = a => !a[lang];
const auth = a => typeof a.author === 'string' ? a.author : (a.author[lang] || a.author.en || a.author.hi);
const fmt = d => new Date(d + (d.length === 10 ? 'T00:00' : '')).toLocaleDateString(t('locale'), { day: 'numeric', month: 'short', year: 'numeric' });
const fmtT = d => new Date(d).toLocaleString(t('locale'), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const today = () => { const n = new Date(); return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`; };

const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };

function thumb(a) {
  const g = game(a.game), r = seed(a.id), id = 'g' + a.id.replace(/\W/g, '');
  const shapes = Array.from({ length: 6 }, () => {
    const x = r() * 320, y = r() * 200, s = 20 + r() * 90;
    return `<polygon points="${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}" fill="#fff" opacity="${(0.04 + r() * 0.08).toFixed(2)}"/>`;
  }).join('');
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(g.name)}">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.color}"/><stop offset="1" stop-color="#14151a"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#${id})"/>${shapes}
    <path d="M0 200 L120 120 L200 160 L320 90 L320 200Z" fill="#000" opacity=".25"/>
    <text x="16" y="184" fill="#fff" font-family="Barlow Condensed,Impact,sans-serif" font-weight="800" font-size="34" opacity=".9">${esc(g.name.toUpperCase())}</text>
  </svg>`;
}

function arena(color) {
  const crowd = Array.from({ length: 40 }, (_, i) => { const x = i * 21 + (i % 2) * 6, h = 14 + (i * 7 % 10); return `<circle cx="${x}" cy="${520 - h}" r="9"/><rect x="${x - 11}" y="${520 - h + 6}" width="22" height="40" rx="9"/>`; }).join('');
  return `<svg viewBox="0 0 820 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="glow" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="${color}" stop-opacity=".7"/><stop offset="1" stop-color="#0c0d11" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="820" height="520" fill="#0c0d11"/><rect width="820" height="520" fill="url(#glow)"/>
    <g class="beam"><polygon points="140,0 170,0 300,420 60,420" fill="url(#beam)"/></g>
    <g class="beam" style="animation-delay:-3s"><polygon points="650,0 680,0 760,420 520,420" fill="url(#beam)"/></g>
    <rect x="250" y="40" width="320" height="170" rx="6" fill="#1b1d24" stroke="${color}" stroke-width="4"/>
    <rect x="262" y="52" width="296" height="146" fill="${color}" opacity=".25"/>
    <text x="410" y="140" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="54">GRAND FINAL</text>
    <rect x="90" y="250" width="200" height="110" rx="4" fill="#1b1d24" stroke="#ff9f1c" stroke-width="3"/>
    <rect x="530" y="250" width="200" height="110" rx="4" fill="#1b1d24" stroke="#19b6e0" stroke-width="3"/>
    <text x="190" y="315" text-anchor="middle" fill="#ff9f1c" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="44">13</text>
    <text x="630" y="315" text-anchor="middle" fill="#19b6e0" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="44">11</text>
    <path d="M60 400 H760 L800 440 H20Z" fill="#20222b"/>
    <g fill="#e4002b">${[120,170,220,600,650,700].map(x => `<rect x="${x}" y="372" width="30" height="28" rx="3"/>`).join('')}</g>
    <g fill="#050608">${crowd}</g>
  </svg>`;
}

// lang attribute on text that is in the "other" language, so fonts and screen readers handle it
const la = a => isFallback(a) ? ` lang="${lang === 'hi' ? 'en' : 'hi'}"` : '';
const tag = a => `<span class="tag"><span class="r ${a.region}">${reg(a.region)}</span><span class="g">${esc(game(a.game).name)}</span></span>`;
const card = a => `<a class="card" href="#a-${esc(a.id)}"><span class="thumb">${thumb(a)}</span><div style="margin-top:10px">${tag(a)}</div><div${la(a)}><h3>${esc(L(a).title)}</h3><p>${esc(L(a).summary)}</p></div><div class="meta">${fmt(a.date)} · ${esc(auth(a))}</div></a>`;
const mini = a => `<a class="mini" href="#a-${esc(a.id)}"><span class="thumb">${thumb(a)}</span><div>${tag(a)}<h3${la(a)}>${esc(L(a).title)}</h3></div></a>`;
const secH = (title, cls, href) => `<div class="sec-h ${cls}"><h2>${title}</h2>${href ? `<a href="${href}">${t('all')}</a>` : ''}</div>`;
const SAMPLE = () => `<p class="note">${t('sample')}</p>`;

function home() {
  const feat = A.filter(a => a.featured), lead = feat[0] || A[0];
  const rest = A.filter(a => a !== lead);
  const ind = A.filter(a => a.region === 'india' && a !== lead), intl = A.filter(a => a.region === 'international' && a !== lead);
  return `<section class="hero">
    <a class="lead" href="#a-${esc(lead.id)}">${arena(game(lead.game).color)}<div class="txt">${tag(lead)}<div${la(lead)}><h1>${esc(L(lead).title)}</h1><p>${esc(L(lead).summary)}</p></div></div></a>
    <div class="side"><h2>${t('top')}</h2>${rest.slice(0, 4).map(mini).join('')}${SAMPLE()}</div>
  </section>
  <section class="sec">${secH(t('indSec'), 'india', '#india')}<div class="grid">${ind.slice(0, 4).map(card).join('')}</div></section>
  <section class="sec">${secH(t('intlSec'), 'international', '#international')}<div class="grid">${intl.slice(0, 4).map(card).join('')}</div></section>
  <section class="sec split">
    <div>${secH(t('upcoming'), '', '#calendar')}${calList(window.EVENTS.slice(0, 3))}</div>
    <div>${secH(t('latest'), '', '')}<div class="list">${A.slice(0, 5).map(mini).join('')}</div></div>
  </section>`;
}

function listPage(title, sub, items) {
  return `<h1 class="pagetitle">${esc(title)}</h1><p class="pagesub">${esc(sub)}</p>
    ${items.length ? `<div class="grid">${items.map(card).join('')}</div>` : `<p class="empty">${t('empty')}</p>`}`;
}

function calList(evs) {
  const td = today();
  return `<div class="cal">${evs.map(e => {
    const g = game(e.game), s = new Date(e.start), en = new Date(e.end), n = new Date(td);
    const live = e.start <= td && td <= e.end, done = td > e.end;
    const pct = done ? 100 : live ? Math.round((n - s) / (en - s) * 100) : 0;
    return `<div class="ev" style="--c:${g.color}"><div class="d">${fmt(e.start)}<br><span style="color:var(--mut);font-weight:400">${t('to')} ${fmt(e.end)}</span></div>
      <div><b>${esc(e.name)}</b>${live ? `<span class="now">${t('live')}</span>` : ''}<div>${tag(e)}</div>${live ? `<div class="bar2"><i style="width:${pct}%"></i></div>` : ''}</div>
      <div class="p">${esc(e.prize)}</div></div>`;
  }).join('')}</div>`;
}

function article(a) {
  const more = A.filter(x => x !== a && (x.game === a.game || x.region === a.region)).slice(0, 3), c = L(a);
  return `<article class="art"><a class="back" href="#${a.region}">← ${reg(a.region)}</a>
    ${isFallback(a) ? `<p class="fb">${t('fallback')}</p>` : ''}
    <div>${tag(a)}</div><div${la(a)}><h1>${esc(c.title)}</h1><p class="dek">${esc(c.summary)}</p></div>
    <div class="meta">${esc(auth(a))} · ${fmt(a.date)}</div>
    <div class="thumb">${thumb(a)}</div>
    <div${la(a)}>${c.body.map(p => `<p class="b">${esc(p)}</p>`).join('')}</div>
    <div class="share"><button class="btn red" id="copy">${t('copy')}</button>${!isFallback(a) && a[lang === 'hi' ? 'en' : 'hi'] ? `<button class="btn" id="swap">${t('switchTo')}</button>` : ''}<span id="copied" class="meta" aria-live="polite"></span></div>
  </article>
  ${more.length ? `<section class="sec">${secH(t('more'), a.region, '')}<div class="grid">${more.map(card).join('')}</div></section>` : ''}`;
}

function render() {
  const h = location.hash.slice(1) || 'home', term = q.value.trim().toLowerCase();
  let html, navKey = h;
  if (term) {
    // search both languages so a Hinglish/English query still finds Hindi articles
    const hits = A.filter(a => [a.hi, a.en].filter(Boolean).map(c => c.title + c.summary + c.body.join(' ')).join(' ').concat(game(a.game).name).toLowerCase().includes(term));
    html = listPage(`"${q.value.trim()}"`, t('results')(hits.length), hits); navKey = '';
  } else if (h.startsWith('a-')) {
    const a = A.find(x => x.id === h.slice(2));
    html = a ? article(a) : `<p class="empty">${t('notFound')} <a class="back" href="#home">${t('home')}</a></p>`; navKey = a ? a.region : '';
  } else if (h === 'india') html = listPage(t('indTitle'), t('indSub'), A.filter(a => a.region === 'india'));
  else if (h === 'international') html = listPage(t('intlTitle'), t('intlSub'), A.filter(a => a.region === 'international'));
  else if (h === 'calendar') html = `<h1 class="pagetitle">${t('calTitle')}</h1><p class="pagesub">${t('calSub')}</p>${calList(window.EVENTS)}${SAMPLE()}`;
  else if (h.startsWith('game-') && G[h.slice(5)]) { const k = h.slice(5); html = listPage(G[k].name, t('gameSub')(G[k].name), A.filter(a => a.game === k)); }
  else { html = home(); navKey = 'home'; }
  view.innerHTML = html;
  document.querySelectorAll('#nav a, #games a').forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + (term ? '' : (h.startsWith('game-') ? h : navKey))));
  const c = document.getElementById('copy');
  if (c) c.addEventListener('click', async () => { const o = document.getElementById('copied'); try { await navigator.clipboard.writeText(location.href); o.textContent = t('copied'); } catch { o.textContent = location.href; } });
  const sw = document.getElementById('swap');
  if (sw) sw.addEventListener('click', () => setLang(lang === 'hi' ? 'en' : 'hi'));
}

// header, ticker and footer text that depends on language
function chrome() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  q.placeholder = t('search');
  lb.textContent = lang === 'hi' ? 'EN' : 'हिं';
  lb.setAttribute('aria-label', t('switchTo'));
  lb.title = t('switchTo');
  document.getElementById('ticker').innerHTML = window.MATCHES.map(m => `<div class="match"><span class="dot" style="background:${game(m.game).color}"></span><span><b>${esc(m.a)}</b> vs <b>${esc(m.b)}</b></span><span>${esc(game(m.game).name)} · ${esc(m.event)}</span><small>${fmtT(m.when)} · ${reg(m.region)}</small></div>`).join('');
}

function setLang(l) {
  lang = l;
  try { localStorage.setItem('lang', l); } catch {}
  chrome(); render();
}

const used = Object.keys(G).filter(k => A.some(a => a.game === k));
document.getElementById('games').innerHTML = used.map(k => `<a href="#game-${k}"><i style="background:${G[k].color}"></i>${esc(G[k].name)}</a>`).join('');
document.getElementById('fgames').innerHTML = used.map(k => `<a href="#game-${k}">${esc(G[k].name)}</a>`).join('');

let tm;
q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { render(); window.scrollTo(0, 0); }, 150); });
lb.addEventListener('click', () => setLang(lang === 'hi' ? 'en' : 'hi'));
addEventListener('hashchange', () => { q.value = ''; render(); window.scrollTo(0, 0); });
addEventListener('claude:export', e => e.detail.setRows('#view', A.map(a => ({ Title: L(a).title, Region: reg(a.region), Game: game(a.game).name, Date: a.date, Summary: L(a).summary }))));
chrome(); render();
}
