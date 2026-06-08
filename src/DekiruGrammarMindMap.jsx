import { useState, useMemo } from "react";

/* ============================================================
   できる日本語 — Grammar Mind Map (Lessons 1–12, patterns 1–107)
   Organized by FUNCTION, not by lesson order, so related rules
   reinforce each other. Click a cluster → see its patterns →
   click a pattern → full detail with cross-links.
   ============================================================ */

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap');
`;

// ---- Clusters (functional groups) -------------------------------------
const CLUSTERS = {
  copula:   { jp:"これは〜です",   en:"Identity / です",        c:"#e0563b" },
  demo:     { jp:"こそあど",        en:"Demonstratives",         c:"#5aa9e6" },
  particle: { jp:"助詞・接続",      en:"Particles & Linkers",    c:"#f4a259" },
  question: { jp:"疑問詞",          en:"Question Words",         c:"#8ac926" },
  tense:    { jp:"時制・否定",      en:"Tense & Polarity",       c:"#ff70a6" },
  action:   { jp:"動作の助詞",      en:"Action Particles",       c:"#4ecdc4" },
  exist:    { jp:"ある・いる",      en:"Existence",              c:"#c08497" },
  adj:      { jp:"形容詞",          en:"Adjectives",             c:"#ffd166" },
  desire:   { jp:"願望・好み",      en:"Desire & Preference",    c:"#ef476f" },
  teform:   { jp:"テ形の道具箱",    en:"Te-form Toolbox",        c:"#06d6a0" },
  invite:   { jp:"勧誘・許可",      en:"Invite / Permit / Advise",c:"#b388eb" },
  compare:  { jp:"比較・最上",      en:"Comparison",             c:"#f78c6b" },
  ability:  { jp:"可能・こと",      en:"Ability & こと",         c:"#7bdff2" },
  giving:   { jp:"やり・もらい",    en:"Giving & Receiving",     c:"#e9c46a" },
  freq:     { jp:"頻度・副詞",      en:"Frequency & Adverbs",    c:"#a0c4ff" },
  timecl:   { jp:"時の節",          en:"Time & Sequence",        c:"#d4a373" },
  register: { jp:"文末・話し方",    en:"Particles & Register",   c:"#adb5bd" },
  travel:   { jp:"距離・方角",      en:"Distance & Direction",   c:"#84a98c" },
};

// ---- The 107 patterns -------------------------------------------------
// jp uses 漢字{reading} notation for furigana.
const P = [
  // L1
  {id:1,l:1,k:"copula",f:"N1 は N2 です",jp:"パクさんは学生{がくせい}です。",r:"Paku-san wa gakusei desu.",e:"Paku is a student.",rel:[2,3,38],x:"The most basic sentence frame. は marks the topic and です is the polite copula linking two nouns: N1 is N2."},
  {id:2,l:1,k:"copula",f:"N1 は N2 ですか — はい/いいえ…じゃありません",jp:"ワンさんは学生{がくせい}ですか。— はい、学生{がくせい}です。",r:"…desu ka. Hai / Iie … ja arimasen.",e:"Is Wan a student? Yes / No, not a student.",rel:[1,16],x:"Add か to turn a statement into a yes/no question. Answer with はい + repeat, or いいえ + …じゃありません to negate the copula."},
  {id:3,l:1,k:"question",f:"N は どちら / いつ / 何 ですか",jp:"お国{くに}はどちらですか。",r:"Okuni wa dochira desu ka.",e:"Where are you from?",rel:[1,32,33],x:"Drop a question word (どちら=where/which, いつ=when, 何=what) into the N2 slot of an です sentence. どちら is the polite form of どこ."},
  {id:4,l:1,k:"particle",f:"N1 の N2  (possession / belonging)",jp:"私{わたし}はふじみ大学{だいがく}の学生{がくせい}です。",r:"…Fujimi daigaku no gakusei desu.",e:"I'm a student of Fujimi University.",rel:[12,13,14],x:"の links two nouns so the first describes or owns the second: N2 of / belonging to N1."},
  {id:5,l:1,k:"particle",f:"N1 と N2  (and — full list)",jp:"趣味{しゅみ}は旅行{りょこう}と映画{えいが}です。",r:"…ryokou to eiga desu.",e:"Hobbies are travel and movies.",rel:[22,6],x:"と joins nouns as an exhaustive 'and' — it presents a complete list. Use や (#22) when the list is just examples."},
  {id:6,l:1,k:"particle",f:"N も  (also / too)",jp:"ナタポンさんの趣味{しゅみ}も料理{りょうり}です。",r:"…mo ryouri desu.",e:"Natapon's hobby is also cooking.",rel:[5,100],x:"も replaces は (or を) to mean 'also / too' — the same thing applies to this noun as well."},
  // L2
  {id:7,l:2,k:"demo",f:"これ / それ / あれ  (pronoun)",jp:"これは10,000円{えん}です。",r:"Kore wa ichiman-en desu.",e:"This is 10,000 yen.",rel:[8,9,70],x:"Standalone pronouns for this / that / that-over-there, by distance from speaker and listener. They stand alone and cannot attach to a noun."},
  {id:8,l:2,k:"demo",f:"この / その / あの + N  (adjective)",jp:"あのTシャツは3,000円{えん}です。",r:"Ano T-shatsu wa sanzen-en desu.",e:"That T-shirt is 3,000 yen.",rel:[7,69],x:"The adjective form of これ/それ/あれ: they MUST be followed by a noun (this book, that shirt)."},
  {id:9,l:2,k:"demo",f:"ここ / そこ / あそこ / どこ (こちら…)",jp:"トイレはどこですか。— あそこです。",r:"Toire wa doko desu ka. — Asoko desu.",e:"Where's the toilet? — Over there.",rel:[7,61],x:"Place words — here / there / over there / where? — mirroring the これ-series distances. こちら-series is the politer version."},
  {id:10,l:2,k:"action",f:"N を (〜つ) ください",jp:"ハンバーグを2{ふた}つとカレーを1{ひと}つください。",r:"…o futatsu to … hitotsu kudasai.",e:"Two hamburgers and one curry, please.",rel:[18,63],x:"Politely request things: '(quantity) of N, please.' Uses the native counters 一つ, 二つ, 三つ…"},
  {id:11,l:2,k:"question",f:"いくら  (how much)",jp:"これはいくらですか。— 10,000円{えん}です。",r:"…ikura desu ka.",e:"How much is this?",rel:[7,30],x:"The dedicated question word for price: 'how much?'"},
  {id:12,l:2,k:"question",f:"何の N  (what kind of)",jp:"これは何{なん}のカレーですか。— 豚肉{ぶたにく}のカレーです。",r:"…nan no karee desu ka.",e:"What curry is this? — Pork curry.",rel:[4,32],x:"Asks what category or contents a noun is ('what kind of curry?'). Built on the N の N pattern; answer the same way."},
  {id:13,l:2,k:"question",f:"どこの N  (from where / which maker)",jp:"これはどこのビールですか。— ドイツのビールです。",r:"…doko no biiru desu ka.",e:"Where's this beer from? — Germany.",rel:[4,12],x:"Asks the origin or maker of a thing ('where's this from / which brand')."},
  {id:14,l:2,k:"question",f:"誰の N  (whose)",jp:"これは誰{だれ}の財布{さいふ}ですか。— 私{わたし}のです。",r:"…dare no saifu desu ka.",e:"Whose wallet is this? — Mine.",rel:[4,68],x:"Asks whose something is. Answer with 〜の, where 私の on its own means 'mine.'"},
  {id:15,l:2,k:"particle",f:"N (〜語) で  (in [a language])",jp:"「ぶたにく」は英語{えいご}で何{なん}ですか。",r:"…wa eigo de nan desu ka.",e:"What's 'butaniku' in English?",rel:[71,31],x:"Here で marks the language or means of expression: 'in English / in Japanese.'"},
  // L3
  {id:16,l:3,k:"tense",f:"V ます / ません  (non-past)",jp:"毎日{まいにち}、朝{あさ}ご飯{はん}を食{た}べますか。",r:"…tabemasu ka.",e:"Do you eat breakfast every day?",rel:[37,2],x:"The polite non-past verb form — covers habitual actions and the future ('do / will do'). ません is its negative."},
  {id:17,l:3,k:"action",f:"N (場所) へ V ます  (go to)",jp:"日曜日{にちようび}、図書館{としょかん}へ行{い}きます。",r:"…toshokan e ikimasu.",e:"I go to the library on Sundays.",rel:[42,96,19],x:"へ (pronounced 'e') marks the destination of movement, used with 行く / 来る / 帰る."},
  {id:18,l:3,k:"action",f:"N を V ます  (direct object)",jp:"毎朝{まいあさ}、コーヒーを飲{の}みます。",r:"…koohii o nomimasu.",e:"I drink coffee every morning.",rel:[10,20],x:"を marks the direct object — the thing the verb acts on."},
  {id:19,l:3,k:"action",f:"N (時間) に V ます  (at [time])",jp:"私{わたし}は8時{じ}に起{お}きます。",r:"…hachi-ji ni okimasu.",e:"I get up at 8.",rel:[17,84],x:"に pins an action to a specific clock time or calendar point (8時, Monday, the 3rd). Don't use it with relative words like 今日 / 毎日, which take no particle."},
  {id:20,l:3,k:"action",f:"N (場所) で V ます  (action at place)",jp:"北海道{ほっかいどう}でスキーをします。",r:"…Hokkaidou de sukii o shimasu.",e:"I ski in Hokkaido.",rel:[18,51,71],x:"で marks the location where an action takes place. Contrast with に (#28), which marks where something simply exists."},
  {id:21,l:3,k:"travel",f:"N から N まで  (from … to)",jp:"午前{ごぜん}9時{じ}から午後{ごご}5時{じ}までです。",r:"…kara … made desu.",e:"It's open 9am to 5pm.",rel:[30,107],x:"から = 'from (a start point),' まで = 'to (an end point).' Works for both time and space ranges."},
  {id:22,l:3,k:"particle",f:"N1 や N2 など  (e.g. … etc.)",jp:"朝{あさ}、パンやサラダなどを食{た}べます。",r:"…pan ya sarada nado…",e:"I eat bread, salad, and so on.",rel:[5,99],x:"や lists representative examples (not a complete list); など adds 'etc.' Softer and more open-ended than と (#5)."},
  {id:23,l:3,k:"tense",f:"何も / どこ(へ)も V ません",jp:"朝{あさ}、何{なに}も食{た}べません。",r:"…nani mo tabemasen.",e:"I don't eat anything in the morning.",rel:[43,91],x:"A question word + も with a NEGATIVE verb = '(not) anything / (not) anywhere.' The verb must stay negative."},
  // L4
  {id:24,l:4,k:"adj",f:"N は A です / くないです / じゃありません",jp:"この料理{りょうり}は辛{から}くないです。",r:"…karaku nai desu.",e:"This dish isn't spicy.",rel:[25,38,27],x:"Adjective as predicate. To negate: イ-adjectives drop い → くない; ナ-adjectives and nouns use じゃありません."},
  {id:25,l:4,k:"adj",f:"イA + N  /  ナA な + N",jp:"姫路城{ひめじじょう}は大{おお}きいお城{しろ}です。",r:"…ookii oshiro desu.",e:"Himeji is a big castle.",rel:[24,32],x:"Putting an adjective in front of a noun. イ-adjectives attach directly (大きいお城); ナ-adjectives need な (きれいな町)."},
  {id:26,l:4,k:"adj",f:"N(国) は [春・○月…]、A です",jp:"東京{とうきょう}は6月{がつ}、雨{あめ}が多{おお}いです。",r:"…roku-gatsu, ame ga ooi desu.",e:"In June, Tokyo has a lot of rain.",rel:[24,54],x:"Set a scene with a topic + a time (season/month), then state an adjective about it."},
  {id:27,l:4,k:"adj",f:"とても / 少し / あまり + A",jp:"冬{ふゆ}、とても寒{さむ}いです。あまり大{おお}きくないです。",r:"…totemo / amari …",e:"Very cold in winter. Not very big.",rel:[24,85],x:"Degree adverbs that sit before an adjective. Note: あまり and 全然 require a NEGATIVE adjective ('not very…')."},
  {id:28,l:4,k:"exist",f:"N1(場所) に N2 が あります",jp:"私{わたし}の町{まち}にきれいな川{かわ}があります。",r:"…ni … ga arimasu.",e:"There's a beautiful river in my town.",rel:[62,50,61],x:"States existence/location: 'in (place) there is (thing).' Use あります for inanimate things, います for living ones."},
  {id:29,l:4,k:"travel",f:"N(町) は N(国) の [東・西・南・北・真ん中]",jp:"沖縄{おきなわ}は日本{にほん}の南{みなみ}です。",r:"…no minami desu.",e:"Okinawa is in the south of Japan.",rel:[30,61],x:"Locate a place by compass direction within a larger area, using the N の N possessive."},
  {id:30,l:4,k:"travel",f:"N1 から N2 まで どのくらいですか",jp:"東京{とうきょう}から箱根{はこね}までどのくらいですか。",r:"…dono kurai desu ka.",e:"How far from Tokyo to Hakone?",rel:[21,31,11],x:"Ask the distance or duration between two points. どのくらい = 'how much / how far / how long.'"},
  {id:31,l:4,k:"travel",f:"N (乗り物) で  (by [vehicle])",jp:"大阪{おおさか}から京都{きょうと}まで電車{でんしゃ}で30分{ぷん}くらい。",r:"…densha de …",e:"~30 min by train, Osaka to Kyoto.",rel:[30,71,15],x:"で marks the means of transport ('by train / by car'). Same particle, 'by means of,' as the tool で in #71."},
  {id:32,l:4,k:"question",f:"どんな N  (what kind of)",jp:"アユタヤはどんなところですか。",r:"…donna tokoro desu ka.",e:"What kind of place is Ayutthaya?",rel:[33,25,12],x:"Asks for a description or qualities of a noun ('what kind of place?'). Answer with an adjective + noun."},
  {id:33,l:4,k:"adj",f:"N は どうですか  (how / what about)",jp:"ロシアはどうですか。— あまり暑{あつ}くないです。",r:"…dou desu ka.",e:"How about Russia? — Not very hot.",rel:[58,32],x:"Ask for an impression or how something is. Later reused (#58) to float a suggestion."},
  {id:34,l:4,k:"particle",f:"そして  (and / and then — sentences)",jp:"にぎやかです。そして、きれいです。",r:"…soshite, kirei desu.",e:"It's lively. And it's pretty.",rel:[45,75],x:"A sentence-starting connector that adds: 'And (also)…'. Joins two complete sentences."},
  {id:35,l:4,k:"particle",f:"___ が、 ___  (but — contrast)",jp:"大{おお}きくないですが、いいところです。",r:"…ga, ii tokoro desu.",e:"Not big, but a nice place.",rel:[87,100],x:"Mid-sentence が = 'but,' joining a contrasting clause within one sentence. (でも, #87, does the same at a sentence start.)"},
  {id:36,l:4,k:"register",f:"___ ね  (seeking agreement)",jp:"暑{あつ}いですね。— そうですね。",r:"…ne. — Sou desu ne.",e:"Hot, isn't it? — Yeah.",rel:[59,60],x:"Sentence-final ね seeks agreement or shares a feeling: '…, isn't it?' Invites the listener to agree."},
  // L5
  {id:37,l:5,k:"tense",f:"V ました / ませんでした  (past)",jp:"おととい、新宿{しんじゅく}へ行{い}きました。",r:"…ikimashita.",e:"I went to Shinjuku two days ago.",rel:[16,38,57],x:"Polite past tense. ました = did; ませんでした = didn't (past negative)."},
  {id:38,l:5,k:"adj",f:"イAかったです / ナA・N でした (past)",jp:"昨日{きのう}のパーティーは楽{たの}しかったです。",r:"…tanoshikatta desu.",e:"Yesterday's party was fun.",rel:[24,37],x:"Past tense of descriptions. イ-adjectives become かった; ナ-adjectives and nouns take でした."},
  {id:39,l:5,k:"desire",f:"N が 好きです / 嫌いです",jp:"日本{にほん}のアニメが好{す}きです。",r:"…anime ga suki desu.",e:"I like Japanese anime.",rel:[40,56,74],x:"The thing you like/dislike is marked with が, NOT を. 好き and 嫌い are ナ-adjectives, not verbs."},
  {id:40,l:5,k:"desire",f:"N が ほしいです  (want [a thing])",jp:"パソコンがほしいです。",r:"…pasokon ga hoshii desu.",e:"I want a computer.",rel:[41,39],x:"'Want (a thing).' ほしい is an イ-adjective and the wanted noun takes が. For 'want to DO,' use たい (#41)."},
  {id:41,l:5,k:"desire",f:"Vマス-ます + たいです  (want to do)",jp:"コーヒーを飲{の}みたいです。",r:"…nomitai desu.",e:"I want to drink coffee.",rel:[40,42],x:"'Want to (do).' Drop ます from the verb stem and add たい; the result conjugates like an イ-adjective (たくない…)."},
  {id:42,l:5,k:"desire",f:"N(場所) へ [Vマス / N] に 行きます",jp:"渋谷{しぶや}へお酒{さけ}を飲{の}みに行{い}きます。",r:"…nomi ni ikimasu.",e:"Go to Shibuya to drink.",rel:[17,41],x:"Go somewhere for a purpose. に marks the goal — a verb stem (飲みに) or an action-noun (買い物に)."},
  {id:43,l:5,k:"tense",f:"どこかへ 行きますか  (somewhere?)",jp:"昨日{きのう}、どこか(へ)行{い}きましたか。",r:"…dokoka e ikimashita ka.",e:"Did you go anywhere?",rel:[23,37],x:"どこか = 'somewhere.' Question word + か asks whether (anywhere/anything/anyone) at all, expecting yes or no."},
  {id:44,l:5,k:"question",f:"どうして  (why)",jp:"どうして何{なに}も食{た}べませんでしたか。",r:"Doushite …",e:"Why didn't you eat anything?",rel:[47,102],x:"'Why?' Usually answered with a 〜から reason clause (#47)."},
  {id:45,l:5,k:"timecl",f:"それから  (and then / after that)",jp:"映画{えいが}を見{み}ました。それから、食事{しょくじ}をしました。",r:"…sorekara…",e:"Watched a movie. Then ate.",rel:[34,83,107],x:"Sequences separate sentences/events in time: 'and then / after that.'"},
  {id:46,l:5,k:"action",f:"N(人) と V ます  (do with [person])",jp:"週末{しゅうまつ}、友達{ともだち}とサッカーをしました。",r:"…tomodachi to …",e:"Played soccer with friends.",rel:[80,5],x:"と marks the person you do an activity together with ('with my friend')."},
  {id:47,l:5,k:"particle",f:"___ から、 ___  (because / so)",jp:"雨{あめ}でしたから、どこへも行{い}きませんでした。",r:"…kara…",e:"Because it rained, I went nowhere.",rel:[44,104],x:"Clause-final から = 'because / so.' State the reason first, then the result. Answers どうして (#44)."},
  // L6
  {id:48,l:6,k:"invite",f:"V ませんか  (won't you…? — invite)",jp:"一緒{いっしょ}にご飯{はん}を食{た}べに行{い}きませんか。",r:"…ikimasen ka.",e:"Won't you come eat with me?",rel:[49,89],x:"A polite invitation phrased as a negative question: 'Won't you…?' Softer than a direct ましょう."},
  {id:49,l:6,k:"invite",f:"V ましょう  (let's)",jp:"いいですね。行{い}きましょう。",r:"…ikimashou.",e:"Sounds good. Let's go.",rel:[48,65],x:"'Let's (do).' Proposes doing something together, or agrees to an invitation."},
  {id:50,l:6,k:"exist",f:"N が あります  (have a plan / appointment)",jp:"明日{あした}、友達{ともだち}と約束{やくそく}があります。",r:"…yakusoku ga arimasu.",e:"I have plans with a friend tomorrow.",rel:[28,52],x:"あります isn't only for objects — it also means 'to have' a plan, appointment, or commitment."},
  {id:51,l:6,k:"exist",f:"N1(場所) で N2 が あります (event held)",jp:"横浜{よこはま}でサッカーの試合{しあい}があります。",r:"…de … ga arimasu.",e:"There's a soccer match in Yokohama.",rel:[20,50],x:"For events 'taking place,' use で + あります (an action happens there) — not に, which is for static existence."},
  {id:52,l:6,k:"exist",f:"N が (〜枚・〜つ) あります (counted)",jp:"映画{えいが}のチケットが2枚{まい}あります。",r:"…ni-mai arimasu.",e:"I have two movie tickets.",rel:[50,79],x:"Add a counter (〜枚 for flat things, 〜つ general) to あります to say how many you have."},
  {id:53,l:6,k:"compare",f:"N1 で N2 が いちばん A です (most)",jp:"スポーツで野球{やきゅう}がいちばんおもしろいです。",r:"…ichiban omoshiroi desu.",e:"Of sports, baseball is the most fun.",rel:[54,56],x:"Superlative within a group: 'of (category), N is the most A.' いちばん literally means 'number one / most.'"},
  {id:54,l:6,k:"compare",f:"N1 は N2 より A です  (more than)",jp:"7月{がつ}は8月{がつ}より雨{あめ}が多{おお}いです。",r:"…yori …",e:"July rains more than August.",rel:[53,55],x:"Comparative: 'N1 is more A than N2.' より marks the standard you're comparing against."},
  {id:55,l:6,k:"compare",f:"N1 と N2 と どちらが A ですか",jp:"夏{なつ}と冬{ふゆ}とどちらが好{す}きですか。",r:"…dochira ga …",e:"Which do you prefer, summer or winter?",rel:[56,54],x:"Ask which of two things is more A. どちら = 'which (of the two)?' Answer with のほうが (#56)."},
  {id:56,l:6,k:"compare",f:"N のほうが A です  (the … one is more)",jp:"夏{なつ}のほうが好{す}きです。",r:"…no hou ga …",e:"I prefer summer.",rel:[55,39],x:"'The N side is more A' — picks the greater/preferred of two options. The standard answer to a どちら question."},
  {id:57,l:6,k:"tense",f:"もう V ましたか — はい/いいえ、まだです",jp:"もう行{い}きましたか。— いいえ、まだです。",r:"Mou …mashita ka.",e:"Have you gone yet? — Not yet.",rel:[67,91,37],x:"もう + past = 'already / yet?'; the negative answer is まだです ('not yet'), not the past negative."},
  {id:58,l:6,k:"invite",f:"N は どうですか  (how about — suggest)",jp:"おすしはどうですか。— いいですね。",r:"…wa dou desu ka.",e:"How about sushi? — Good idea.",rel:[33,48],x:"Reuses どうですか (#33) to make a suggestion: 'How about (N)?'"},
  {id:59,l:6,k:"register",f:"___ ね  (confirm shared info)",jp:"5時{じ}に会{あ}いましょう。— 5時{じ}ですね。",r:"…ne.",e:"Let's meet at 5. — 5, right?",rel:[36,60],x:"ね also confirms information you both now share, reading it back: '…, right?'"},
  {id:60,l:6,k:"register",f:"___ よ  (informing / emphasis)",jp:"この映画{えいが}はとてもおもしろいですよ。",r:"…yo.",e:"This movie is really good (you know).",rel:[59,36],x:"よ asserts or informs — it tells the listener something they didn't already know. Opposite stance to ね."},
  // L7
  {id:61,l:7,k:"exist",f:"N1 は N2(場所) に います / あります",jp:"バス停{てい}はコンビニの前{まえ}にあります。",r:"…ni arimasu.",e:"The bus stop is in front of the conbini.",rel:[62,28,29],x:"Topic-first existence: take a known thing and say where it is ('the bus stop IS in front of…'). に marks the location."},
  {id:62,l:7,k:"exist",f:"N1(場所) に N2 が います / あります",jp:"あそこにパクさんがいます。",r:"…ni … ga imasu.",e:"Paku is over there.",rel:[61,28,90],x:"Place-first existence: name a location, then introduce what's there with が. います for people/animals, あります for things."},
  {id:63,l:7,k:"teform",f:"Vテ形 ください  (please do)",jp:"私{わたし}のかばんを取{と}ってください。",r:"…totte kudasai.",e:"Please get my bag.",rel:[10,88,89],x:"A polite request to DO an action: te-form + ください. This is the gateway use of the te-form — master te-conjugation here."},
  {id:64,l:7,k:"teform",f:"Vテ形 います  (action in progress)",jp:"パクさんはあそこで電話{でんわ}をかけています。",r:"…kakete imasu.",e:"Paku is making a call over there.",rel:[90,72,98],x:"te-form + いる = an action in progress, 'is …-ing,' right now. The core progressive."},
  {id:65,l:7,k:"invite",f:"V ましょうか  (shall I / shall we?)",jp:"手伝{てつだ}いましょうか。",r:"Tetsudaimashou ka.",e:"Shall I help?",rel:[49,48],x:"ましょう + か offers help ('Shall I…?') or proposes ('Shall we…?'). It checks the other person's wishes, unlike plain ましょう."},
  {id:66,l:7,k:"ability",f:"(N の) Vマス-ます + 方  (how to / way of)",jp:"料理{りょうり}の作{つく}り方{かた}を教{おし}えてください。",r:"…tsukurikata…",e:"Please teach me how to cook.",rel:[86,81],x:"Add 方 (かた) to a verb stem to make a noun meaning 'the way of / how to do it' (作り方 = how to make)."},
  {id:67,l:7,k:"tense",f:"まだ / もう  (still / already, no longer)",jp:"サラダはまだありますか。— いいえ、もうありません。",r:"…mada / mou…",e:"Is there still salad? — No, none left.",rel:[57,91],x:"まだ = 'still' (or '(not) yet' with a negative); もう = 'already,' or 'no longer / none left' with a negative."},
  {id:68,l:7,k:"question",f:"誰が  (who — as subject)",jp:"誰{だれ}がこのケーキを作{つく}りましたか。",r:"Dare ga …",e:"Who made this cake?",rel:[14,76],x:"To ask 'who' as the doer of an action, use 誰 + が (not は). The answer also takes が."},
  {id:69,l:7,k:"demo",f:"どの N  (which N)",jp:"どのお皿{さら}ですか。— そのお皿{さら}です。",r:"Dono osara …",e:"Which plate? — That one.",rel:[8,70],x:"'Which N?' out of a known set. Like この/その/あの, it must be followed by a noun."},
  {id:70,l:7,k:"demo",f:"どれ  (which one — pronoun)",jp:"塩{しお}はどれですか。— それです。",r:"…dore desu ka.",e:"Which is the salt? — That one.",rel:[7,69],x:"'Which one?' as a standalone pronoun (no following noun) — the question-word member of the これ/それ/あれ set."},
  {id:71,l:7,k:"action",f:"N (道具) で V ます  (using [a tool])",jp:"はしでご飯{はん}を食{た}べます。",r:"Hashi de …",e:"I eat with chopsticks.",rel:[20,31,15],x:"で marks the tool or instrument you use ('with chopsticks'). Same 'by means of' で as transport (#31) and language (#15)."},
  // L8
  {id:72,l:8,k:"teform",f:"Vテ形 います  (resulting state — live, etc.)",jp:"私{わたし}は横浜{よこはま}に住{す}んでいます。",r:"…sunde imasu.",e:"I live in Yokohama.",rel:[64,73,80],x:"With change-of-state verbs (住む, 結婚する, 持つ), te + いる shows a resulting ONGOING state, not an action in progress."},
  {id:73,l:8,k:"teform",f:"Vテ形 います  (occupation / regular)",jp:"友達{ともだち}は高校{こうこう}で英語{えいご}を教{おし}えています。",r:"…oshiete imasu.",e:"My friend teaches English at a high school.",rel:[72,98],x:"te + いる also expresses a job or standing role ('teaches / works as'), framed as an ongoing state."},
  {id:74,l:8,k:"adj",f:"N1 は N2 が A です  (topic–subject)",jp:"ダニエルさんは背{せ}が高{たか}いです。",r:"…se ga takai desu.",e:"Daniel is tall.",rel:[39,75],x:"Double-subject sentence: topic N1, then 'N2 が A' describes a part or aspect of it (Daniel — as for height — is tall)."},
  {id:75,l:8,k:"adj",f:"イA-くて / ナA・N で、  (linking traits)",jp:"目{め}が大{おお}きくて、髪{かみ}が長{なが}いです。",r:"…ookikute, … nagai desu.",e:"Big eyes and long hair.",rel:[74,83,34],x:"The te-form of adjectives links several descriptions in one sentence. イ-adj → くて; ナ-adj / noun → で."},
  {id:76,l:8,k:"giving",f:"N1(人) に N2 を あげます  (give)",jp:"カルロスさんはパクさんに花{はな}をあげました。",r:"…ni hana o agemashita.",e:"Carlos gave Paku flowers.",rel:[77,78],x:"'Give (away from me).' The giver is the subject, the receiver takes に. NOT used when the receiver is me — use くれる (#78) for that."},
  {id:77,l:8,k:"giving",f:"N1(人) に N2 を もらいます  (receive)",jp:"パクさんはカルロスさんに花{はな}をもらいました。",r:"…ni … moraimashita.",e:"Paku received flowers from Carlos.",rel:[76,78],x:"'Receive.' The receiver is the subject; the giver/source takes に (or から)."},
  {id:78,l:8,k:"giving",f:"N1(人) が 私に N2 を くれます  (give to me)",jp:"メアリーさんが私{わたし}にかばんをくれました。",r:"…ni … kuremashita.",e:"Mary gave me a bag.",rel:[76,77],x:"Use くれる — never あげる — when someone gives TO me or my in-group. The giver is the subject; 私に marks me."},
  {id:79,l:8,k:"exist",f:"N(人) が (〜人) います  (counting people)",jp:"私{わたし}は妹{いもうと}が二人{ふたり}います。",r:"…futari imasu.",e:"I have two younger sisters.",rel:[52,80,62],x:"Count people with います + the people-counter (一人 ひとり, 二人 ふたり, 三人 さんにん…)."},
  {id:80,l:8,k:"giving",f:"[〜人] で  (in a group of N people)",jp:"ルームメイトと3人{にん}で住{す}んでいます。",r:"…san-nin de …",e:"I live with roommates, three of us.",rel:[46,72,79],x:"A people-count + で = 'as a group of N (people)' doing something together (三人で = the three of us)."},
  // L9
  {id:81,l:9,k:"ability",f:"V辞書形 こと  (nominalize a verb)",jp:"趣味{しゅみ}は映画{えいが}を見{み}ることです。",r:"…miru koto desu.",e:"My hobby is watching movies.",rel:[82,66],x:"こと turns a dictionary-form verb into a noun ('watching movies') so it can act as a subject or object."},
  {id:82,l:9,k:"ability",f:"[N / V辞書形 こと] が できます  (can)",jp:"私{わたし}はスキーができます。料理{りょうり}を作{つく}ることができません。",r:"…ga dekimasu.",e:"I can ski. I can't cook.",rel:[81,93],x:"Express ability/possibility: 'can do.' A noun works directly; a verb must first be nominalized with こと (#81)."},
  {id:83,l:9,k:"timecl",f:"Vテ形、 ___  (then — sequence of actions)",jp:"友達{ともだち}とご飯{はん}を食{た}べて、映画{えいが}を見{み}ます。",r:"…tabete, … mimasu.",e:"Eat with friends, then watch a movie.",rel:[45,75,107],x:"The te-form chains actions in order: 'do A, (then) B.' Only the FINAL verb carries the overall tense."},
  {id:84,l:9,k:"freq",f:"[〜日・週間] に [〜回・本]  (frequency)",jp:"1週間{しゅうかん}に2回{かい}、家族{かぞく}に電話{でんわ}します。",r:"…ni ni-kai …",e:"I call family twice a week.",rel:[85,19],x:"Express frequency: '(per) time-span に (number)回.' に here means 'per' (1週間に2回 = twice per week)."},
  {id:85,l:9,k:"freq",f:"いつも / よく / ときどき / あまり / 全然",jp:"よくサッカーをしますか。— あまりしません。",r:"…yoku / amari …",e:"Do you play soccer often? — Not much.",rel:[84,27,87],x:"Frequency adverbs from always → often → sometimes → rarely → never. あまり and 全然 require a NEGATIVE verb."},
  {id:86,l:9,k:"question",f:"どうやって  (how / by what method)",jp:"どうやって美術館{びじゅつかん}へ行{い}きますか。",r:"Dou yatte …",e:"How do you get to the museum?",rel:[66,31],x:"Asks 'how / by what method' you do something (which route, which means)."},
  {id:87,l:9,k:"particle",f:"でも  (but — sentence start)",jp:"趣味{しゅみ}はスポーツです。でも、最近{さいきん}全然{ぜんぜん}しません。",r:"…demo…",e:"My hobby is sports. But lately, not at all.",rel:[35,85],x:"Sentence-initial 'but,' contrasting with the previous sentence. Mid-sentence, use が (#35) instead."},
  // L10
  {id:88,l:10,k:"invite",f:"Vナイ形 で ください  (please don't)",jp:"そこに入{はい}らないでください。",r:"…hairanaide kudasai.",e:"Please don't go in there.",rel:[63,89,105],x:"'Please don't (do).' The negative request: nai-form + で + ください. Mirror of てください (#63)."},
  {id:89,l:10,k:"invite",f:"Vテ形 も いいですか  (may I…?)",jp:"隣{となり}に座{すわ}ってもいいですか。— はい、どうぞ。",r:"…mo ii desu ka.",e:"May I sit next to you? — Sure.",rel:[97,88,48],x:"Ask permission: te-form + もいいですか ('may I…?'). Granted with はい、どうぞ; refused with だめです."},
  {id:90,l:10,k:"teform",f:"N が Vテ形 います  (observed action)",jp:"あっ、サルがバナナを食{た}べています。",r:"…tabete imasu.",e:"Oh, a monkey is eating a banana.",rel:[64,62],x:"Describe an action you're watching happen right now. The actor is newly introduced, so it takes が, not は."},
  {id:91,l:10,k:"teform",f:"まだ Vテ形 いません  (haven't … yet)",jp:"まだ昼{ひる}ご飯{はん}を食{た}べていません。",r:"Mada … tabete imasen.",e:"I haven't eaten lunch yet.",rel:[57,67,23],x:"'Haven't … yet.' Negate te + いる (→ ていません), NOT the plain past. まだ reinforces 'not yet.'"},
  {id:92,l:10,k:"teform",f:"Vテ形 きます  (go do sth & come back)",jp:"コンビニでジュースを買{か}ってきます。",r:"…katte kimasu.",e:"I'll go buy juice (and come back).",rel:[42,17],x:"te + くる adds a 'go do it and return' nuance — you'll be right back. Common with 買う, 行く."},
  {id:93,l:10,k:"ability",f:"[N / V辞書形 こと] が できます  (possible here)",jp:"ここで食事{しょくじ}ができます。",r:"…dekimasu.",e:"You can eat here.",rel:[82,81],x:"Same できます (#82), here meaning what is possible/allowed in a place ('you can … here')."},
  {id:94,l:10,k:"exist",f:"N が 見えます / 聞こえます (spontaneously)",jp:"ここから東京{とうきょう}タワーが見{み}えます。",r:"…ga miemasu.",e:"You can see Tokyo Tower from here.",rel:[82,61],x:"Spontaneous perception — something is naturally visible/audible without effort. Different from 見られる/聞ける (deliberate ability)."},
  {id:95,l:10,k:"adj",f:"イA-く / ナA・N に なります  (become)",jp:"寒{さむ}くなりました。もうすぐ12時{じ}になります。",r:"…ku narimashita / … ni narimasu.",e:"It got cold. Soon it'll be 12.",rel:[24,38],x:"なる = 'become / change into.' Before it, イ-adj → く (寒くなる), and ナ-adj / noun → に (静かになる, 12時になる)."},
  {id:96,l:10,k:"action",f:"N (場所) を V ます  (move through / along)",jp:"あの橋{はし}を渡{わた}って、交差点{こうさてん}を右{みぎ}に曲{ま}がってください。",r:"…o watatte, … o magatte…",e:"Cross that bridge, turn right at the crossing.",rel:[17,63],x:"With motion verbs (渡る, 曲がる, 散歩する), を marks the PATH moved through or along — not a direct object."},
  {id:97,l:10,k:"invite",f:"N は … (topic for permission/contrast)",jp:"荷物{にもつ}はあそこに置{お}いてください。",r:"Nimotsu wa asoko ni …",e:"Put the luggage over there.",rel:[89,100],x:"Fronting a noun with は sets it as the topic — often 'as for (this one)…' — to single it out or contrast it."},
  // L11
  {id:98,l:11,k:"teform",f:"Vテ形 います  (habit / routine)",jp:"毎朝{まいあさ}、牛乳{ぎゅうにゅう}を飲{の}んでいます。",r:"…nonde imasu.",e:"I drink milk every morning.",rel:[64,72,73],x:"te + いる also covers an ongoing habit over a stretch of time ('I (regularly) drink…'), often with 毎日 / 最近."},
  {id:99,l:11,k:"timecl",f:"Vタ形 り Vタ形 り します  (do things like)",jp:"家{いえ}で本{ほん}を読{よ}んだり音楽{おんがく}を聞{き}いたりしています。",r:"…yondari … kiitari …",e:"I read, listen to music, and so on.",rel:[22,83],x:"List a few representative activities (not exhaustive or in strict order): 'do things like A and B.' Built on the past (た) form + り; close with する."},
  {id:100,l:11,k:"particle",f:"N1 は ___ が、 N2 は ___  (contrast は…は)",jp:"犬{いぬ}は好{す}きですが、猫{ねこ}は好{す}きじゃありません。",r:"…wa … ga, …wa…",e:"I like dogs, but not cats.",rel:[35,6,97],x:"Paired は … は explicitly contrasts two topics ('dogs yes, cats no'). This contrastive job is a big part of why は is the topic marker, not a subject marker."},
  {id:101,l:11,k:"timecl",f:"[A / N の / V] とき、 ___  (when…)",jp:"寂{さび}しいとき、国{くに}の家族{かぞく}に電話{でんわ}します。",r:"…toki…",e:"When lonely, I call family back home.",rel:[106,107,102],x:"とき = 'when / at the time of.' Attach it to a plain-form clause to set a time or condition (a noun needs の: 子供のとき)."},
  {id:102,l:11,k:"question",f:"どうしますか  (what do you do?)",jp:"疲{つか}れたとき、どうしますか。— 甘{あま}いものを食{た}べます。",r:"Dou shimasu ka.",e:"What do you do when tired? — Eat something sweet.",rel:[44,101],x:"Asks 'what do you do?' — what action you take in a situation. (Careful: どうしましたか means 'what happened / what's wrong?')"},
  {id:103,l:11,k:"register",f:"友達言葉  (casual / plain-form speech)",jp:"海{うみ}(へ)行{い}く?— うん、行{い}く。/ ううん、行{い}かない。",r:"…iku? — Un, iku / Uun, ikanai.",e:"Going to the beach? — Yeah / Nope.",rel:[104,60],x:"Casual plain-form speech among friends: drop です/ます and use dictionary/plain forms; うん = yes, ううん = no."},
  // L12
  {id:104,l:12,k:"register",f:"普通形 んです  (explanation / reason)",jp:"どうしたんですか。— 熱{ねつ}があるんです。",r:"…n desu.",e:"What's wrong? — I have a fever.",rel:[47,103],x:"Plain form + んです adds explanation, reason, or background — 'the situation is that…'. Used to explain, or to ask for an explanation."},
  {id:105,l:12,k:"invite",f:"Vタ形 / Vナイ形 ほうがいいです  (advice)",jp:"野菜{やさい}をたくさん食{た}べたほうがいいです。",r:"…hou ga ii desu.",e:"You'd better eat lots of vegetables.",rel:[88,89],x:"Give advice. Use the PAST (た) form for 'you'd better DO,' and the nai-form for 'you'd better NOT' (食べないほうがいい)."},
  {id:106,l:12,k:"timecl",f:"[V辞書形 / N の / 〜時間] 前に、 ___  (before)",jp:"ご飯{はん}を食{た}べる前{まえ}に、薬{くすり}を飲{の}みます。",r:"…mae ni…",e:"Before eating, I take medicine.",rel:[107,101],x:"'Before…'. 前に follows a DICTIONARY-form verb (食べる前に), a noun + の (食事の前に), or a duration (3時間前に)."},
  {id:107,l:12,k:"timecl",f:"Vテ形 から、 ___  (after doing)",jp:"歯{は}を磨{みが}いてから、寝{ね}ます。",r:"…te kara…",e:"After brushing my teeth, I sleep.",rel:[106,83,45],x:"'After doing…'. てから marks the first action that must finish before the next one starts — a stronger 'and then' than a plain te-form (#83)."},
  // L13
  {id:108,l:13,k:"ability",f:"Vタ形 こと が あります  (have done before — experience)",jp:"富士山{ふじさん}に登{のぼ}ったことがあります。1回{かい}も北海道{ほっかいどう}へ行{い}ったことがありません。",r:"…ta koto ga arimasu / arimasen.",e:"I've climbed Mt. Fuji. I've never been to Hokkaido.",rel:[82,81,37],x:"Talk about life experience: PAST form + ことがあります = 'have done (before)'; negative ことがありません = 'have never.' Note it uses た — different from the dictionary-form できる pattern (#82)."},
  {id:109,l:13,k:"adj",f:"普通形 + N  (plain-form clause modifies a noun)",jp:"これは私{わたし}がよく読{よ}む雑誌{ざっし}です。よく行{い}くレストランは渋谷{しぶや}にあります。",r:"…ga yoku yomu zasshi desu.",e:"This is a magazine I often read. The restaurant I often go to is in Shibuya.",rel:[25,104,112],x:"A whole plain-form clause can sit in front of a noun to modify it — a relative clause ('the magazine [I often read]'). The subject inside the clause takes が, not は."},
  {id:110,l:13,k:"teform",f:"Vテ形 います  (wearing / state of clothing)",jp:"西川{にしかわ}さんは今日{きょう}、黄色{きいろ}いシャツを着{き}ています。",r:"…kite imasu.",e:"Nishikawa is wearing a yellow shirt today.",rel:[64,72,98],x:"With clothing verbs (着る, はく, かぶる), te + いる = the STATE of currently wearing something, not the act of putting it on."},
  {id:111,l:13,k:"teform",f:"知っています / 知りません  (know / don't know — irregular pair)",jp:"おいしいパン屋{や}を知{し}っていますか。— はい、知{し}っています。/ いいえ、知{し}りません。",r:"…shitte imasu ka. — Hai, shitte imasu. / Iie, shirimasen.",e:"Do you know a good bakery? — Yes, I do. / No, I don't.",rel:[98,64],x:"An irregular pair: 'I know' is the te + いる state 知っています, but 'I don't know' is the plain negative 知りません — NOT 知っていません."},
  {id:112,l:13,k:"particle",f:"N1 という N2  (a N2 called/named N1)",jp:"これは「さくら」という歌{うた}です。",r:"…to iu uta desu.",e:"This is a song called \u201cSakura.\u201d",rel:[4,109,12],x:"という introduces a name or label: 'a N2 called/named N1.' Use it to present something the listener may not recognize yet."},
];

// furigana parser: 漢字{かな} -> <ruby>
function Ruby({ text }) {
  const parts = [];
  const re = /([\u4e00-\u9faf\u3005々]+)\{([^}]+)\}/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(<span key={i++}>{text.slice(last, m.index)}</span>);
    parts.push(
      <ruby key={i++}>{m[1]}<rt style={{ fontSize: "0.5em", color: "#a9b4c2", fontWeight: 400 }}>{m[2]}</rt></ruby>
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(<span key={i++}>{text.slice(last)}</span>);
  return <>{parts}</>;
}

export default function App() {
  const [cluster, setCluster] = useState(null);
  const [pid, setPid] = useState(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState([]); // empty = all lessons

  const lessons = [0,1,2,3,4,5,6,7,8,9,10,11,12,13];

  const counts = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const inScope = P.filter(p => {
      if (sel.length && !sel.includes(p.l)) return false;
      if (ql && !(p.f + p.jp + p.r + p.e + ("#" + p.id)).toLowerCase().includes(ql)) return false;
      return true;
    });
    const c = {};
    Object.keys(CLUSTERS).forEach(k => c[k] = inScope.filter(p => p.k === k).length);
    return c;
  }, [sel, q]);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return P.filter(p => {
      if (cluster && p.k !== cluster) return false;
      if (sel.length && !sel.includes(p.l)) return false;
      if (!ql) return true;
      return (p.f + p.jp + p.r + p.e + ("#" + p.id)).toLowerCase().includes(ql);
    }).sort((a,b)=>a.id-b.id);
  }, [cluster, sel, q]);

  const selected = pid ? P.find(p => p.id === pid) : null;
  const keys = Object.keys(CLUSTERS);

  // radial layout for hub nodes
  const cx = 500, cy = 380, rx = 410, ry = 300;
  const nodes = keys.map((k, i) => {
    const a = (-Math.PI / 2) + (i / keys.length) * Math.PI * 2;
    return { k, x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
  });

  const S = {
    wrap: { fontFamily: "'Zen Kaku Gothic New', sans-serif", background:
      "radial-gradient(1200px 800px at 70% -10%, #20202e 0%, #14141c 55%, #0e0e15 100%)",
      color: "#e7e9ee", minHeight: "100vh", padding: "0 0 60px" },
  };

  return (
    <div style={S.wrap}>
      <style>{FONTS}{`
        * { box-sizing: border-box; }
        .pill { transition: all .15s ease; cursor: pointer; }
        .pill:hover { transform: translateY(-1px); filter: brightness(1.15); }
        .node g, .node { cursor: pointer; }
        .pat:hover { background: #232333 !important; border-color: #3a3a4d !important; }
        ::-webkit-scrollbar { width: 9px; height: 9px; }
        ::-webkit-scrollbar-thumb { background: #2c2c3c; border-radius: 8px; }
        ruby rt { user-select: none; }
        @keyframes fade { from { opacity: 0; transform: translateY(6px);} to {opacity:1; transform:none;} }
        .fade { animation: fade .25s ease both; }
      `}</style>

      {/* Header */}
      <div style={{ padding: "30px 32px 18px", borderBottom: "1px solid #23232f",
        display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 18, justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "'Shippori Mincho', serif", fontSize: 30, fontWeight: 700,
            letterSpacing: ".5px", lineHeight: 1 }}>
            できる<span style={{ color: "#e0563b" }}>日本語</span> 文法マップ
          </div>
          <div style={{ color: "#8b93a3", marginTop: 8, fontSize: 13.5, maxWidth: 620 }}>
            <b style={{color:"#c9ced8"}}>112 patterns</b> · Lessons 1–13 · grouped by <b style={{color:"#c9ced8"}}>function</b>, not book order.
            Tap a cluster → a pattern → follow the linked rules.
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="search 探す… (kanji, romaji, #id)"
            style={{ background: "#1b1b26", border: "1px solid #2c2c3c", color: "#e7e9ee",
              padding: "9px 14px", borderRadius: 10, fontSize: 13.5, width: 240, outline: "none",
              fontFamily: "inherit" }} />
        </div>
      </div>

      {/* Lesson filter */}
      <div style={{ padding: "14px 32px 4px", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ color: "#6f7686", fontSize: 12.5, marginRight: 4 }}>第</span>
        {lessons.map(L => {
          const on = L === 0 ? sel.length === 0 : sel.includes(L);
          return (
            <span key={L} className="pill"
              onClick={() => {
                if (L === 0) setSel([]);
                else setSel(s => s.includes(L) ? s.filter(x => x !== L) : [...s, L]);
              }}
              style={{ padding: "5px 11px", borderRadius: 8, fontSize: 12.5,
                background: on ? "#e0563b" : "#1b1b26",
                color: on ? "#fff" : "#9aa1b1",
                border: "1px solid " + (on ? "#e0563b" : "#2a2a38"), fontWeight: 600 }}>
              {L === 0 ? "All" : L + "課"}
            </span>
          );
        })}
        {sel.length > 1 && <span style={{ color:"#6f7686", fontSize:11.5, marginLeft:2 }}>· {sel.length} lessons selected</span>}
      </div>

      <div style={{ display: "flex", gap: 22, padding: "18px 32px", alignItems: "flex-start",
        flexWrap: "wrap" }}>

        {/* LEFT: the map */}
        <div style={{ flex: "1 1 520px", minWidth: 320 }}>
          <svg viewBox="0 0 1000 760" style={{ width: "100%", height: "auto",
            background: "radial-gradient(700px 520px at 50% 45%, #1a1a26 0%, transparent 70%)",
            borderRadius: 20, border: "1px solid #20202c" }}>
            {/* links from hub */}
            {nodes.map(n => (
              <line key={"l"+n.k} x1={cx} y1={cy} x2={n.x} y2={n.y}
                stroke={cluster === n.k ? CLUSTERS[n.k].c : "#2a2a3a"}
                strokeWidth={cluster === n.k ? 2.4 : 1} opacity={cluster && cluster !== n.k ? .25 : .8} />
            ))}
            {/* hub */}
            <g>
              <circle cx={cx} cy={cy} r={62} fill="#1c1c28" stroke="#e0563b" strokeWidth="2.5" />
              <text x={cx} y={cy-6} textAnchor="middle" fill="#fff"
                style={{ fontFamily: "'Shippori Mincho', serif", fontSize: 26, fontWeight: 700 }}>文法</text>
              <text x={cx} y={cy+18} textAnchor="middle" fill="#9aa1b1" style={{ fontSize: 12 }}>112 rules</text>
            </g>
            {/* cluster nodes */}
            {nodes.map(n => {
              const cl = CLUSTERS[n.k]; const on = cluster === n.k;
              const empty = counts[n.k] === 0;
              const dim = (cluster && !on) || empty;
              return (
                <g key={n.k} className="node" onClick={() => { if (empty) return; setCluster(on ? null : n.k); setPid(null); }}
                   opacity={dim ? (empty ? .28 : .35) : 1}>
                  <circle cx={n.x} cy={n.y} r={on ? 34 : 28} fill={on ? cl.c : "#1b1b27"}
                    stroke={cl.c} strokeWidth={on ? 3 : 2} />
                  <text x={n.x} y={n.y+5} textAnchor="middle"
                    fill={on ? "#14141c" : cl.c}
                    style={{ fontFamily:"'Shippori Mincho',serif", fontSize: 13, fontWeight: 700 }}>
                    {counts[n.k]}
                  </text>
                  <text x={n.x} y={n.y + (n.y > cy ? 50 : -40)} textAnchor="middle" fill="#cfd4de"
                    style={{ fontFamily:"'Shippori Mincho',serif", fontSize: 14.5, fontWeight: 700 }}>{cl.jp}</text>
                  <text x={n.x} y={n.y + (n.y > cy ? 66 : -25)} textAnchor="middle" fill="#7d8494"
                    style={{ fontSize: 10.5 }}>{cl.en}</text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* RIGHT: list + detail */}
        <div style={{ flex: "1 1 380px", minWidth: 300 }}>
          {/* current cluster header */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            {cluster && <span style={{ width: 12, height: 12, borderRadius: 4, background: CLUSTERS[cluster].c }} />}
            <div style={{ fontFamily:"'Shippori Mincho',serif", fontSize: 19, fontWeight: 700 }}>
              {cluster ? `${CLUSTERS[cluster].jp} — ${CLUSTERS[cluster].en}` : "All patterns"}
            </div>
            <span style={{ color:"#6f7686", fontSize:12.5 }}>({filtered.length})</span>
            {(cluster || sel.length || q) &&
              <span className="pill" onClick={()=>{setCluster(null);setSel([]);setQ("");setPid(null);}}
                style={{ marginLeft:"auto", fontSize:12, color:"#9aa1b1", border:"1px solid #2a2a38",
                  padding:"4px 10px", borderRadius:8 }}>reset</span>}
          </div>

          {/* detail card */}
          {selected && (
            <div className="fade" style={{ background:"#181821", border:"1px solid "+CLUSTERS[selected.k].c,
              borderRadius:14, padding:"16px 18px", marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:12, color: CLUSTERS[selected.k].c, fontWeight:700 }}>
                  #{selected.id} · 第{selected.l}課 · {CLUSTERS[selected.k].en}
                </span>
                <span className="pill" onClick={()=>setPid(null)} style={{ color:"#6f7686", fontSize:16 }}>✕</span>
              </div>
              <div style={{ fontFamily:"'Shippori Mincho',serif", fontSize:20, fontWeight:700,
                margin:"8px 0 12px", color:"#fff", lineHeight:1.35 }}>{selected.f}</div>
              <div style={{ fontFamily:"'Shippori Mincho',serif", fontSize:21, lineHeight:1.9, color:"#f3ede0" }}>
                <Ruby text={selected.jp} />
              </div>
              <div style={{ color:"#8b93a3", fontStyle:"italic", fontSize:13.5, marginTop:6 }}>{selected.r}</div>
              <div style={{ color:"#c9ced8", fontSize:14.5, marginTop:6 }}>{selected.e}</div>
              {selected.x && (
                <div style={{ marginTop:12, padding:"11px 13px", background:"#13131b",
                  border:"1px solid #26263a", borderRadius:10, lineHeight:1.6 }}>
                  <span style={{ fontSize:10.5, letterSpacing:".7px", fontWeight:700,
                    color: CLUSTERS[selected.k].c }}>USAGE</span>
                  <div style={{ color:"#bcc3d0", fontSize:13.5, marginTop:4 }}>{selected.x}</div>
                </div>
              )}
              {selected.rel?.length>0 && (
                <div style={{ marginTop:14, paddingTop:12, borderTop:"1px solid #26263300" }}>
                  <div style={{ fontSize:11.5, color:"#6f7686", marginBottom:7, letterSpacing:".4px" }}>RELATED RULES →</div>
                  <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                    {selected.rel.map(rid => {
                      const rp = P.find(x=>x.id===rid); if(!rp) return null;
                      return (
                        <span key={rid} className="pill"
                          onClick={()=>{ setPid(rid); setCluster(rp.k); }}
                          style={{ background:"#1f1f2b", border:"1px solid "+CLUSTERS[rp.k].c+"66",
                            color:"#d6dae3", fontSize:12, padding:"5px 9px", borderRadius:8 }}>
                          <b style={{color:CLUSTERS[rp.k].c}}>#{rp.id}</b> {rp.f.split(/[ —(]/)[0]} {rp.f.match(/^[^—(]+/)?.[0].trim().slice(0,16)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* pattern list */}
          <div style={{ display:"flex", flexDirection:"column", gap:7, maxHeight: 560, overflowY:"auto", paddingRight:4 }}>
            {filtered.map(p => (
              <div key={p.id} className="pat" onClick={()=>setPid(p.id)}
                style={{ background: pid===p.id ? "#23233a" : "#16161f",
                  border:"1px solid "+(pid===p.id ? CLUSTERS[p.k].c : "#22222e"),
                  borderLeft:"3px solid "+CLUSTERS[p.k].c,
                  borderRadius:10, padding:"9px 12px", cursor:"pointer" }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:11, color:"#6f7686", fontWeight:700, minWidth:30 }}>#{p.id}</span>
                  <span style={{ fontFamily:"'Shippori Mincho',serif", fontSize:14.5, color:"#eef0f4",
                    fontWeight:600, flex:1 }}>{p.f}</span>
                  <span style={{ fontSize:10.5, color:"#5b6273" }}>{p.l}課</span>
                </div>
                <div style={{ fontSize:13, color:"#9aa1b1", marginTop:3, marginLeft:38 }}>{p.e}</div>
              </div>
            ))}
            {filtered.length===0 && <div style={{ color:"#6f7686", padding:20, textAlign:"center" }}>No matches.</div>}
          </div>
        </div>
      </div>

      {/* memory footer */}
      <div style={{ margin:"10px 32px 0", padding:"16px 20px", background:"#15151e",
        border:"1px dashed #2a2a38", borderRadius:14, color:"#9aa1b1", fontSize:13, lineHeight:1.7 }}>
        <b style={{ color:"#e0563b", fontFamily:"'Shippori Mincho',serif" }}>記憶のコツ — how to actually memorize this:</b>{" "}
        Pick <b style={{color:"#c9ced8"}}>one cluster a day</b> (they're small chunks of 3–8 related rules).
        Read a pattern, then immediately jump to its <b style={{color:"#c9ced8"}}>linked rules</b> — your brain stores
        grammar as a web, not a list, so seeing あげる→もらう→くれる together locks them in.
        After a cluster, close this and try to <b style={{color:"#c9ced8"}}>say one fresh example</b> for each pattern out loud
        (active recall beats re-reading). Revisit clusters you got wrong the next day.
      </div>
    </div>
  );
}
