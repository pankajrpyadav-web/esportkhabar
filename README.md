# EsportKhabar — esportkhabar.com

Indian + international esports news site. Plain HTML/CSS/JS — koi build step nahi, koi server nahi.

## Files
- `index.html` — home page ka dhaancha
- `build.js` — har article ka alag page, `sitemap.xml` aur `robots.txt` banata hai
- `news/` (Hindi) aur `en/news/` (English) — article pages. **Haath se mat badlo**, ye apne aap bante hain
- `style.css` — design
- `app.js` — routing, search, filters, article page
- `data/articles.js` — **saara content yahan hai** (articles, upcoming matches, tournament calendar)
- `data/points.js` — BGMI/esports points tables
- `points/` — points table pages (apne aap bante hain, haath se mat badlo)

## Naya article kaise daalein
`data/articles.js` kholo, `ARTICLES` list mein ek object copy karo aur badlo:
- `id` — unique, sirf chhote letters aur `-` (URL banega `#a-<id>`)
- `region` — `"india"` ya `"international"`
- `game` — `bgmi`, `valorant`, `cs2`, `freefire`, `lol`, `dota2`, `mobile`, `other`
- `featured: true` — home page ke bade hero mein dikhega
- `author` — `{ hi: "इंडिया डेस्क", en: "India Desk" }`
- `hi` / `en` — har bhasha ka `title`, `summary`, `body` (body = har paragraph ek string)
  - Agar ek hi bhasha mein likha hai to doosri chhod do: site wahi article dikhayegi aur
    upar note laga degi "sirf Hindi/English mein uplabdh". Article gayab nahi hoga.

## Points table kaise daalein
`data/points.js` kholo, TEMPLATE copy karo aur bharo:
- `teams` — stage ki saari teams, naam har jagah bilkul same
- `matches` — har match ke baad ek line: teams **jis order mein khatam huin** (1st sabse pehle) aur unke kills
  `{ map: "Erangel", results: [["Team Soul", 12], ["GodLike", 8], ...] }`
- Points, WWCD aur rank site khud ginti hai (BGMI standard: 1st=10, 2nd=6, 3rd=5, 4th=4, 5th=3, 6th=2, 7-8th=1, 1 kill=1).
  Kisi tournament ka scoring alag ho to `scoring: { place: [...], kill: 1 }` do.
- `updated` date har baar badlo, aur tournament khatam ho to `live: false`.
- Page banega: `esportkhabar.com/points/<id>.html`. Sab tables: `esportkhabar.com/points/`
- Sirf official stream/organiser ke result daalo aur `source` mein likho.

## Hindi / English toggle
- Header ka `EN` / `हिं` button. Default Hindi; reader ki choice uske browser mein yaad rehti hai.
- Menu, buttons, dates (हिंदी mahine) sab badalte hain. Team/tournament names dono mein same.
- UI ke shabd badalne hain to `app.js` ke upar `T.hi` / `T.en` mein.

Sample content hata diya gaya hai. `data/articles.js` mein ek khaali TEMPLATE comment hai — use copy karke asli articles daalo.
Khaali `MATCHES` / `EVENTS` hon to ticker chhup jaata hai aur calendar "abhi koi tournament nahi" dikhata hai.

## Article daalne ke baad kya hota hai
GitHub par `data/articles.js` save (commit) karte hi `.github/workflows/build.yml` chalta hai:
article pages, sitemap aur home page ki list 1-2 minute mein apne aap update ho jaati hai.
- Galti ho (id do baar, date galat format, title missing) to repo ke **Actions** tab mein laal X dikhega
  aur wajah Hindi/Hinglish mein likhi hogi. Tab tak purani site chalti rehti hai.
- Computer par kaam kar rahe ho to `node build.js` khud bhi chala sakte ho.

## Google mein laane ke liye (ek baar)
1. search.google.com/search-console par `esportkhabar.com` jodo (Domain property, DNS TXT record se verify).
2. Sitemaps mein `sitemap.xml` submit karo.

## Limitations (seedhi baat)
- Do bhasha = har article do baar likhna. Mehnat double hai — sirf woh articles translate karo jo chal rahe hain.
- Har article ke liye file edit karni padegi — daily 5+ articles ke liye yeh slow hai.
- Har article ka alag URL, title, description aur NewsArticle data hai, lekin images nahi hain.
  Google Discover/News ke liye har article mein asli photo (1200px+ chaudi) chahiye hogi.
