# EsportKhabar — esportkhabar.com

Indian + international esports news site. Plain HTML/CSS/JS — koi build step nahi, koi server nahi.

## Files
- `index.html` — page ka dhaancha
- `style.css` — design
- `app.js` — routing, search, filters, article page
- `data/articles.js` — **saara content yahan hai** (articles, upcoming matches, tournament calendar)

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

## Hindi / English toggle
- Header ka `EN` / `हिं` button. Default Hindi; reader ki choice uske browser mein yaad rehti hai.
- Menu, buttons, dates (हिंदी mahine) sab badalte hain. Team/tournament names dono mein same.
- UI ke shabd badalne hain to `app.js` ke upar `T.hi` / `T.en` mein.

Sample content hata diya gaya hai. `data/articles.js` mein ek khaali TEMPLATE comment hai — use copy karke asli articles daalo.
Khaali `MATCHES` / `EVENTS` hon to ticker chhup jaata hai aur calendar "abhi koi tournament nahi" dikhata hai.

## Free mein live kaise karein
1. GitHub pe naya repo banao, ye 4 files upload karo.
2. Repo → Settings → Pages → Branch: `main` → Save. 1-2 minute mein site live.
   (Ya Netlify/Cloudflare Pages pe folder drag-and-drop.)
3. Apna domain (~₹800–1,000/saal for .in/.com) baad mein jodo.

## Limitations (seedhi baat)
- Do bhasha = har article do baar likhna. Mehnat double hai — sirf woh articles translate karo jo chal rahe hain.
- Har article ke liye file edit karni padegi — daily 5+ articles ke liye yeh slow hai.
- SEO kamzor hai: content JavaScript se render hota hai aur har article ka alag URL/meta nahi hai.
  Google traffic chahiye to agla step: WordPress, ya Astro/Hugo + Decap CMS.
