// ============================================================
//  ARTICLES — naya article add karne ke liye ek object sabse upar
//  copy-paste karo aur fields badlo.
//  region: "india" ya "international"
//  game:   GAMES list ki koi key (neeche dekho)
//  date:   "YYYY-MM-DD"
//  hi / en: dono bhasha ka title, summary, body.
//           Ek bhasha chhod bhi sakte ho — site doosri bhasha
//           dikha degi aur ek chhota note laga degi.
//  Sirf asli, verified khabrein daalo. Neeche ek khaali TEMPLATE
//  comment mein hai — use copy karke ARTICLES ke andar paste karo.
// ============================================================

window.GAMES = {
  bgmi:     { name: "BGMI",              color: "#f2a900" },
  valorant: { name: "Valorant",          color: "#ff4655" },
  cs2:      { name: "Counter-Strike 2",  color: "#de9b35" },
  freefire: { name: "Free Fire MAX",     color: "#ff7a00" },
  lol:      { name: "League of Legends", color: "#0ac8b9" },
  dota2:    { name: "Dota 2",            color: "#c23c2a" },
  mobile:   { name: "Mobile Legends",    color: "#3a7bff" },
  other:    { name: "Other",             color: "#7a7f8c" }
};

window.ARTICLES = [
  // TEMPLATE — copy karke /* */ hata do aur fields bharo:
  /*
  {
    id: "unique-id-yahan", region: "india", game: "bgmi", date: "2026-12-18", featured: true,
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "हिंदी हेडलाइन",
      summary: "एक-दो लाइन का सार।",
      body: ["पहला पैराग्राफ़।", "दूसरा पैराग्राफ़।"]
    },
    en: {
      title: "English headline",
      summary: "One- or two-line summary.",
      body: ["First paragraph.", "Second paragraph."]
    }
  },
  */
];

// Upcoming matches strip — khaali ho to ticker chhup jaata hai. Format:
// { game: "valorant", region: "india", a: "Team A", b: "Team B", when: "2026-12-19T18:00", event: "Event name" },
window.MATCHES = [
];

// Tournament calendar. Format:
// { name: "Event name", game: "bgmi", region: "india", start: "2027-02-05", end: "2027-03-20", prize: "₹1,00,00,000" },
window.EVENTS = [
];
