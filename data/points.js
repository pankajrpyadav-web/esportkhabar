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
//  Ek bhi galti (team ka naam teams mein nahi, ek match mein do baar)
//  ho to GitHub "Actions" mein laal X aayega aur purana table chalta rahega.
//  Neeche TEMPLATE comment mein hai — copy karke /* */ hata do.
// ============================================================

window.POINTS = [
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
