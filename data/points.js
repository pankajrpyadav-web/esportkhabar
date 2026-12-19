// ============================================================
//  POINTS TABLES — har tournament/stage ka ek object.
//  Aapko sirf har match ka result daalna hai; points, kills,
//  WWCD aur rank site khud ginti hai.
//
//  results: teams JIS ORDER mein khatam huin (1st sabse pehle),
//           har team ke saath uske kills:  ["Team Soul", 12]
//           Jo team list mein nahi, use us match ke 0 points milenge.
//  teams:   stage ki saari teams (taaki 0 wali bhi table mein dikhein).
//           Naam bilkul same likhna — "Team Soul" aur "Soul" alag maane jaayenge.
//  scoring: chhod do to BGMI ka standard system lagega
//           (1st=10, 2nd=6, 3rd=5, 4th=4, 5th=3, 6th=2, 7th=1, 8th=1, 1 kill=1).
//  live:    true = "LIVE" badge; khatam hone par false kar do.
//
//  SIRF FINAL TOTALS mile hon (har match ka result nahi), to teams/matches
//  ki jagah "standings" do — har line:
//    ["Team", matches, WWCD, placement points, kill points, bonus (optional)]
//  Total site khud jodti hai (place + kills + bonus) aur rank lagati hai.
//
//  Ek bhi galti (team ka naam teams mein nahi, ek match mein do baar)
//  ho to GitHub "Actions" mein laal X aayega aur purana table chalta rahega.
//  Neeche TEMPLATE comment mein hai — copy karke /* */ hata do.
// ============================================================

window.POINTS = [
  {
    id: "google-play-arena-bgmi-2026", game: "bgmi", live: true,
    title: { hi: "Google Play Arena BGMI 2026 ग्रैंड फ़ाइनल्स", en: "Google Play Arena BGMI 2026 Grand Finals" },
    updated: "2026-12-19",
    note: "12 ऑनलाइन मैच (15-16 दिसंबर) के बाद। आख़िरी 6 मैच 20 दिसंबर को मुकेश मिल्स, मुंबई में LAN पर",
    source: "The Gaming Diary, TalkEsport, Sportstiger (NODWIN Gaming के प्रसारण पर आधारित)",
    standings: [
      ["Revenant XSpark", 12, 3, 42, 72],
      ["Orangutan", 12, 1, 38, 67],
      ["Team SouL", 12, 1, 38, 60],
      ["Team Outrage", 12, 1, 23, 61],
      ["Nebula Esports", 12, 1, 30, 53],
      ["4TR Official", 12, 1, 23, 59],
      ["Genesis Esports", 12, 0, 24, 51],
      ["Mahi Clutchers", 12, 1, 26, 45],
      ["Thunder Hawks", 12, 1, 22, 47],
      ["Team AX", 12, 1, 22, 45],
      ["GodLike Esports", 12, 0, 17, 48],
      ["Team OK", 12, 0, 20, 41],
      ["iQOO 8Bit", 12, 1, 16, 44],
      ["Vasista Esports", 12, 0, 19, 31],
      ["GoSolo Epigrotive Gaming", 12, 0, 11, 38],
      ["Team Apex Gaming", 12, 0, 13, 30]
    ]
  },
  {
    id: "cegc-2026-grand-finals-smashdown", game: "bgmi", live: false,
    title: { hi: "CEGC 2026 ग्रैंड फ़ाइनल्स 2 (The Smashdown)", en: "CEGC 2026 Grand Finals 2 (The Smashdown)" },
    updated: "2026-12-13",
    note: "फ़ाइनल रिज़ल्ट (11-13 दिसंबर)। GodLike Esports चैंपियन; Bonus = Grand Finals 1 की रैंक से मिले पॉइंट्स",
    source: "TalkEsport, Sportsdunia (लाइव कवरेज)",
    standings: [
      ["GodLike Esports", 18, 4, 71, 94, 5],
      ["Team Outrage", 18, 2, 57, 108],
      ["Nebula Esports", 18, 2, 42, 98, 1],
      ["Mysterious 4", 18, 1, 48, 93],
      ["iQOO Revenant XSpark", 18, 1, 25, 104, 3],
      ["iQOO Team Tamilas", 18, 1, 40, 75],
      ["4TR Official", 18, 2, 41, 70],
      ["Wyld Fangs", 18, 2, 45, 62],
      ["Unsigned Esports", 18, 1, 34, 72],
      ["Vasista Esports", 18, 0, 29, 75],
      ["Myth Official", 18, 1, 26, 73],
      ["Gladiators Esports", 18, 1, 33, 57, 2],
      ["GoSolo Epigrotive Gaming", 18, 0, 28, 54, 7],
      ["K9 Esports", 18, 0, 23, 59],
      ["Thunder Hawks", 18, 0, 16, 54, 10],
      ["GoSolo Rapid Chaos", 18, 0, 18, 56]
    ]
  },
  {
    id: "pmgc-2026-grand-finals", game: "pubgm", live: false,
    title: { hi: "PMGC 2026 ग्रैंड फ़ाइनल्स", en: "PMGC 2026 Grand Finals" },
    updated: "2026-12-13",
    note: "फ़ाइनल रिज़ल्ट, इस्तांबुल। Dplus KIA चैंपियन; भारत की iQOO SouL 16वें स्थान पर",
    source: "Sportsdunia (लाइव कवरेज); टॉप 3 का मिलान gaming.net से",
    standings: [
      ["Dplus KIA", 19, 4, 70, 102],
      ["Gaming Stars Esports", 19, 2, 51, 101],
      ["Alpha7 Esports", 19, 1, 49, 95],
      ["Nongshim RedForce", 19, 3, 55, 87],
      ["Team Flash", 19, 2, 55, 87],
      ["Nigma Galaxy", 19, 1, 43, 88],
      ["AG.AL", 19, 1, 38, 89],
      ["4Thrives Esports", 19, 2, 38, 84],
      ["Sharper Esports", 19, 1, 38, 71],
      ["AK Gold Esports", 19, 1, 37, 71],
      ["BRX MSM Esports", 19, 0, 31, 66],
      ["eArena", 19, 1, 29, 62],
      ["ULF Esports", 19, 0, 20, 66],
      ["S2G Esports", 19, 0, 19, 67],
      ["OLD NOT", 19, 0, 15, 62],
      ["iQOO SouL", 19, 0, 20, 47]
    ]
  },
  {
    id: "cegc-2026-grand-finals-the-rise", game: "bgmi", live: false,
    title: { hi: "CEGC 2026 ग्रैंड फ़ाइनल्स 1 (The Rise)", en: "CEGC 2026 Grand Finals 1 (The Rise)" },
    updated: "2026-12-10",
    note: "फ़ाइनल रिज़ल्ट (9-10 दिसंबर)। टॉप 6 को Grand Finals 2 में 10/7/5/3/2/1 बोनस पॉइंट्स मिले",
    source: "TalkEsport (लाइव कवरेज)",
    standings: [
      ["Thunder Hawks", 12, 3, 44, 78],
      ["Epigrotive Gaming", 12, 1, 29, 64],
      ["GodLike Esports", 12, 2, 32, 60],
      ["RNTX", 12, 1, 21, 67],
      ["Gladiators Esports", 12, 0, 25, 62],
      ["Nebula Esports", 12, 2, 35, 46],
      ["Unsigned Esports", 12, 1, 26, 48],
      ["4TR Official", 12, 1, 30, 42],
      ["Vasista Gaming", 12, 0, 29, 42],
      ["Myth Esports", 12, 0, 24, 47],
      ["Team Outrage", 12, 0, 13, 57],
      ["Team Tamilas", 12, 0, 25, 36],
      ["K9", 12, 0, 18, 42],
      ["Wyld Fangs", 12, 0, 15, 45],
      ["Rapid Chaos Esports", 12, 1, 12, 32],
      ["Mysterious 4", 12, 0, 6, 31]
    ]
  },
  /*
  {
    id: "tournament-ka-naam-final", game: "bgmi", live: true,
    title: { hi: "टूर्नामेंट का नाम — ग्रैंड फ़ाइनल", en: "Tournament name — Grand Final" },
    updated: "2026-12-19",
    note: "Day 1 के 6 मैच के बाद",   // optional
    source: "Official stream / organiser",  // kahan se liya, zaroor likho
    teams: ["Team A", "Team B", "Team C", "Team D"],
    matches: [
      { map: "Erangel", results: [["Team A", 9], ["Team C", 4], ["Team B", 6], ["Team D", 2]] },
      { map: "Miramar", results: [["Team B", 11], ["Team A", 3], ["Team D", 5], ["Team C", 0]] }
    ]
  },
  */
];
