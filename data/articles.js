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
  pubgm:    { name: "PUBG Mobile",       color: "#2fb37c" },
  other:    { name: "Other",             color: "#7a7f8c" }
};

window.ARTICLES = [
  {
    id: "google-play-arena-bgmi-lan-final-preview", region: "india", game: "bgmi", date: "2026-12-19", featured: true,
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "Google Play Arena BGMI LAN फ़िनाले 20 दिसंबर को: Revenant XSpark 114 पॉइंट्स के साथ टॉप पर",
      summary: "12 ऑनलाइन मैच के बाद Revenant XSpark, Orangutan से 9 पॉइंट्स आगे है। ख़िताब का फ़ैसला मुंबई के मुकेश मिल्स में होने वाले आख़िरी 6 मैच से होगा।",
      body: [
        "Google Play Arena BGMI 2026 का चैंपियन रविवार, 20 दिसंबर को तय होगा। NODWIN Gaming और Google Play के इस टूर्नामेंट के ग्रैंड फ़ाइनल्स में 16 टीमें कुल 18 मैच खेल रही हैं। इनमें से 12 मैच 15 और 16 दिसंबर को ऑनलाइन हो चुके हैं, और आख़िरी 6 मैच मुंबई के कोलाबा स्थित मुकेश मिल्स में LAN पर होंगे।",
        "12 मैच के बाद Revenant XSpark (RNTX) 114 पॉइंट्स और 3 चिकन डिनर के साथ पहले नंबर पर है। Orangutan 105 पॉइंट्स के साथ दूसरे और Team SouL 98 पॉइंट्स के साथ तीसरे स्थान पर है। इसके बाद Team Outrage (84), Nebula Esports (83) और 4TR Official (82) हैं।",
        "पहले दिन का सबसे बड़ा नाम Revenant XSpark रहा, जिसने Erangel पर लगातार दो मैच (तीसरा और चौथा) जीते। बाक़ी मैच Thunder Hawks, 4TR Official, Mahi Clutchers और Team AX के नाम रहे। MS धोनी की टीम Mahi Clutchers अभी 71 पॉइंट्स के साथ आठवें स्थान पर है।",
        "बड़ी टीमों में GodLike Esports की शुरुआत ख़राब रही। 12 मैच में एक भी चिकन डिनर न मिलने से टीम 65 पॉइंट्स के साथ 11वें स्थान पर है। Gladiators Esports का रोस्टर ख़रीदने वाली Team Apex Gaming 43 पॉइंट्स के साथ सबसे नीचे है।",
        "रेस अभी खुली है। ज़्यादातर BGMI टूर्नामेंट्स में एक चिकन डिनर पर 10 प्लेसमेंट पॉइंट्स और हर किल पर एक पॉइंट मिलता है, यानी एक अच्छा मैच ही 20 से ज़्यादा पॉइंट्स दिला सकता है। ऐसे में 6 मैच में 9 पॉइंट्स का अंतर आसानी से पलट सकता है। ख़ासकर Orangutan और Team SouL के पास LAN पर वापसी का पूरा मौक़ा है।",
        "रिपोर्ट्स के मुताबिक़ BGMI का कुल प्राइज़ पूल ₹28 लाख है और विजेता को ₹10 लाख मिलेंगे। हालाँकि आयोजकों ने अभी पूरा बँटवारा आधिकारिक तौर पर जारी नहीं किया है। मैच NODWIN Gaming के YouTube चैनल पर लाइव दिखाए जाएँगे।",
        "पूरा पॉइंट्स टेबल (सभी 16 टीमें, WWCD, प्लेसमेंट और किल पॉइंट्स): esportkhabar.com/points/google-play-arena-bgmi-2026.html",
        "स्रोत: TalkEsport, Sportsdunia, The Gaming Diary (NODWIN Gaming के प्रसारण पर आधारित कवरेज)"
      ]
    },
    en: {
      title: "Google Play Arena BGMI LAN final on December 20: Revenant XSpark lead on 114 points",
      summary: "After 12 online matches, Revenant XSpark are nine points clear of Orangutan. The last six matches at Mukesh Mills, Mumbai, decide the title.",
      body: [
        "The Google Play Arena BGMI 2026 champion will be decided on Sunday, December 20. Sixteen teams are playing 18 matches in the Grand Finals run by NODWIN Gaming and Google Play: 12 were played online on December 15 and 16, and the final six are on LAN at Mukesh Mills in Colaba, Mumbai.",
        "Revenant XSpark (RNTX) top the table after 12 matches with 114 points and three chicken dinners. Orangutan are second on 105 and Team SouL third on 98, followed by Team Outrage (84), Nebula Esports (83) and 4TR Official (82).",
        "Revenant XSpark set the pace on Day 1 by winning back-to-back matches on Erangel (games three and four). The other Day 1 wins went to Thunder Hawks, 4TR Official, Mahi Clutchers and Team AX. MS Dhoni's club Mahi Clutchers sit eighth on 71 points.",
        "GodLike Esports have had a rough event so far: no chicken dinner in 12 matches leaves them 11th on 65 points. Team Apex Gaming, who signed the Gladiators Esports roster before the event, are last on 43.",
        "The title is still open. Most BGMI events award 10 placement points for a chicken dinner plus a point per kill, so one strong match can be worth 20-plus points and a nine-point gap can disappear over six matches, and Orangutan and Team SouL both have a real shot on LAN.",
        "Reports put the BGMI prize pool at ₹28 lakh with ₹10 lakh for the winner, though the organisers have not published an official breakdown. The matches stream on NODWIN Gaming's YouTube channel.",
        "Full points table (all 16 teams, WWCD, placement and kill points): esportkhabar.com/points/google-play-arena-bgmi-2026.html",
        "Sources: TalkEsport, Sportsdunia, The Gaming Diary (coverage based on NODWIN Gaming's broadcast)"
      ]
    }
  },
  {
    id: "s8ul-wins-google-play-arena-free-fire-2026", region: "india", game: "freefire", date: "2026-12-19",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "S8UL ने जीता Google Play Arena Free Fire 2026, GodLike सिर्फ़ 3 पॉइंट्स से चूका",
      summary: "मुंबई के मुकेश मिल्स में 18 मैच के फ़ाइनल के बाद S8UL Esports 293 पॉइंट्स के साथ चैंपियन बनी और ₹6.5 लाख का पहला इनाम जीता।",
      body: [
        "S8UL Esports, Google Play Arena Free Fire 2026 की चैंपियन बन गई है। 19 दिसंबर को मुंबई के मुकेश मिल्स में खेले गए LAN फ़िनाले के बाद टीम 18 मैच में 293 पॉइंट्स के साथ पहले नंबर पर रही।",
        "मुक़ाबला आख़िरी मैच तक बेहद क़रीबी रहा। GodLike Esports 290 पॉइंट्स के साथ सिर्फ़ 3 पॉइंट्स पीछे दूसरे स्थान पर रही, जबकि iQOO OG x Elite 287 पॉइंट्स के साथ तीसरे नंबर पर रही। MS धोनी की टीम Mahi Clutchers 258 पॉइंट्स लेकर चौथे स्थान पर रही।",
        "S8UL की जीत की सबसे बड़ी वजह उसकी आक्रामक खेल शैली रही। टीम के 293 में से 189 पॉइंट्स किल्स से आए और 104 प्लेसमेंट से। पूरे फ़ाइनल में S8UL को सिर्फ़ एक Booyah मिला, यानी टीम ने मैच जीतने से ज़्यादा लगातार किल्स और अच्छी पोज़ीशन पर भरोसा किया।",
        "जीत के साथ S8UL को ₹6.5 लाख का पहला इनाम मिला। Free Fire का कुल प्राइज़ पूल ₹21 लाख था। S8UL के विनिंग पोस्टर में Troll, Noor, Jack, Prinzx और Bunny के नाम हैं।",
        "यह टूर्नामेंट Google Play और NODWIN Gaming के Google Play Arena का हिस्सा था, जिसमें S8UL, GodLike, Orangutan, Revenant XSpark, Team Apex Gaming और Mahi Clutchers जैसे पार्टनर क्लब अलग-अलग गेम्स में खेल रहे हैं। Arena का BGMI फ़िनाले 20 दिसंबर को इसी वेन्यू पर होगा।",
        "स्रोत: TalkEsport, Sportskeeda, Liquipedia; S8UL Esports का आधिकारिक X पोस्ट"
      ]
    },
    en: {
      title: "S8UL win Google Play Arena Free Fire 2026, GodLike miss out by three points",
      summary: "S8UL Esports finished the 18-match final at Mukesh Mills, Mumbai, on 293 points and took the ₹6.5 lakh first prize.",
      body: [
        "S8UL Esports are the Google Play Arena Free Fire 2026 champions. After the LAN finale at Mukesh Mills in Mumbai on December 19, they topped the 18-match final with 293 points.",
        "It went down to the wire. GodLike Esports finished second on 290, just three points back, and iQOO OG x Elite were third on 287. MS Dhoni's Mahi Clutchers came fourth with 258.",
        "S8UL won it with aggression: 189 of their 293 points came from eliminations and 104 from placement. They took only one Booyah in the whole final, relying on steady kills and good positions rather than match wins.",
        "The win is worth ₹6.5 lakh from a ₹21 lakh Free Fire prize pool. S8UL's champions poster lists Troll, Noor, Jack, Prinzx and Bunny.",
        "The event is part of Google Play Arena, run by Google Play and NODWIN Gaming, where partner clubs including S8UL, GodLike, Orangutan, Revenant XSpark, Team Apex Gaming and Mahi Clutchers compete across several games. The Arena's BGMI finale is at the same venue on December 20.",
        "Sources: TalkEsport, Sportskeeda, Liquipedia; S8UL Esports' official X post"
      ]
    }
  },
  {
    id: "bgmi-4-8-update-release-date", region: "india", game: "bgmi", date: "2026-12-19",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "BGMI 4.8 अपडेट कब आएगा? रिलीज़ डेट, मौजूदा सीज़न और ज़रूरी बातें",
      summary: "KRAFTON India ने अभी BGMI 4.8 की तारीख़ घोषित नहीं की है। पिछले अपडेट्स के पैटर्न के हिसाब से यह जनवरी 2027 के मध्य के आसपास आ सकता है।",
      body: [
        "BGMI खिलाड़ियों के बीच इस वक़्त सबसे बड़ा सवाल है कि 4.8 अपडेट कब आएगा। सीधा जवाब: KRAFTON India ने अभी तक BGMI 4.8 की आधिकारिक रिलीज़ डेट घोषित नहीं की है।",
        "BGMI का मौजूदा वर्ज़न 4.7 है, जो 18 नवंबर 2026 को आया था। इसका सीज़न, जिसमें Arctic Chronicles और Erangel Subzero शामिल हैं, 18 जनवरी 2027 तक चलेगा। आमतौर पर नया अपडेट मौजूदा सीज़न ख़त्म होने के आसपास आता है।",
        "पिछले अपडेट्स का पैटर्न देखें तो BGMI का बड़ा अपडेट PUBG Mobile के अपडेट के लगभग एक हफ़्ते बाद आता है। PUBG Mobile 4.8 का बीटा वर्ज़न आ चुका है और उसका अपडेट जनवरी 2027 में आने की उम्मीद है। इसी आधार पर BGMI 4.8 के जनवरी 2027 के मध्य के आसपास आने का अनुमान है। ध्यान रहे, यह सिर्फ़ अनुमान है, घोषणा नहीं।",
        "KRAFTON India आमतौर पर अपडेट से कुछ दिन पहले BGMI की आधिकारिक वेबसाइट और सोशल मीडिया पर तारीख़ और समय बताता है। अपडेट एक साथ नहीं, बल्कि हिस्सों में आता है: पहले कुछ प्रतिशत Android यूज़र्स को, फिर सबको। iPhone पर अपडेट आमतौर पर एक बार में आता है।",
        "एक ज़रूरी सावधानी: अपडेट सिर्फ़ Google Play Store, App Store या BGMI की आधिकारिक वेबसाइट से ही डाउनलोड करें। सोशल मीडिया पर \"4.8 APK\" के नाम से घूमने वाले लिंक से अकाउंट बैन या फ़ोन में मालवेयर का ख़तरा रहता है।",
        "जैसे ही KRAFTON India तारीख़ घोषित करेगा, हम इस लेख को अपडेट करेंगे।",
        "स्रोत: TalkEsport (BGMI अपडेट्स पेज), पिछले BGMI अपडेट्स की आधिकारिक रोलआउट घोषणाएँ"
      ]
    },
    en: {
      title: "BGMI 4.8 update release date: when is it coming?",
      summary: "KRAFTON India has not announced a date for BGMI 4.8 yet. Going by past updates, it is likely around mid-January 2027.",
      body: [
        "The big question for BGMI players right now is when the 4.8 update will arrive. The short answer: KRAFTON India has not announced an official BGMI 4.8 release date yet.",
        "The current version is BGMI 4.7, released on November 18, 2026. Its season, including Arctic Chronicles and Erangel Subzero, runs until January 18, 2027, and new updates usually land around the end of a season.",
        "BGMI's major updates typically follow PUBG Mobile's by about a week. The PUBG Mobile 4.8 beta is already out and that update is expected in January 2027, which puts BGMI 4.8 around mid-January 2027. That is an estimate based on the pattern, not an announcement.",
        "KRAFTON India normally confirms the date and time a few days ahead on the official BGMI website and social channels. Updates roll out in stages on Android, starting with a share of users before reaching everyone, while iPhone usually gets it all at once.",
        "One warning: download updates only from the Google Play Store, the App Store or BGMI's official website. \"4.8 APK\" links shared on social media can get your account banned or put malware on your phone.",
        "We will update this article as soon as KRAFTON India announces the date.",
        "Sources: TalkEsport (BGMI updates page), official rollout announcements for previous BGMI updates"
      ]
    }
  },
  {
    id: "riot-bans-2-5-million-valorant-accounts-2026", region: "international", game: "valorant", date: "2026-12-19",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "Valorant में 2026 में करीब 25 लाख अकाउंट बैन, Riot ने बताया अब तक का सबसे बड़ा आँकड़ा",
      summary: "चीटिंग, बूस्टिंग, स्मर्फिंग और स्ट्रीम स्नाइपिंग के लिए इस साल रिकॉर्ड बैन हुए। 2027 में Riot का निशाना AI वाले चीट्स पर होगा।",
      body: [
        "Riot Games ने बताया है कि 2026 में Valorant के करीब 25 लाख (2.5 मिलियन) अकाउंट बैन किए गए। Riot की एंटी-चीट टीम Vanguard के मुताबिक़ यह किसी एक साल का अब तक का सबसे बड़ा आँकड़ा है। ये आँकड़े 16 दिसंबर को जारी किए गए।",
        "बैन चार तरह की गड़बड़ियों के लिए हुए: चीटिंग, बूस्टिंग, स्मर्फिंग और स्ट्रीम स्नाइपिंग। Riot ने यह नहीं बताया कि किस वजह से कितने अकाउंट बैन हुए। कंपनी के मुताबिक़ चीट इस्तेमाल करने वाले खिलाड़ी औसतन 9 से कम मैच खेल पाए, उसके बाद पकड़े गए।",
        "इस साल का सबसे बड़ा बदलाव बूस्टिंग के ख़िलाफ़ रहा। Vanguard अब अंदाज़ा लगा सकता है कि कीबोर्ड पर बैठा खिलाड़ी कितना स्किल वाला है। अगर किसी अकाउंट को कोई और चला रहा है, तो सिस्टम उसे पकड़ लेता है। जुलाई 2026 में यह सिस्टम League of Legends से Valorant में आया। Riot के मुताबिक़ दोनों गेम्स के रैंक्ड में रोज़ करीब 9% अकाउंट उनके असली मालिक नहीं, कोई और चला रहा था।",
        "2027 के लिए Riot ने AI पर आधारित चीट्स को निशाना बनाने की बात कही है। इसमें वो टूल्स शामिल हैं जो खिलाड़ी के PC पर मैच का विश्लेषण करते हैं, और AI से ख़ुद निशाना साधने वाले एमबॉट्स भी। इसके लिए VanNet नाम का सिस्टम बन रहा है, जो रीप्ले डेटा से इंसानी और मशीनी इनपुट में फ़र्क़ पहचानेगा। इसकी लॉन्च डेट अभी तय नहीं है।",
        "भारतीय खिलाड़ियों के लिए सीधी सलाह: दूसरों से अकाउंट न ख़रीदें, अपना अकाउंट किसी को रैंक बढ़ाने के लिए न दें, और \"रैंक बूस्ट\" बेचने वालों से दूर रहें। ख़रीदे गए या बिना असली मालिक वाले अकाउंट सीधे बैन हो सकते हैं।",
        "स्रोत: Riot Games (Vanguard टीम के आँकड़े), Strafe Esports, TalkEsport, Dot Esports"
      ]
    },
    en: {
      title: "Riot banned nearly 2.5 million Valorant accounts in 2026, a record year",
      summary: "Cheating, boosting, smurfing and stream sniping drove the highest annual ban count yet. In 2027, Riot is going after AI-powered cheats.",
      body: [
        "Riot Games says it banned nearly 2.5 million Valorant accounts in 2026, the highest yearly total its Vanguard anti-cheat team has recorded. The figures were released on December 16.",
        "The bans covered four kinds of abuse: cheating, boosting, smurfing and stream sniping. Riot did not break the total down by offence. It said cheaters lasted fewer than nine matches on average before being banned.",
        "The biggest shift this year was against boosting. Vanguard can now estimate the skill of the person at the keyboard and flag accounts being played by someone else. The system came to Valorant from League of Legends in July 2026, and Riot says about 9% of daily ranked accounts across the two games were being piloted by someone other than their owner.",
        "For 2027, Riot plans to target AI-based cheats, including tools that analyse matches on a player's PC and aimbots that adjust aim automatically. It is building a system called VanNet that uses replay data to tell human input from automated input. There is no launch date yet.",
        "Simple advice for players in India: don't buy accounts, don't hand your account to anyone to raise your rank, and stay away from sellers of \"rank boosts\". Bought or ownerless accounts can be banned outright.",
        "Sources: Riot Games (Vanguard team figures), Strafe Esports, TalkEsport, Dot Esports"
      ]
    }
  },
  {
    id: "team-apex-gaming-signs-gladiators-bgmi", region: "india", game: "bgmi", date: "2026-12-19",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "Team Apex Gaming ने Gladiators Esports का BGMI रोस्टर साइन किया, Destro बने मेंटर",
      summary: "BMSD 2026 के रनर-अप रहे Neyo, AquaNox, Justin और DeltaPG अब जोनाथन के साथ खेलेंगे। Robin कोच बने रहेंगे।",
      body: [
        "Team Apex Gaming (TAG) ने 14 दिसंबर को Gladiators Esports का BGMI रोस्टर साइन करने का ऐलान किया। टीम में IGL नमन \"Neyo\" आदियानी, हर्ष \"AquaNox\" राव, जस्टिन नादर और पार्थ \"DeltaPG\" गर्ग हैं। पाँचवें खिलाड़ी TAG के फ़ाउंडर जोनाथन अमराल हैं, जिन्होंने GodLike छोड़ने के बाद अप्रैल में यह संगठन शुरू किया था।",
        "Gladiators के पूर्व कप्तान अम्मार \"Destro\" ख़ान टीम के मेंटर होंगे, और रॉबिन सिंह शेखावत कोच बने रहेंगे।",
        "यह रोस्टर 2026 में अच्छी फ़ॉर्म में था। 18 अक्टूबर को हैदराबाद में हुए BMSD 2026 में टीम 141 पॉइंट्स के साथ दूसरे स्थान पर रही, विजेता iQOO SouL से 14 पॉइंट्स पीछे। इसके बाद BMIC 2026 में टीम चौथे स्थान पर रही और PMGC का टिकट सिर्फ़ 5 पॉइंट्स से चूक गई।",
        "TAG ने लगातार ख़राब नतीजों के बाद अपने पिछले खिलाड़ियों से नाता तोड़ा था। नई टीम की शुरुआत भी मुश्किल रही है: Google Play Arena के ग्रैंड फ़ाइनल्स में दो दिन बाद TAG 43 पॉइंट्स के साथ 16वें यानी आख़िरी स्थान पर है।",
        "स्रोत: TalkEsport, Sportskeeda, SportsAdda, Outlook Respawn"
      ]
    },
    en: {
      title: "Team Apex Gaming sign Gladiators Esports' BGMI roster, Destro becomes mentor",
      summary: "BMSD 2026 runners-up Neyo, AquaNox, Justin and DeltaPG will now play alongside Jonathan, with Robin staying on as coach.",
      body: [
        "Team Apex Gaming (TAG) announced the signing of the former Gladiators Esports BGMI roster on December 14. The lineup is IGL Naman \"Neyo\" Adiani, Harsh \"AquaNox\" Rao, Justin Nadar and Parth \"DeltaPG\" Garg. The fifth player is TAG founder Jonathan Amaral, who launched the organisation in April after leaving GodLike.",
        "Former Gladiators captain Ammar \"Destro\" Khan joins as mentor, and Robin Singh Shekhawat stays on as coach.",
        "The roster had a strong 2026. At BMSD 2026 in Hyderabad on October 18 it finished second on 141 points, 14 behind champions iQOO SouL, then placed fourth at BMIC 2026, missing a PMGC spot by five points.",
        "TAG had parted ways with its previous players after a run of poor results. The new team's start has been hard: after two days of the Google Play Arena Grand Finals, TAG are 16th and last with 43 points.",
        "Sources: TalkEsport, Sportskeeda, SportsAdda, Outlook Respawn"
      ]
    }
  },
  {
    id: "chovy-lck-player-of-the-year-2026", region: "international", game: "lol", date: "2026-12-19",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "Chovy पहली बार बने LCK Player of the Year, Gen.G ने पाँच में से चार पोज़िशनल अवॉर्ड जीते",
      summary: "16 दिसंबर को हुए LCK Awards 2026 में Gen.G के मिड लेनर ने कुल पाँच अवॉर्ड अपने नाम किए।",
      body: [
        "Gen.G के मिड लेनर जियोंग जी-हून \"Chovy\" को 16 दिसंबर को हुए सालाना समारोह में LCK 2026 का Player of the Year चुना गया। यह उनके करियर में पहली बार है। इस अवॉर्ड की दौड़ में उन्होंने Zeus (चोई वू-जे) और अपने ही टीममेट Ruler (पार्क जे-ह्योक) को पीछे छोड़ा।",
        "Chovy ने कुल पाँच अवॉर्ड जीते: Player of the Year, Mid of the Year, All-LCK First Team में जगह, Regular Round MVP और सबसे ज़्यादा Player of the Match।",
        "पोज़िशनल अवॉर्ड्स में Gen.G का दबदबा रहा। सपोर्ट को छोड़कर बाक़ी सभी पोज़िशन के अवॉर्ड Gen.G के खिलाड़ियों को मिले।",
        "Gen.G के लिए 2026 घरेलू स्तर पर शानदार रहा। टीम ने इस साल LCK Cup और LCK, दोनों ख़िताब जीते।",
        "स्रोत: Sheep Esports, The Kukmin Daily, Esports.net"
      ]
    },
    en: {
      title: "Chovy wins his first LCK Player of the Year as Gen.G take four of five positional awards",
      summary: "Gen.G's mid laner collected five awards in total at the LCK Awards 2026 on December 16.",
      body: [
        "Gen.G mid laner Jeong Ji-hoon \"Chovy\" was named LCK Player of the Year for 2026 at the year-end ceremony on December 16, the first time he has won it. He beat Zeus (Choi Woo-je) and his Gen.G teammate Ruler (Park Jae-hyuk) to the award.",
        "Chovy won five awards in total: Player of the Year, Mid of the Year, a place on the All-LCK First Team, Regular Round MVP and Most Player of the Match.",
        "Gen.G dominated the positional awards, winning every role except support.",
        "It caps a strong domestic year for Gen.G, who won both the LCK Cup and the LCK title in 2026.",
        "Source: Sheep Esports, The Kukmin Daily, Esports.net"
      ]
    }
  },
  {
    id: "cloud9-exits-valorant", region: "international", game: "valorant", date: "2026-12-19",
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "छह साल बाद Cloud9 ने कॉम्पिटिटिव VALORANT छोड़ा, कहा: नॉन-पार्टनर टीम चलाना आर्थिक रूप से संभव नहीं",
      summary: "VCT Americas Kickoff 2027 के लिए क्वालिफ़ाई न कर पाने के बाद अमेरिकी संगठन ने टीम बंद की। खिलाड़ी अब फ़्री एजेंट हैं।",
      body: [
        "अमेरिकी संगठन Cloud9 ने 4 दिसंबर को कॉम्पिटिटिव VALORANT से हटने का ऐलान किया। CEO और को-फ़ाउंडर जैक एटिएन ने कहा कि बिना पार्टनरशिप वाली टीम चलाना संगठन के लिए \"just isn't financially viable\", यानी आर्थिक रूप से संभव नहीं है।",
        "Cloud9 2023 से 2026 तक, चार सीज़न VCT Americas पार्टनरशिप प्रोग्राम का हिस्सा रहा। पार्टनर स्लॉट के बिना टीम को क्वालिफ़ायर से जगह बनानी थी, लेकिन वह 2027 VCT Americas Kickoff के लिए क्वालिफ़ाई नहीं कर पाई।",
        "पाँचों खिलाड़ी और कोच अब दूसरी टीमों से जुड़ने के लिए आज़ाद हैं। एटिएन ने वापसी का रास्ता खुला रखा है: अगर VALORANT ईस्पोर्ट्स का ढाँचा संगठन के लिए आर्थिक रूप से टिकाऊ बनता है, तो Cloud9 लौट सकता है।",
        "यह फ़ैसला उस दौर में आया है जब Riot VCT 2027 को ज़्यादा खुले क्वालिफ़िकेशन के साथ बढ़ा रहा है। फिर भी नॉन-पार्टनर टीमों के लिए कमाई का सवाल बना हुआ है। भारत में Global Esports भी अक्टूबर में VCT Pacific जीतने के बावजूद ईस्पोर्ट्स छोड़ चुका है।",
        "स्रोत: Dot Esports, TalkEsport, GameRiv"
      ]
    },
    en: {
      title: "Cloud9 leave competitive VALORANT after six years, say a non-partnered team isn't financially viable",
      summary: "The North American organisation shut its team after failing to qualify for VCT Americas Kickoff 2027. The players are now free agents.",
      body: [
        "Cloud9 announced on December 4 that it is leaving competitive VALORANT. CEO and co-founder Jack Etienne said running a non-partnered team \"just isn't financially viable\" for the organisation.",
        "Cloud9 was part of the VCT Americas partnership programme for four seasons, from 2023 to 2026. Without a partner slot, the team had to qualify, and it failed to reach the 2027 VCT Americas Kickoff.",
        "All five players and the coach are free to join other teams. Etienne left the door open: Cloud9 could return if the VALORANT esports ecosystem becomes financially sustainable for the organisation.",
        "The exit comes as Riot expands VCT 2027 with more open qualification, while the money question for non-partnered teams remains. In India, Global Esports also left esports in October despite winning VCT Pacific.",
        "Source: Dot Esports, TalkEsport, GameRiv"
      ]
    }
  },
  {
    id: "furia-pgl-major-singapore-2026", region: "international", game: "cs2", date: "2026-12-13", featured: true,
    author: { hi: "ग्लोबल डेस्क", en: "Global Desk" },
    hi: {
      title: "FURIA बनी CS2 मेजर चैंपियन, सिंगापुर फ़ाइनल में NAVI को 3-1 से हराया",
      summary: "PGL CS2 Major Singapore 2026 के बेस्ट-ऑफ़-5 ग्रैंड फ़ाइनल में ब्राज़ील की FURIA ने Natus Vincere को 3-1 से हराकर ट्रॉफ़ी उठाई।",
      body: [
        "PGL CS2 Major Singapore 2026 का ख़िताब FURIA के नाम रहा। 13 दिसंबर को सिंगापुर इंडोर स्टेडियम में खेले गए बेस्ट-ऑफ़-5 ग्रैंड फ़ाइनल में FURIA ने Natus Vincere (NAVI) को 3-1 से हराया।",
        "प्लेऑफ़ में FURIA का रास्ता आसान नहीं था। क्वार्टरफ़ाइनल में उन्होंने Team Spirit को 2-1 से हराया और सेमीफ़ाइनल में The One को 2-0 से बाहर किया। दूसरी तरफ़ NAVI ने क्वार्टरफ़ाइनल में FUT Esports और सेमीफ़ाइनल में G2 Esports को 2-0 से हराकर फ़ाइनल में जगह बनाई थी।",
        "तीसरे स्थान के मुक़ाबले में G2 Esports ने The One को 2-1 से हराया।",
        "24 नवंबर से 13 दिसंबर तक चले इस मेजर में 32 टीमें थीं। तीन स्विस स्टेज के बाद टॉप 8 टीमें प्लेऑफ़ में पहुँचीं। आयोजक PGL के मुताबिक़ यह साल का दूसरा CS2 मेजर था।",
        "स्रोत: PGL Esports (pglesports.com)"
      ]
    },
    en: {
      title: "FURIA are CS2 Major champions, beat NAVI 3-1 in the Singapore final",
      summary: "FURIA beat Natus Vincere 3-1 in the best-of-five grand final of PGL CS2 Major Singapore 2026.",
      body: [
        "FURIA won PGL CS2 Major Singapore 2026, beating Natus Vincere (NAVI) 3-1 in the best-of-five grand final at the Singapore Indoor Stadium on December 13.",
        "FURIA's playoff run went through Team Spirit, beaten 2-1 in the quarterfinals, and The One, beaten 2-0 in the semifinals. NAVI reached the final with 2-0 wins over FUT Esports and G2 Esports.",
        "In the third-place decider, G2 Esports beat The One 2-1.",
        "The Major ran from November 24 to December 13 with 32 teams. Three Swiss stages cut the field to eight playoff teams. Organiser PGL calls it the second Counter-Strike 2 Major of the year.",
        "Source: PGL Esports (pglesports.com)"
      ]
    }
  },
  {
    id: "google-play-arena-490k-registrations", region: "india", game: "other", date: "2026-12-14", featured: true,
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "Google Play Arena में 4.9 लाख से ज़्यादा रजिस्ट्रेशन, MS धोनी की टीम में जगह का मौक़ा",
      summary: "NODWIN Gaming के इस टूर्नामेंट का दो दिन का LAN फ़िनाले 19-20 दिसंबर को मुंबई के मुकेश मिल्स में होगा।",
      body: [
        "Google Play Arena टूर्नामेंट में 4,90,000 से ज़्यादा खिलाड़ियों ने रजिस्ट्रेशन कराया है। आयोजक NODWIN Gaming ने बताया कि टूर्नामेंट के क्वालिफ़ायर के ज़रिए खिलाड़ियों को MS धोनी की ईस्पोर्ट्स टीम में जगह बनाने का रास्ता भी मिलेगा।",
        "NODWIN Gaming के को-फ़ाउंडर और मैनेजिंग डायरेक्टर अक्षत राठी ने कहा कि 4,90,000 रजिस्ट्रेशन दिखाते हैं कि भारत की गेमिंग कम्युनिटी ने इस टूर्नामेंट को कितने उत्साह से अपनाया है। उनके मुताबिक़ इसका मक़सद शौक़िया खिलाड़ियों को प्रोफ़ेशनल लेवल तक पहुँचने का मौक़ा देना है।",
        "टूर्नामेंट का दो दिन का LAN फ़िनाले 19 और 20 दिसंबर को मुंबई के मुकेश मिल्स में होगा।",
        "Google Play Arena में कई गेम शामिल हैं, जैसे BGMI, Free Fire MAX, MOBA Legends: 5v5!, Real Cricket, EA Sports FC Mobile और शतरंज।",
        "स्रोत: The Bridge (thebridge.in)"
      ]
    },
    en: {
      title: "Google Play Arena crosses 490,000 registrations, offers a path to MS Dhoni's team",
      summary: "The NODWIN Gaming event's two-day LAN finale is at Mukesh Mills, Mumbai, on December 19-20.",
      body: [
        "Google Play Arena has passed 490,000 registrations, organiser NODWIN Gaming said. The qualifiers also offer players a pathway to a place on MS Dhoni's esports team.",
        "\"Crossing 490,000 registrations is a fantastic response and speaks to the enthusiasm with which India's gaming community has embraced Google Play Arena,\" said Akshat Rathee, co-founder and managing director of NODWIN Gaming. He said the aim is to give amateur players opportunities that are usually difficult to access.",
        "The two-day LAN finale takes place at Mukesh Mills in Mumbai on December 19 and 20.",
        "The event spans several titles, including BGMI, Free Fire MAX, MOBA Legends: 5v5!, Real Cricket, EA Sports FC Mobile and chess.",
        "Source: The Bridge (thebridge.in)"
      ]
    }
  },
  {
    id: "arjun-erigaisi-joins-godlike", region: "india", game: "other", date: "2026-11-19",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "ग्रैंडमास्टर अर्जुन एरिगैसी GodLike Esports से जुड़े, Google Play Arena में खेलेंगे",
      summary: "भारतीय ईस्पोर्ट्स संगठनों में शतरंज खिलाड़ियों को साइन करने का चलन बढ़ रहा है।",
      body: [
        "भारत के शीर्ष शतरंज खिलाड़ियों में से एक, ग्रैंडमास्टर अर्जुन एरिगैसी GodLike Esports से जुड़ गए हैं। वे Google Play Arena 2026 में संगठन की ओर से शतरंज में उतरेंगे।",
        "GodLike ने इस साइनिंग का इशारा पहले एक टीज़र से दिया था, जिसमें भगवद गीता में कृष्ण के अर्जुन से कहे गए शब्दों का ज़िक्र था। स्वागत में संगठन ने लिखा: \"The legend of the battlefield, rewritten on 64 squares.\"",
        "GodLike अकेला संगठन नहीं है। Team Apex Gaming ने ग्रैंडमास्टर विदित गुजराती को साइन किया है, और Revenant XSpark ने वर्ल्ड जूनियर चैंपियन प्रणव वेंकटेश को Google Play Arena के लिए टीम में लिया है।",
        "स्रोत: The Bridge (thebridge.in)"
      ]
    },
    en: {
      title: "Grandmaster Arjun Erigaisi joins GodLike Esports for Google Play Arena",
      summary: "Indian esports organisations keep signing chess players.",
      body: [
        "Grandmaster Arjun Erigaisi, one of India's leading chess players, has joined GodLike Esports and will represent the organisation in chess at Google Play Arena 2026.",
        "GodLike teased the signing with a chess-themed video referencing the Bhagavad Gita, in which Krishna speaks to Arjuna. Welcoming him, the organisation wrote: \"The legend of the battlefield, rewritten on 64 squares.\"",
        "GodLike is not alone. Team Apex Gaming has signed grandmaster Vidit Gujrathi, and Revenant XSpark brought in world junior champion Pranav Venkatesh for Google Play Arena.",
        "Source: The Bridge (thebridge.in)"
      ]
    }
  },
  {
    id: "lets-game-now-30-crore-isgl", region: "india", game: "other", date: "2026-10-31",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "Let's Game Now ने जुटाए ₹30 करोड़, Indian Super Gaming League बनाने की तैयारी",
      summary: "निवेश का नेतृत्व आनंद महिंद्रा और Bestvantage Investments ने किया। लीग में आठ टीमें और पाँच गेम होंगे।",
      body: [
        "ईस्पोर्ट्स कंपनी Let's Game Now ने Indian Super Gaming League (ISGL) बनाने के लिए ₹30 करोड़ जुटाए हैं। निवेश का नेतृत्व उद्योगपति आनंद महिंद्रा और Bestvantage Investments ने किया, और UAE के एक फ़ैमिली ऑफ़िस ने भी इसमें हिस्सा लिया। कंपनी ने अपना वैल्यूएशन नहीं बताया है।",
        "ISGL को फ़्रैंचाइज़ी मॉडल पर बनाया जा रहा है। घोषणा आठ टीमों के साथ हुई, जो मौजूदा खेल फ़्रैंचाइज़ियों से जुड़ी हैं: मुंबई सिटी FC, FC गोवा, चेन्नइयिन FC, केरला ब्लास्टर्स FC, इंटर काशी, पुनेरी पल्टन, बैंगलोर भार्गवास और आंध्र अग्नेयास।",
        "लीग में पाँच गेम होंगे: शतरंज, EA Sports FC 26, Call of Duty: Mobile, FAU-G और Cricket 26। खिलाड़ी शहरों के क्वालिफ़ायर के ज़रिए लीग तक पहुँचेंगे। अगले चरण की टाइमलाइन अभी घोषित नहीं हुई है।",
        "स्रोत: The Bridge (thebridge.in)"
      ]
    },
    en: {
      title: "Let's Game Now raises ₹30 crore to build the Indian Super Gaming League",
      summary: "Anand Mahindra and Bestvantage Investments led the round. The league launches with eight teams across five games.",
      body: [
        "Esports company Let's Game Now has raised ₹30 crore to build the Indian Super Gaming League (ISGL). Industrialist Anand Mahindra and Bestvantage Investments led the round, with a UAE-based family office also taking part. The company has not disclosed its valuation.",
        "ISGL follows a franchise model. It was announced with eight teams tied to existing sports properties: Mumbai City FC, FC Goa, Chennaiyin FC, Kerala Blasters FC, Inter Kashi, Puneri Paltan, Bangalore Bhargavas and Andhra Agneyas.",
        "The league covers five games: chess, EA Sports FC 26, Call of Duty: Mobile, FAU-G and Cricket 26, with city-based qualifiers as the route in. No timeline for the next stage has been announced.",
        "Source: The Bridge (thebridge.in)"
      ]
    }
  },
  {
    id: "global-esports-exits", region: "india", game: "valorant", date: "2026-10-19",
    author: { hi: "इंडिया डेस्क", en: "India Desk" },
    hi: {
      title: "VCT Pacific चैंपियन बनने के बाद Global Esports ने ईस्पोर्ट्स छोड़ा",
      summary: "भारतीय संगठन ने अपने सबसे सफल सीज़न के बाद खिलाड़ियों को रिलीज़ किया। अब ध्यान GE Studios पर रहेगा।",
      body: [
        "भारतीय संगठन Global Esports ने कॉम्पिटिटिव ईस्पोर्ट्स से हटने का ऐलान किया है। यह फ़ैसला उसके सबसे सफल VALORANT सीज़न के बाद आया: सितंबर 2026 में टीम ने VCT Pacific Stage 2 का ख़िताब जीता और शंघाई में VALORANT Champions में खेली।",
        "सिन्हा ने सोशल मीडिया पोस्ट में बताया कि नवंबर 2025 में, जब VCT का पार्टनरशिप ढाँचा बदल रहा था, Riot Games ने उनसे भविष्य के बारे में पूछा था। तभी उन्होंने बता दिया था कि 2026 शायद ईस्पोर्ट्स में उनका आख़िरी साल होगा।",
        "2026 के रोस्टर में xavi8k, PatMen, UdoTan, Kr1stal और Autumn थे। पाँचों खिलाड़ी रिलीज़ कर दिए गए हैं और दूसरी टीमों से जुड़ने के लिए आज़ाद हैं। सिन्हा ने कहा, \"हमने इस रोस्टर को साथ रखने की हर कोशिश की।\"",
        "संगठन अब GE Studios पर ध्यान देगा, जिसे सिन्हा ने AI के ज़रिए पिछले दस साल के काम को आगे बढ़ाने वाला नया अध्याय बताया।",
        "स्रोत: The Bridge (thebridge.in)"
      ]
    },
    en: {
      title: "Global Esports exits esports after winning VCT Pacific",
      summary: "The Indian organisation released its players after its best season and is moving on to GE Studios.",
      body: [
        "Indian organisation Global Esports is leaving competitive esports. The decision follows its most successful VALORANT season: the team won VCT Pacific Stage 2 in September 2026 and played at VALORANT Champions in Shanghai.",
        "In a social media post, Sinha said that in November 2025, as the VCT partnership structure changed, Riot Games asked about its future. \"We told them that 2026 was more than likely going to be our last year in Esports,\" he said.",
        "The 2026 roster of xavi8k, PatMen, UdoTan, Kr1stal and Autumn has been released and is free to join other teams. \"We tried everything to keep this roster together; they deserved it more than anything or anyone else,\" Sinha said.",
        "The organisation's next phase will be GE Studios, which Sinha described as a new chapter using AI to build on its past decade of work.",
        "Source: The Bridge (thebridge.in)"
      ]
    }
  },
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
  { name: "Google Play Arena — LAN Finale (Mukesh Mills, Mumbai)", game: "other", region: "india", start: "2026-12-19", end: "2026-12-20", prize: "" },
];
