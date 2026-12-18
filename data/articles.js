// ============================================================
//  ARTICLES — naya article add karne ke liye ek object sabse upar
//  copy-paste karo aur fields badlo.
//  region: "india" ya "international"
//  game:   GAMES list ki koi key (neeche dekho)
//  date:   "YYYY-MM-DD"
//  hi / en: dono bhasha ka title, summary, body.
//           Ek bhasha chhod bhi sakte ho — site doosri bhasha
//           dikha degi aur ek chhota note laga degi.
//  NOTE: Neeche diye sab articles SAMPLE hain (teams/tournaments
//  kaalpanik hain). Publish karne se pehle inhe hata dena.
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
  {
    id: "bharat-masters-final", region: "india", game: "bgmi", date: "2026-12-17", featured: true,
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "टीम व्यूह ने भारत मास्टर्स सीरीज़ जीती, आख़िरी दिन 41 पॉइंट्स का कमबैक",
      summary: "तीसरे दिन से पहले व्यूह सातवें स्थान पर थी। चार चिकन डिनर के बाद ट्रॉफ़ी उनके हाथ में।",
      body: [
        "भारत मास्टर्स सीरीज़ के ग्रैंड फ़ाइनल का आख़िरी दिन पूरे टूर्नामेंट का सबसे नाटकीय दिन रहा। तीसरे दिन से पहले टीम व्यूह लीडरबोर्ड पर सातवें स्थान पर थी और लीडर काल ईस्पोर्ट्स से 41 पॉइंट्स पीछे थी।",
        "एरंगल और मिरामार के पहले तीन मैचों में व्यूह ने दो चिकन डिनर लिए। पाँचवें मैच तक अंतर सिर्फ़ 6 पॉइंट्स का रह गया था।",
        "आख़िरी मैच सनहोक पर था, जहाँ व्यूह ने 14 फ़िनिश के साथ चौथा चिकन डिनर लिया और 9 पॉइंट्स से ख़िताब जीत लिया। टूर्नामेंट MVP उनके असॉल्टर को मिला, जिनके नाम 58 फ़िनिश रहे।",
        "इस जीत के साथ व्यूह अगले साल के इंटरनेशनल क्वालिफ़ायर के लिए भी सीड हो गई है।"
      ]
    },
    en: {
      title: "Team Vyuha win Bharat Masters Series with a 41-point final-day comeback",
      summary: "Vyuha sat seventh going into Day 3. Four chicken dinners later, the trophy was theirs.",
      body: [
        "The last day of the Bharat Masters Series grand finals was the most dramatic of the event. Team Vyuha started it seventh on the leaderboard, 41 points behind leaders Kaal Esports.",
        "Vyuha took two chicken dinners in the first three matches on Erangel and Miramar. By match five the gap was down to six points.",
        "The final match was on Sanhok, where Vyuha took a fourth chicken dinner with 14 finishes to win the title by nine points. Their assaulter was named tournament MVP with 58 finishes.",
        "The win also seeds Vyuha into next year's international qualifier."
      ]
    }
  },
  {
    id: "global-clash-champions", region: "international", game: "valorant", date: "2026-12-16", featured: true,
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "नॉर्थविंड फ़ाइव ने ग्लोबल क्लैश इनविटेशनल का ग्रैंड फ़ाइनल 3-2 से जीता",
      summary: "पाँचवाँ मैप ओवरटाइम में गया; 26-24 के स्कोर के साथ EMEA की टीम ने पहला इंटरनेशनल ख़िताब उठाया।",
      body: [
        "ग्लोबल क्लैश इनविटेशनल का ग्रैंड फ़ाइनल 2-2 की बराबरी पर डिसाइडर मैप तक पहुँचा।",
        "ऑरोरा गेमिंग ने अटैक हाफ़ 8-4 से ख़त्म किया, लेकिन नॉर्थविंड के डिफ़ेंस ने दूसरे हाफ़ में रीटेक्स के दम पर मैच ओवरटाइम तक खींच लिया।",
        "तीन ओवरटाइम राउंड्स के बाद नॉर्थविंड ने 26-24 से मैप और सीरीज़ जीत ली। उनके ड्यूलिस्ट को फ़ाइनल्स MVP चुना गया।",
        "यह नॉर्थविंड की पहली इंटरनेशनल ट्रॉफ़ी है, जबकि ऑरोरा के लिए यह लगातार दूसरी ग्रैंड फ़ाइनल हार है।"
      ]
    },
    en: {
      title: "Northwind Five win Global Clash Invitational grand final 3-2",
      summary: "Map five went to overtime; the EMEA side took their first international title 26-24.",
      body: [
        "The Global Clash Invitational grand final reached a deciding map level at 2-2.",
        "Aurora Gaming closed the attack half 8-4, but Northwind's defence leaned on retakes in the second half and dragged the map to overtime.",
        "After three overtime rounds Northwind took the map 26-24 and the series with it. Their duelist was named Finals MVP.",
        "It is Northwind's first international trophy, and Aurora's second straight grand final defeat."
      ]
    }
  },
  {
    id: "india-valorant-league-roster", region: "india", game: "valorant", date: "2026-12-15",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "भारतीय वैलोरेंट सीन में रोस्टर फेरबदल: तीन बड़ी टीमों ने नए IGL घोषित किए",
      summary: "ऑफ़-सीज़न शुरू होते ही ट्रांसफ़र तेज़। साउथ एशिया क्वालिफ़ायर से पहले सबकी नज़र टीम केमिस्ट्री पर।",
      body: [
        "सीज़न ख़त्म होते ही भारतीय वैलोरेंट सीन में रोस्टर बदलावों की झड़ी लग गई है। पिछले हफ़्ते टॉप-8 की तीन टीमों ने नए इन-गेम लीडर घोषित किए।",
        "टीम मैनेजरों का कहना है कि पिछले सीज़न की सबसे बड़ी कमी मिड-राउंड कॉलिंग थी, इसलिए ज़्यादातर टीमों ने अनुभवी IGL को प्राथमिकता दी।",
        "नए रोस्टर्स की पहली असली परीक्षा अगले महीने के ओपन क्वालिफ़ायर में होगी।"
      ]
    },
    en: {
      title: "Indian Valorant roster shuffle: three top teams name new IGLs",
      summary: "Transfers pick up as the off-season starts, with team chemistry in focus before South Asia qualifiers.",
      body: [
        "The end of the season has set off a wave of roster changes in Indian Valorant. Three top-eight teams announced new in-game leaders last week.",
        "Managers say mid-round calling was last season's biggest weakness, so most teams prioritised experienced IGLs.",
        "The new rosters face their first real test at next month's open qualifiers."
      ]
    }
  },
  {
    id: "major-cs2-quarterfinals", region: "international", game: "cs2", date: "2026-12-14",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "CS2 विंटर चैंपियनशिप: क्वार्टरफ़ाइनल लाइनअप तय, दो अंडरडॉग्स ने टॉप सीड्स को गिराया",
      summary: "स्विस स्टेज के बाद 8 टीमें बची हैं। इन्फ़र्नो और एंशिएंट सबसे ज़्यादा चुने गए मैप रहे।",
      body: [
        "विंटर चैंपियनशिप का स्विस स्टेज ख़त्म हो गया है और क्वार्टरफ़ाइनल की 8 टीमें तय हो गई हैं। दो टॉप-5 सीड्स बाहर हो गए।",
        "इन्फ़र्नो सबसे ज़्यादा चुना गया मैप रहा, जबकि न्यूक को सबसे ज़्यादा बैन किया गया।",
        "प्लेऑफ़ एरीना में होंगे; सभी मैच बेस्ट-ऑफ़-थ्री और ग्रैंड फ़ाइनल बेस्ट-ऑफ़-फ़ाइव होगा।"
      ]
    },
    en: {
      title: "CS2 Winter Championship: quarterfinal lineup set as two underdogs topple top seeds",
      summary: "Eight teams remain after the Swiss stage. Inferno and Ancient were the most-picked maps.",
      body: [
        "The Winter Championship Swiss stage is over and the eight quarterfinalists are confirmed. Two top-five seeds went out.",
        "Inferno was the most-picked map, while Nuke was banned the most.",
        "Playoffs move to an arena; every match is best-of-three, with a best-of-five grand final."
      ]
    }
  },
  {
    id: "free-fire-india-return", region: "india", game: "freefire", date: "2026-12-13",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "फ़्री फ़ायर MAX कम्युनिटी कप: 512 टीमों ने रजिस्टर किया, LAN फ़ाइनल मुंबई में",
      summary: "ग्रासरूट टूर्नामेंट में टियर-2 और टियर-3 शहरों से रिकॉर्ड एंट्री।",
      body: [
        "फ़्री फ़ायर MAX कम्युनिटी कप के रजिस्ट्रेशन बंद हो गए हैं और 512 टीमों ने साइन-अप किया है। आयोजकों के मुताबिक़ आधी से ज़्यादा टीमें टियर-2 और टियर-3 शहरों से हैं।",
        "ऑनलाइन क्वालिफ़ायर दो हफ़्ते चलेंगे, जिसके बाद टॉप 12 टीमें मुंबई में LAN फ़ाइनल खेलेंगी।",
        "यह फ़ॉर्मेट नए खिलाड़ियों को प्रो सीन तक पहुँचने का सीधा रास्ता देता है।"
      ]
    },
    en: {
      title: "Free Fire MAX Community Cup: 512 teams register, LAN finals in Mumbai",
      summary: "Record entries from tier-2 and tier-3 cities for the grassroots event.",
      body: [
        "Registrations for the Free Fire MAX Community Cup have closed with 512 teams signed up. Organisers say more than half come from tier-2 and tier-3 cities.",
        "Online qualifiers run for two weeks, after which the top 12 teams play the LAN finals in Mumbai.",
        "The format gives new players a direct path to the pro scene."
      ]
    }
  },
  {
    id: "lol-worlds-recap", region: "international", game: "lol", date: "2026-12-12",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "लीग ऑफ़ लेजेंड्स: ऑफ़-सीज़न के 5 सबसे बड़े ट्रांसफ़र जो अगला सीज़न बदल सकते हैं",
      summary: "एक स्टार मिड लेनर का रीजन बदलना सबसे बड़ी ख़बर है।",
      body: [
        "लीग ऑफ़ लेजेंड्स का ऑफ़-सीज़न अपने चरम पर है। सबसे ज़्यादा चर्चा एक स्टार मिड लेनर की है जो रीजन बदल रहे हैं।",
        "एनालिस्ट्स का मानना है कि इसका सीधा असर इंटरनेशनल इवेंट्स के पावर बैलेंस पर पड़ेगा।",
        "बाक़ी ट्रांसफ़र में दो जंगल स्वैप और एक पूरी बॉट लेन का मूव शामिल है।"
      ]
    },
    en: {
      title: "League of Legends: five off-season transfers that could reshape next season",
      summary: "A star mid laner switching regions is the biggest headline.",
      body: [
        "The League of Legends off-season is at its peak. The biggest talking point is a star mid laner moving regions.",
        "Analysts expect it to shift the balance of power at international events.",
        "Other moves include two jungle swaps and an entire bot lane changing teams."
      ]
    }
  },
  {
    id: "bgmi-esports-calendar", region: "india", game: "bgmi", date: "2026-12-11",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "BGMI का 2027 ईस्पोर्ट्स कैलेंडर: चार बड़े इवेंट, कुल प्राइज़ पूल पिछले साल से ज़्यादा",
      summary: "स्प्रिंग, समर और विंटर स्प्लिट के साथ एक सीज़न-एंडिंग चैंपियनशिप।",
      body: [
        "अगले साल का BGMI ईस्पोर्ट्स कैलेंडर घोषित हो गया है। इसमें तीन स्प्लिट और एक सीज़न-एंडिंग चैंपियनशिप होगी।",
        "हर स्प्लिट की टॉप टीमों को चैंपियनशिप के लिए पॉइंट्स मिलेंगे, जिससे पूरे साल लगातार अच्छे प्रदर्शन का इनाम मिलेगा।",
        "शेड्यूल पहले से तय होने से टीमों के लिए बूटकैंप और स्पॉन्सरशिप प्लान करना आसान होगा।"
      ]
    },
    en: {
      title: "BGMI's 2027 esports calendar: four major events and a bigger total prize pool",
      summary: "Spring, summer and winter splits plus a season-ending championship.",
      body: [
        "Next year's BGMI esports calendar has been announced, with three splits and a season-ending championship.",
        "Top teams in each split earn points towards the championship, rewarding consistency across the year.",
        "A fixed schedule makes bootcamps and sponsorships easier for teams to plan."
      ]
    }
  },
  {
    id: "dota-invitational", region: "international", game: "dota2", date: "2026-12-10",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "डोटा 2: नए पैच के बाद पहले इनविटेशनल में कैरी हीरोज़ का दबदबा",
      summary: "ग्रुप स्टेज के 64 गेम्स में सिर्फ़ 3 हीरोज़ का पिक-बैन रेट 80% से ऊपर।",
      body: [
        "नए पैच के बाद हुए पहले इनविटेशनल में मेटा साफ़ दिखा: कैरी हीरोज़ हर गेम के केंद्र में रहे।",
        "ग्रुप स्टेज के 64 गेम्स में तीन हीरोज़ का कॉन्टेस्ट रेट 80% से ज़्यादा रहा।",
        "कोचों का कहना है कि अगले बैलेंस अपडेट तक यही ट्रेंड चलेगा।"
      ]
    },
    en: {
      title: "Dota 2: carry heroes dominate the first invitational on the new patch",
      summary: "Only three heroes passed an 80% pick-ban rate across 64 group-stage games.",
      body: [
        "The first invitational on the new patch showed a clear meta: carry heroes sat at the centre of every game.",
        "Across 64 group-stage games, three heroes had a contest rate above 80%.",
        "Coaches expect the trend to hold until the next balance update."
      ]
    }
  },
  {
    id: "indian-org-expansion", region: "india", game: "other", date: "2026-12-09",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "भारतीय ईस्पोर्ट्स ऑर्ग्स अब कंटेंट से ज़्यादा कॉम्पिटिटिव रोस्टर पर ख़र्च कर रही हैं",
      summary: "इंडस्ट्री का फ़ोकस स्ट्रीमिंग क्रिएटर्स से प्रो टीमों की ओर खिसकता दिख रहा है।",
      body: [
        "पिछले कुछ सालों में भारतीय ईस्पोर्ट्स ऑर्गनाइज़ेशंस की कमाई का बड़ा हिस्सा कंटेंट क्रिएटर्स से आता था। अब कई ऑर्ग्स अपने कॉम्पिटिटिव रोस्टर्स में ज़्यादा निवेश कर रही हैं।",
        "इसकी वजह स्थिर टूर्नामेंट कैलेंडर और स्पॉन्सर्स की बढ़ती दिलचस्पी है।",
        "लेकिन जानकार चेताते हैं कि बिना स्थिर प्राइज़ मनी और सैलरी स्ट्रक्चर के यह मॉडल लंबे समय तक चलाना मुश्किल होगा।"
      ]
    },
    en: {
      title: "Indian esports orgs are now spending more on competitive rosters than content",
      summary: "The industry's focus appears to be shifting from streamers to pro teams.",
      body: [
        "For years, most revenue for Indian esports organisations came from content creators. Several orgs are now investing more in competitive rosters.",
        "Stable tournament calendars and growing sponsor interest are behind the shift.",
        "Experts warn the model will be hard to sustain without steady prize money and salary structures."
      ]
    }
  },
  {
    id: "mlbb-southeast-asia", region: "international", game: "mobile", date: "2026-12-08",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "मोबाइल लेजेंड्स: दक्षिण-पूर्व एशिया लीग के फ़ाइनल में रिकॉर्ड व्यूअरशिप",
      summary: "मोबाइल ईस्पोर्ट्स की ताक़त का एक और सबूत।",
      body: [
        "दक्षिण-पूर्व एशिया की मोबाइल लेजेंड्स लीग के फ़ाइनल ने इस सीज़न का व्यूअरशिप रिकॉर्ड तोड़ दिया।",
        "ग्रैंड फ़ाइनल 4-3 तक गया और आख़िरी गेम 25 मिनट से ज़्यादा चला।",
        "मोबाइल ईस्पोर्ट्स का यह पैमाना भारत के लिए भी एक ब्लूप्रिंट है।"
      ]
    },
    en: {
      title: "Mobile Legends: Southeast Asia league final draws record viewership",
      summary: "More proof of how big mobile esports has become.",
      body: [
        "The Southeast Asia Mobile Legends league final broke this season's viewership record.",
        "The grand final went to 4-3 and the last game ran past 25 minutes.",
        "That scale is a blueprint for mobile esports in India too."
      ]
    }
  }
];

// Upcoming matches strip (SAMPLE) — team/event names dono bhasha mein same rehte hain
window.MATCHES = [
  { game: "valorant", region: "india",         a: "Kaal Esports",   b: "Team Vyuha",  when: "2026-12-19T18:00", event: "South Asia Open" },
  { game: "cs2",      region: "international", a: "Northwind Five", b: "Ironpeak",    when: "2026-12-19T21:30", event: "Winter Championship QF" },
  { game: "bgmi",     region: "india",         a: "Lobby of 16",    b: "Day 1",       when: "2026-12-20T14:00", event: "Winter Scrims Cup" },
  { game: "lol",      region: "international", a: "Aurora Gaming",  b: "Red Harbor",  when: "2026-12-20T16:00", event: "Showmatch" },
  { game: "freefire", region: "india",         a: "Lobby of 12",    b: "Qualifier",   when: "2026-12-21T17:00", event: "Community Cup" }
];

// Tournament calendar (SAMPLE)
window.EVENTS = [
  { name: "Winter Championship", game: "cs2",      region: "international", start: "2026-12-12", end: "2026-12-22", prize: "$1,000,000" },
  { name: "South Asia Open",     game: "valorant", region: "india",         start: "2026-12-18", end: "2026-12-28", prize: "₹40,00,000" },
  { name: "Community Cup",       game: "freefire", region: "india",         start: "2026-12-21", end: "2027-01-10", prize: "₹15,00,000" },
  { name: "Spring Split",        game: "bgmi",     region: "india",         start: "2027-02-05", end: "2027-03-20", prize: "₹1,00,00,000" },
  { name: "Global Masters",      game: "valorant", region: "international", start: "2027-03-01", end: "2027-03-16", prize: "$500,000" }
];
