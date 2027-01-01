"""Writes docs/play-store-listing.csv. Run from anywhere: python scripts/store-listing/generate.py"""
import csv, io, pathlib

# Each language: title, short, intro, features heading, 6 features, closing line.
L = {}
def add(code, title, short, intro, head, feats, end):
    L[code] = (title, short, f"{intro}\n\n{head}\n" + "\n".join("• " + f for f in feats) + f"\n\n{end}")

add("en-US", "Bird Escape: Brain Puzzle", "Tap the birds, clear the sky! A relaxing 3D logic puzzle and brain teaser.",
 "Every bird faces one way. Tap a bird with a clear path ahead and watch it fly away. Tap in the wrong order and you lose a heart, so look twice and plan your moves.",
 "FEATURES",
 ["120 levels across 10 river stops", "New birds with their own rules: egrets, mynas, crows, owls, kingfishers, parrots, koels and bulbuls",
  "A new daily puzzle, daily rewards and daily quests", "Endless Sky mode for relaxed play", "A Bird Album with facts and bird calls",
  "Play offline, in 19 languages, with accessibility options"],
 "Free to play, with ads. Tap the birds and clear the sky!")
add("tr-TR", "Kuş Kaçışı: Zeka Bulmaca Oyunu", "Doğru kuşlara dokun, gökyüzünü temizle! Rahatlatıcı 3D mantık bulmacası.",
 "Her kuş bir yöne bakar. Önü açık olan kuşa dokun ve uçup gitmesini izle. Yanlış sırayla dokunursan can kaybedersin; iki kez bak ve hamleni planla.",
 "ÖZELLİKLER",
 ["10 nehir durağında 120 bölüm", "Kendi kuralları olan kuşlar: balıkçıl, sığırcık, karga, baykuş, yalıçapkını, papağan, kuku ve bülbül",
  "Her gün yeni bulmaca, günlük ödüller ve görevler", "Rahatça oynamak için sonsuz Gökyüzü modu", "Bilgiler ve kuş sesleriyle Kuş Albümü",
  "İnternetsiz oynanır; 19 dil ve erişilebilirlik seçenekleri"],
 "Ücretsizdir, reklam içerir. Kuşlara dokun, gökyüzünü temizle!")
add("es-ES", "Bird Escape: Juego de Puzle", "¡Toca los pájaros y despeja el cielo! Relajante puzle de lógica en 3D.",
 "Cada pájaro mira en una dirección. Toca uno que tenga el camino libre y míralo volar. Si tocas en el orden equivocado pierdes un corazón, así que piensa antes de mover.",
 "CARACTERÍSTICAS",
 ["120 niveles en 10 paradas del río", "Aves con reglas propias: garzas, minás, cuervos, búhos, martines pescadores, loros, cucos y bulbules",
  "Puzle diario, recompensas y misiones diarias", "Modo Cielo sin fin para jugar con calma", "Álbum de aves con datos y cantos",
  "Juega sin conexión, en 19 idiomas y con opciones de accesibilidad"],
 "Gratis, con anuncios. ¡Toca los pájaros y despeja el cielo!")
add("pt-BR", "Bird Escape: Jogo de Puzzle", "Toque nos pássaros e limpe o céu! Quebra-cabeça de lógica 3D relaxante.",
 "Cada pássaro olha para um lado. Toque em um que esteja com o caminho livre e veja-o voar. Tocar na ordem errada custa um coração, então pense antes de jogar.",
 "RECURSOS",
 ["120 níveis em 10 paradas do rio", "Aves com regras próprias: garças, mainás, corvos, corujas, martins-pescadores, papagaios, cucos e bulbuls",
  "Desafio diário, recompensas e missões diárias", "Modo Céu infinito para jogar com calma", "Álbum de aves com curiosidades e cantos",
  "Jogue offline, em 19 idiomas e com opções de acessibilidade"],
 "Grátis, com anúncios. Toque nos pássaros e limpe o céu!")
add("de-DE", "Bird Escape: Gehirn-Puzzle", "Tippe die Vögel an, mach den Himmel frei! Entspannendes 3D-Logikrätsel.",
 "Jeder Vogel schaut in eine Richtung. Tippe einen an, dessen Weg frei ist, und sieh ihm beim Wegfliegen zu. Die falsche Reihenfolge kostet ein Herz, also plane deine Züge.",
 "FUNKTIONEN",
 ["120 Level an 10 Stationen entlang des Flusses", "Vögel mit eigenen Regeln: Reiher, Mainas, Krähen, Eulen, Eisvögel, Papageien, Koels und Bülbüls",
  "Tägliches Rätsel, Tagesbelohnungen und Tagesaufgaben", "Endloser Himmel-Modus zum Entspannen", "Vogelalbum mit Wissen und Vogelrufen",
  "Offline spielbar, in 19 Sprachen und mit Bedienungshilfen"],
 "Kostenlos, mit Werbung. Tippe die Vögel an und mach den Himmel frei!")
add("fr-FR", "Bird Escape : Jeu de Puzzle", "Touchez les oiseaux et libérez le ciel ! Puzzle de logique 3D relaxant.",
 "Chaque oiseau regarde dans une direction. Touchez celui dont la voie est libre et regardez-le s'envoler. Un mauvais ordre coûte un cœur : réfléchissez avant d'agir.",
 "CARACTÉRISTIQUES",
 ["120 niveaux répartis sur 10 étapes au fil de la rivière", "Des oiseaux aux règles propres : aigrettes, mainates, corneilles, hiboux, martins-pêcheurs, perroquets, koels et bulbuls",
  "Puzzle du jour, récompenses et quêtes quotidiennes", "Mode Ciel sans fin pour jouer tranquillement", "Album d'oiseaux avec anecdotes et chants",
  "Jouable hors ligne, en 19 langues, avec des options d'accessibilité"],
 "Gratuit, avec publicités. Touchez les oiseaux et libérez le ciel !")
add("it-IT", "Bird Escape: Gioco di Puzzle", "Tocca gli uccelli e libera il cielo! Rilassante puzzle di logica in 3D.",
 "Ogni uccello guarda in una direzione. Tocca quello con la via libera e guardalo volare via. L'ordine sbagliato costa un cuore, quindi pensa prima di muovere.",
 "CARATTERISTICHE",
 ["120 livelli in 10 tappe lungo il fiume", "Uccelli con regole proprie: garzette, maine, corvi, gufi, martin pescatori, pappagalli, koel e bulbul",
  "Puzzle giornaliero, premi e missioni ogni giorno", "Modalità Cielo infinito per giocare con calma", "Album degli uccelli con curiosità e versi",
  "Gioca offline, in 19 lingue, con opzioni di accessibilità"],
 "Gratis, con pubblicità. Tocca gli uccelli e libera il cielo!")
add("ru-RU", "Bird Escape: Головоломка", "Нажимай на птиц и очисти небо! Расслабляющая 3D-головоломка на логику.",
 "Каждая птица смотрит в свою сторону. Нажми на ту, у которой свободен путь, и она улетит. Неверный порядок стоит сердца, так что думай наперёд.",
 "ОСОБЕННОСТИ",
 ["120 уровней на 10 речных остановках", "Птицы со своими правилами: цапли, майны, вороны, совы, зимородки, попугаи, коэли и бюльбюли",
  "Ежедневная головоломка, награды и задания", "Бесконечный режим «Небо» для спокойной игры", "Птичий альбом с фактами и голосами птиц",
  "Игра без интернета, 19 языков и специальные возможности"],
 "Бесплатно, с рекламой. Нажимай на птиц и очисти небо!")
add("ja-JP", "Bird Escape: 脳トレパズル", "鳥をタップして空を晴らそう！癒やしの3Dロジックパズル。",
 "鳥はそれぞれ一つの方向を向いています。前が空いている鳥をタップすると飛び立ちます。順番を間違えるとハートが減るので、よく見て考えましょう。",
 "特徴",
 ["川沿いの10エリア、全120ステージ", "独自のルールを持つ鳥たち：サギ、ハッカチョウ、カラス、フクロウ、カワセミ、オウム、オニカッコウ、ヒヨドリの仲間",
  "毎日の新しいパズル、ログイン報酬、デイリークエスト", "のんびり遊べるエンドレスの空モード", "豆知識と鳴き声が楽しめる鳥図鑑",
  "オフライン対応、19言語、アクセシビリティ設定"],
 "基本プレイ無料（広告あり）。鳥をタップして空を晴らそう！")
add("ko-KR", "Bird Escape: 두뇌 퍼즐 게임", "새를 탭해 하늘을 비우세요! 편안한 3D 논리 퍼즐 게임.",
 "새마다 바라보는 방향이 있습니다. 앞길이 트인 새를 탭하면 날아갑니다. 순서를 틀리면 하트를 잃으니 잘 보고 수를 계획하세요.",
 "특징",
 ["강을 따라 10개 지역, 120개 레벨", "저마다 규칙이 있는 새들: 백로, 구관조, 까마귀, 부엉이, 물총새, 앵무새, 뻐꾸기, 직박구리",
  "매일 새로운 퍼즐, 출석 보상, 일일 퀘스트", "느긋하게 즐기는 무한 하늘 모드", "상식과 새소리가 담긴 새 도감",
  "오프라인 플레이, 19개 언어, 접근성 옵션"],
 "광고가 포함된 무료 게임입니다. 새를 탭해 하늘을 비우세요!")
add("zh-CN", "Bird Escape: 脑力解谜游戏", "轻点小鸟，放飞蓝天！轻松治愈的3D逻辑解谜游戏。",
 "每只小鸟都朝着一个方向。点击前方没有阻挡的小鸟，看它飞走。顺序错了会失去一颗心，请看清楚再行动。",
 "游戏特色",
 ["沿河10个站点，共120关", "各有规则的鸟类：白鹭、八哥、乌鸦、猫头鹰、翠鸟、鹦鹉、噪鹃和鹎",
  "每日谜题、每日奖励和每日任务", "悠闲的无尽天空模式", "收录趣闻和鸟鸣的鸟类图鉴",
  "可离线游玩，支持19种语言和无障碍选项"],
 "免费游玩，含广告。轻点小鸟，放飞蓝天！")
add("zh-TW", "Bird Escape: 腦力解謎遊戲", "輕點小鳥，放飛藍天！輕鬆療癒的3D邏輯解謎遊戲。",
 "每隻小鳥都朝著一個方向。點擊前方沒有阻擋的小鳥，看牠飛走。順序錯了會失去一顆心，請看清楚再行動。",
 "遊戲特色",
 ["沿河10個站點，共120關", "各有規則的鳥類：白鷺、八哥、烏鴉、貓頭鷹、翠鳥、鸚鵡、噪鵑和鵯",
  "每日謎題、每日獎勵和每日任務", "悠閒的無盡天空模式", "收錄趣聞和鳥鳴的鳥類圖鑑",
  "可離線遊玩，支援19種語言和無障礙選項"],
 "免費遊玩，含廣告。輕點小鳥，放飛藍天！")
add("ar", "Bird Escape: لعبة ألغاز الذكاء", "انقر على الطيور وأفرغ السماء! لغز منطقي ثلاثي الأبعاد ومريح.",
 "كل طائر يتجه في اتجاه واحد. انقر على طائر طريقه خالٍ وشاهده يطير. الترتيب الخاطئ يكلفك قلباً، فتأمل وخطط لحركتك.",
 "المزايا",
 ["120 مستوى عبر 10 محطات على النهر", "طيور لكل منها قواعدها: البلشون والمينا والغراب والبومة والرفراف والببغاء والكويل والبلبل",
  "لغز يومي ومكافآت ومهام يومية", "وضع السماء اللانهائي للعب الهادئ", "ألبوم طيور بمعلومات وأصوات الطيور",
  "العب دون اتصال، بـ19 لغة، مع خيارات إمكانية الوصول"],
 "مجانية وتحتوي على إعلانات. انقر على الطيور وأفرغ السماء!")
add("id", "Bird Escape: Teka-Teki Otak", "Ketuk burungnya, bersihkan langit! Teka-teki logika 3D yang santai.",
 "Setiap burung menghadap ke satu arah. Ketuk burung yang jalannya terbuka dan lihat ia terbang. Urutan yang salah mengurangi hati, jadi pikirkan dulu langkahmu.",
 "FITUR",
 ["120 level di 10 perhentian sungai", "Burung dengan aturan sendiri: kuntul, jalak, gagak, burung hantu, raja udang, nuri, tuwur, dan kutilang",
  "Teka-teki harian, hadiah harian, dan misi harian", "Mode Langit tanpa akhir untuk bermain santai", "Album Burung berisi fakta dan suara burung",
  "Bisa dimainkan offline, 19 bahasa, dengan opsi aksesibilitas"],
 "Gratis, berisi iklan. Ketuk burungnya dan bersihkan langit!")
add("vi", "Bird Escape: Giải Đố Trí Tuệ", "Chạm vào chim, dọn sạch bầu trời! Game giải đố logic 3D thư giãn.",
 "Mỗi chú chim nhìn về một hướng. Chạm vào chim có đường bay thông thoáng và xem nó bay đi. Chạm sai thứ tự sẽ mất tim, hãy tính kỹ từng bước.",
 "TÍNH NĂNG",
 ["120 màn chơi trải qua 10 chặng sông", "Mỗi loài chim có luật riêng: cò, sáo, quạ, cú, bói cá, vẹt, tu hú và chào mào",
  "Câu đố, phần thưởng và nhiệm vụ mỗi ngày", "Chế độ Bầu trời vô tận để chơi thư thả", "Bộ sưu tập chim với kiến thức và tiếng hót",
  "Chơi ngoại tuyến, 19 ngôn ngữ, có tùy chọn trợ năng"],
 "Miễn phí, có quảng cáo. Chạm vào chim và dọn sạch bầu trời!")
add("th", "Bird Escape: เกมปริศนาสมอง", "แตะนกให้บิน เปิดฟ้าให้ใส! เกมปริศนาตรรกะ 3 มิติแสนผ่อนคลาย",
 "นกแต่ละตัวหันไปทางหนึ่ง แตะนกที่ทางข้างหน้าว่างแล้วดูมันบินไป หากแตะผิดลำดับจะเสียหัวใจ จึงควรดูให้ดีก่อนแตะ",
 "จุดเด่น",
 ["120 ด่านใน 10 จุดแวะริมแม่น้ำ", "นกที่มีกติกาเฉพาะตัว: นกยาง นกเอี้ยง อีกา นกฮูก นกกระเต็น นกแก้ว นกกาเหว่า และนกปรอด",
  "ปริศนา รางวัล และภารกิจประจำวัน", "โหมดท้องฟ้าไม่สิ้นสุดสำหรับเล่นสบาย ๆ", "สมุดสะสมนกพร้อมเกร็ดความรู้และเสียงนก",
  "เล่นออฟไลน์ได้ รองรับ 19 ภาษา และมีตัวเลือกการช่วยเข้าถึง"],
 "เล่นฟรี มีโฆษณา แตะนกให้บินแล้วเปิดฟ้าให้ใส!")
add("pl-PL", "Bird Escape: Gra Logiczna", "Dotknij ptaków i oczyść niebo! Relaksująca łamigłówka logiczna 3D.",
 "Każdy ptak patrzy w jedną stronę. Dotknij tego, który ma wolną drogę, i zobacz, jak odlatuje. Zła kolejność kosztuje serce, więc zaplanuj ruchy.",
 "FUNKCJE",
 ["120 poziomów na 10 przystankach nad rzeką", "Ptaki z własnymi zasadami: czaple, majny, wrony, sowy, zimorodki, papugi, koele i bilbile",
  "Codzienna łamigłówka, nagrody i zadania", "Niekończący się tryb Niebo do spokojnej gry", "Album ptaków z ciekawostkami i głosami",
  "Gra offline, 19 języków i opcje ułatwień dostępu"],
 "Za darmo, z reklamami. Dotknij ptaków i oczyść niebo!")
add("hi-IN", "Bird Escape: ब्रेन पज़ल गेम", "पक्षियों को टैप करें, आसमान साफ़ करें! सुकून देने वाला 3D लॉजिक पज़ल।",
 "हर पक्षी एक दिशा में देखता है। जिस पक्षी का रास्ता साफ़ हो उसे टैप करें और उड़ते देखें। गलत क्रम में टैप करने पर एक दिल कम होता है, इसलिए सोचकर चाल चलें।",
 "खूबियाँ",
 ["नदी के 10 पड़ावों पर 120 लेवल", "अपने-अपने नियम वाले पक्षी: बगुला, मैना, कौआ, उल्लू, किंगफ़िशर, तोता, कोयल और बुलबुल",
  "रोज़ नई पहेली, दैनिक इनाम और दैनिक मिशन", "आराम से खेलने के लिए अंतहीन आसमान मोड", "जानकारी और पक्षियों की आवाज़ों वाला बर्ड एल्बम",
  "ऑफ़लाइन खेलें, 19 भाषाएँ और सुलभता विकल्प"],
 "मुफ़्त, विज्ञापन सहित। पक्षियों को टैप करें और आसमान साफ़ करें!")
add("bn-BD", "Bird Escape: ব্রেইন পাজল গেম", "পাখিতে ট্যাপ করুন, আকাশ খালি করুন! আরামদায়ক ৩ডি লজিক পাজল।",
 "প্রতিটি পাখি একদিকে তাকিয়ে থাকে। সামনে পথ খোলা এমন পাখিতে ট্যাপ করুন, সেটি উড়ে যাবে। ভুল ক্রমে ট্যাপ করলে একটি হার্ট কমে, তাই ভেবে চাল দিন।",
 "বৈশিষ্ট্য",
 ["নদীর ১০টি ঘাটে ১২০টি লেভেল", "নিজস্ব নিয়মের পাখি: বক, শালিক, কাক, পেঁচা, মাছরাঙা, টিয়া, কোকিল ও বুলবুলি",
  "প্রতিদিনের পাজল, পুরস্কার ও মিশন", "আরামে খেলার জন্য অন্তহীন আকাশ মোড", "তথ্য ও পাখির ডাকসহ পাখির অ্যালবাম",
  "অফলাইনে খেলুন, ১৯টি ভাষা ও অ্যাক্সেসিবিলিটি অপশন"],
 "বিনামূল্যে, বিজ্ঞাপনসহ। পাখিতে ট্যাপ করুন, আকাশ খালি করুন!")

buf = io.StringIO()
w = csv.writer(buf, lineterminator="\r\n")
w.writerow(["Language", "Title", "Short description", "Full description"])
bad = []
for code, (t, s, f) in L.items():
    if len(t) > 30 or len(s) > 80 or len(f) > 4000:
        bad.append((code, len(t), len(s), len(f)))
    w.writerow([code, t, s, f])
assert not bad, bad
out = pathlib.Path(__file__).resolve().parents[2] / "docs" / "play-store-listing.csv"
out.write_bytes(buf.getvalue().encode("utf-8"))
print(len(L), "languages ->", out)
