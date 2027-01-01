const CHANNEL_ID = "daily-birds";
const BASE_ID = 1001;
const DAYS_AHEAD = 7;

const SLOTS = [
  { key: "morning", hour: 9, minute: 30 },
  { key: "noon", hour: 13, minute: 30 },
  { key: "evening", hour: 20, minute: 0 },
];

const MESSAGES = {
  tr: {
    morning: [
      { title: "Günaydın! Kuşlar uyandı 🐦", body: "Güne neşeli bir bulmacayla başla, gökyüzünü aç!" },
      { title: "Sabah uçuşu zamanı ☀️", body: "Kuşlar kütüklerin üzerinde seni bekliyor. Fırr!" },
      { title: "Taze bir sabah bulmacası 🌿", body: "Zihnini açacak birkaç hızlı hamle yapmaya ne dersin?" },
      { title: "Günlük bulmaca hazır! ✨", body: "Sabah serinliğinde serini bozmadan devam et." },
      { title: "Cıvıl cıvıl bir başlangıç 🎶", body: "Kuşların yolunu aç, yeni yıldızlar topla!" },
    ],
    noon: [
      { title: "Öğle molası vakti ☕", body: "Kısa bir mola ver, birkaç kuş uçurup kafanı dağıt!" },
      { title: "Günün ortasında küçük bir oyun 🌤️", body: "Sadece 2 dakikanı ayır ve sıradaki bölümü geç." },
      { title: "Kuşlar hâlâ yolda 🦜", body: "Öğle arasında hızlı bir zeka egzersizi yap!" },
      { title: "Yolunu açmayı unutma 🌳", body: "Birkaç akıllı dokunuşla tahtayı temizle!" },
      { title: "Mola zamanı! Fırr! 💨", body: "Günün temposuna kısa ve keyifli bir ara ver." },
    ],
    evening: [
      { title: "Akşam keyfi seni bekliyor 🌙", body: "Günün yorgunluğunu kuş sesleriyle at." },
      { title: "Serini kaybetme! 🔥", body: "Bugünün bulmacasını tamamlamak için harika bir akşam." },
      { title: "Kuşlar yuvaya dönüyor 🦉", body: "Uyumadan önce birkaç bölüm çözüp rahatla." },
      { title: "Huzurlu bir akşam bulmacası ⭐", body: "3 yıldızı kapmak için bir tur daha dene!" },
      { title: "İyi akşamlar! 🌌", body: "Gökyüzünü temizle, yeni kuş kartlarına yaklaş." },
    ],
  },
  en: {
    morning: [
      { title: "Good morning! The birds are awake 🐦", body: "Start your day with a cheerful puzzle. Phurr!" },
      { title: "Morning flight time ☀️", body: "The birds are waiting on their stumps for you!" },
      { title: "A fresh morning board 🌿", body: "Ready for a few quick taps to wake up your mind?" },
      { title: "Today's puzzle is ready ✨", body: "Keep your morning streak flying high!" },
      { title: "Bright & early feathers 🎶", body: "Clear the sky and gather more stars today." },
    ],
    noon: [
      { title: "Time for a midday break ☕", body: "Take a quick breather and fly a few birds!" },
      { title: "A short puzzle break 🌤️", body: "Got 2 minutes? Clear the next board!" },
      { title: "The flock is waiting 🦜", body: "Stretch your brain with a quick afternoon level." },
      { title: "Keep the sky moving 🌳", body: "A few clever taps will clear the path!" },
      { title: "Quick break! Phurr! 💨", body: "Refresh your day with a cosy bird puzzle." },
    ],
    evening: [
      { title: "Evening wind-down 🌙", body: "Unwind with soothing bird calls and a calm puzzle." },
      { title: "Don't lose your streak! 🔥", body: "Still time to solve today's puzzle tonight." },
      { title: "Birds heading home 🦉", body: "Solve a board or two before bedtime." },
      { title: "A cosy night puzzle ⭐", body: "Aim for 3 stars on your next flight!" },
      { title: "Good evening! 🌌", body: "Clear the sky and unlock new bird cards." },
    ],
  },
  bn: {
    morning: [
      { title: "শুভ সকাল! পাখিরা জেগেছে 🐦", body: "মিষ্টি ধাঁধা দিয়ে দিন শুরু করো, ফুর্র্!" },
      { title: "সকালের উড়ান ☀️", body: "গাছের গুঁড়িতে পাখিরা তোমার অপেক্ষায়।" },
      { title: "নতুন সকালের ধাঁধা 🌿", body: "সকালে কয়েকটা চটজলদি চাল দাও!" },
      { title: "আজকের ধাঁধা তৈরি ✨", body: "তোমার দৈনিক ধারা ধরে রাখো!" },
      { title: "সকালের পাখির ডাক 🎶", body: "আকাশ পরিষ্কার করে আরও তারা জিতে নাও।" },
    ],
    noon: [
      { title: "দুপুরের ছোট্ট বিরতি ☕", body: "একটু বিশ্রাম নিয়ে কয়েকটা পাখি ওড়াও!" },
      { title: "দুপুরের ধাঁধা 🌤️", body: "২ মিনিট সময় আছে? পরের লেভেল শেষ করো!" },
      { title: "ঝাঁক অপেক্ষা করছে 🦜", body: "দুপুরে একটু মজার বুদ্ধির খেলা খেলো।" },
      { title: "পথ খুলে দাও 🌳", body: "কয়েকটা বুদ্ধিমান ট্যাপেই বোর্ড পরিষ্কার!" },
      { title: "বিরতির সময়! ফুর্র্! 💨", body: "দিনের মাঝে একটু আনন্দের বিরতি নাও।" },
    ],
    evening: [
      { title: "সন্ধ্যার শান্ত খেলা 🌙", body: "পাখির ডাকে সারাদিনের ক্লান্তি দূর করো।" },
      { title: "ধারা হারিয়ে ফেলো না! 🔥", body: "আজকের ধাঁধা সমাধান করার দারুণ সময়।" },
      { title: "পাখিরা বাসায় ফিরছে 🦉", body: "ঘুমানোর আগে এক-দুইটা বোর্ড খেলো।" },
      { title: "রাতের আরামদায়ক ধাঁধা ⭐", body: "পরের লেভেলে ৩ তারা পাওয়ার চেষ্টা করো!" },
      { title: "শুভ সন্ধ্যা! 🌌", body: "আকাশ পরিষ্কার করে নতুন পাখির কার্ড খোলো।" },
    ],
  },
  hi: {
    morning: [
      { title: "सुप्रभात! चिड़ियाँ जाग गई हैं 🐦", body: "एक प्यारी पहेली के साथ दिन की शुरुआत करें!" },
      { title: "सुबह की उड़ान ☀️", body: "चिड़ियाँ ठूंठ पर आपका इंतज़ार कर रही हैं।" },
      { title: "सुबह का नया बोर्ड 🌿", body: "कुछ तेज़ चालों से दिमाग़ तरोताज़ा करें!" },
      { title: "आज की पहेली तैयार है ✨", body: "अपनी रोज़ाना की लड़ी जारी रखें!" },
      { title: "सुबह की चहचहाहट 🎶", body: "आसमान साफ़ करें और नए सितारे जीतें।" },
    ],
    noon: [
      { title: "दोपहर का छोटा ब्रेक ☕", body: "थोड़ा आराम करें और कुछ चिड़ियाँ उड़ाएँ!" },
      { title: "दिन के बीच एक पहेली 🌤️", body: "2 मिनट हैं? अगला लेवल पूरा करें!" },
      { title: "झुंड इंतज़ार कर रहा है 🦜", body: "दोपहर में एक मज़ेदार दिमागी खेल खेलें।" },
      { title: "रास्ता खोलें 🌳", body: "कुछ समझदार टैप से पूरा बोर्ड साफ़ करें!" },
      { title: "ब्रेक टाइम! फुर्र! 💨", body: "दिन की भागदौड़ में एक प्यारा विराम लें।" },
    ],
    evening: [
      { title: "शाम की सुकून भरी पहेली 🌙", body: "चिड़ियों की आवाज़ों के साथ दिन की थकान मिटाएँ।" },
      { title: "लड़ी टूटने न दें! 🔥", body: "आज की पहेली सुलझाने का बढ़िया समय है।" },
      { title: "चिड़ियाँ घर लौट रही हैं 🦉", body: "सोने से पहले एक-दो बोर्ड खेलें।" },
      { title: "रात की मज़ेदार पहेली ⭐", body: "अगली उड़ान में 3 सितारे पाने की कोशिश करें!" },
      { title: "शुभ संध्या! 🌌", body: "आसमान साफ़ करें और नए चिड़िया कार्ड खोलें।" },
    ],
  },
  pt: {
    morning: [
      { title: "Bom dia! Os pássaros acordaram 🐦", body: "Comece o dia com um quebra-cabeça divertido!" },
      { title: "Hora do voo matinal ☀️", body: "Os pássaros esperam por você nos troncos!" },
      { title: "Novo tabuleiro da manhã 🌿", body: "Que tal alguns toques rápidos para despertar a mente?" },
      { title: "Desafio de hoje pronto ✨", body: "Mantenha sua sequência diária voando alto!" },
      { title: "Canto da manhã 🎶", body: "Limpe o céu e conquiste mais estrelas hoje." },
    ],
    noon: [
      { title: "Pausa do meio-dia ☕", body: "Faça uma pausa rápida e voe alguns pássaros!" },
      { title: "Um quebra-cabeça rápido 🌤️", body: "Tem 2 minutos? Passe o próximo nível!" },
      { title: "O bando está esperando 🦜", body: "Exercite a mente com uma fase à tarde." },
      { title: "Abra o caminho 🌳", body: "Alguns toques inteligentes limpam o céu!" },
      { title: "Hora da pausa! 💨", body: "Relaxe o seu dia com um desafio leve." },
    ],
    evening: [
      { title: "Paz no fim do dia 🌙", body: "Relaxe com cantos reais de pássaros e um desafio calmo." },
      { title: "Não perca sua sequência! 🔥", body: "Ainda dá tempo de resolver o desafio de hoje." },
      { title: "Voltando ao ninho 🦉", body: "Resolva um ou dois tabuleiros antes de dormir." },
      { title: "Desafio da noite ⭐", body: "Tente conseguir 3 estrelas no próximo voo!" },
      { title: "Boa noite! 🌌", body: "Limpe o céu e desbloqueie novas cartas de aves." },
    ],
  },
  es: {
    morning: [
      { title: "¡Buenos días! Las aves despertaron 🐦", body: "¡Empieza el día con un puzle alegre!" },
      { title: "Hora del vuelo matutino ☀️", body: "¡Los pájaros te esperan en los troncos!" },
      { title: "Nuevo tablero de mañana 🌿", body: "¿Listo para unos toques rápidos para activar tu mente?" },
      { title: "El reto de hoy está listo ✨", body: "¡Mantén tu racha diaria volando alto!" },
      { title: "Cantos al amanecer 🎶", body: "Despeja el cielo y consigue más estrellas hoy." },
    ],
    noon: [
      { title: "Pausa del mediodía ☕", body: "¡Tómate un respiro y haz volar unos pájaros!" },
      { title: "Un puzle corto 🌤️", body: "¿Tienes 2 minutos? ¡Supera el siguiente nivel!" },
      { title: "La bandada te espera 🦜", body: "Ejercita tu mente con un nivel rápido." },
      { title: "Despeja el camino 🌳", body: "¡Unos toques astutos limpiarán el tablero!" },
      { title: "¡Hora de descansar! 💨", body: "Refresca tu tarde con un puzle relajante." },
    ],
    evening: [
      { title: "Calma nocturna 🌙", body: "Relájate con cantos de aves y un puzle tranquilo." },
      { title: "¡No pierdas tu racha! 🔥", body: "Aún estás a tiempo de resolver el reto de hoy." },
      { title: "De vuelta al nido 🦉", body: "Resuelve un par de tableros antes de dormir." },
      { title: "Puzle de buenas noches ⭐", body: "¡Consigue las 3 estrellas en tu próximo vuelo!" },
      { title: "¡Buenas noches! 🌌", body: "Despeja el cielo y desbloquea nuevas cartas." },
    ],
  },
  de: {
    morning: [
      { title: "Guten Morgen! Die Vögel sind wach 🐦", body: "Starte mit einem fröhlichen Rätsel in den Tag!" },
      { title: "Zeit für den Morgenflug ☀️", body: "Die Vögel warten auf den Baumstümpfen auf dich!" },
      { title: "Ein frisches Morgenbrett 🌿", body: "Bereit für ein paar clevere Züge zum Wachwerden?" },
      { title: "Das heutige Rätsel ist da ✨", body: "Halte deine tägliche Serie am Laufen!" },
      { title: "Morgengesang 🎶", body: "Mach den Himmel frei und sammle neue Sterne." },
    ],
    noon: [
      { title: "Zeit für eine Mittagspause ☕", body: "Gönn dir eine kurze Auszeit und lass Vögel fliegen!" },
      { title: "Kurzes Rätsel zwischendurch 🌤️", body: "2 Minuten Zeit? Schaffe das nächste Level!" },
      { title: "Der Schwarm wartet 🦜", body: "Trainiere dein Gehirn mit einem schnellen Brett." },
      { title: "Mach den Weg frei 🌳", body: "Ein paar kluge Tipps räumen alles ab!" },
      { title: "Kurze Pause! 💨", body: "Erfrische deinen Tag mit einem entspannten Vogelrätsel." },
    ],
    evening: [
      { title: "Entspannung am Abend 🌙", body: "Schalte ab mit echten Vogelstimmen und einem ruhigen Rätsel." },
      { title: "Verliere nicht deine Serie! 🔥", body: "Noch ist Zeit für das heutige Tagesrätsel." },
      { title: "Ab ins Nest 🦉", body: "Löse vor dem Schlafen noch ein oder zwei Bretter." },
      { title: "Abendliches Rätsel ⭐", body: "Hol dir 3 Sterne beim nächsten Flug!" },
      { title: "Guten Abend! 🌌", body: "Mach den Himmel frei und sammle neue Vogelkarten." },
    ],
  },
  fr: {
    morning: [
      { title: "Bonjour ! Les oiseaux sont réveillés 🐦", body: "Commencez la journée avec un puzzle joyeux !" },
      { title: "L'envol du matin ☀️", body: "Les oiseaux vous attendent sur les souches !" },
      { title: "Un nouveau plateau matinal 🌿", body: "Prêt pour quelques touches rapides pour réveiller l'esprit ?" },
      { title: "Le défi du jour est prêt ✨", body: "Gardez votre série quotidienne en plein vol !" },
      { title: "Chants du matin 🎶", body: "Libérez le ciel et récoltez plus d'étoiles." },
    ],
    noon: [
      { title: "Pause de midi ☕", body: "Prenez un instant et faites s'envoler quelques oiseaux !" },
      { title: "Une courte pause puzzle 🌤️", body: "2 minutes ? Terminez le niveau suivant !" },
      { title: "La volée vous attend 🦜", body: "Stimulez votre esprit avec un niveau rapide." },
      { title: "Ouvrez la voie 🌳", body: "Quelques touches astucieuses suffisent !" },
      { title: "L'heure de la pause ! 💨", body: "Détendez-vous avec un puzzle apaisant." },
    ],
    evening: [
      { title: "Détente du soir 🌙", body: "Relâchez la pression avec de vrais chants d'oiseaux." },
      { title: "Ne perdez pas votre série ! 🔥", body: "Il est encore temps de résoudre le puzzle du jour." },
      { title: "Retour au nid 🦉", body: "Terminez un ou deux plateaux avant de dormir." },
      { title: "Puzzle du soir ⭐", body: "Visez les 3 étoiles lors de votre prochain vol !" },
      { title: "Bonsoir ! 🌌", body: "Libérez le ciel et débloquez de nouvelles cartes." },
    ],
  },
  it: {
    morning: [
      { title: "Buongiorno! Gli uccelli sono svegli 🐦", body: "Inizia la giornata con un puzzle allegro!" },
      { title: "Volo del mattino ☀️", body: "Gli uccelli ti aspettano sui tronchi!" },
      { title: "Nuova sfida mattutina 🌿", body: "Pronto per qualche tocco veloce per svegliare la mente?" },
      { title: "Il puzzle di oggi è pronto ✨", body: "Mantieni alta la tua serie giornaliera!" },
      { title: "Canti all'alba 🎶", body: "Libera il cielo e raccogli nuove stelle." },
    ],
    noon: [
      { title: "Pausa di mezzogiorno ☕", body: "Prenditi un respiro e fai volare qualche uccello!" },
      { title: "Una breve pausa puzzle 🌤️", body: "Hai 2 minuti? Supera il prossimo livello!" },
      { title: "Lo stormo ti aspetta 🦜", body: "Allena la mente con un livello veloce." },
      { title: "Libera la strada 🌳", body: "Bastano pochi tocchi intelligenti!" },
      { title: "È ora della pausa! 💨", body: "Rilassati con un puzzle rilassante." },
    ],
    evening: [
      { title: "Relax serale 🌙", body: "Rilassati con veri canti di uccelli e un puzzle calmo." },
      { title: "Non perdere la tua serie! 🔥", body: "C'è ancora tempo per risolvere il puzzle di oggi." },
      { title: "Ritorno al nido 🦉", body: "Risolvi un paio di schemi prima di dormire." },
      { title: "Puzzle della buonanotte ⭐", body: "Punta alle 3 stelle nel prossimo volo!" },
      { title: "Buonasera! 🌌", body: "Libera il cielo e sblocca nuove carte." },
    ],
  },
  ru: {
    morning: [
      { title: "Доброе утро! Птицы проснулись 🐦", body: "Начните день с приятной головоломки!" },
      { title: "Время утреннего полёта ☀️", body: "Птички уже ждут вас на пеньках!" },
      { title: "Свежая утренняя доска 🌿", body: "Готовы к паре быстрых ходов для бодрости?" },
      { title: "Ежедневная задача готова ✨", body: "Продолжайте свою победную серию!" },
      { title: "Утреннее пение 🎶", body: "Очистите небо и соберите больше звёзд." },
    ],
    noon: [
      { title: "Дневной перерыв ☕", body: "Отдохните минутку и запустите пару птиц!" },
      { title: "Быстрая головоломка 🌤️", body: "Есть 2 минуты? Пройдите следующий уровень!" },
      { title: "Стая ждёт 🦜", body: "Разомните ум на быстром уровне." },
      { title: "Освободите путь 🌳", body: "Пара точных нажатий — и небо чисто!" },
      { title: "Время паузы! 💨", body: "Отвлекитесь на уютную головоломку." },
    ],
    evening: [
      { title: "Вечерний отдых 🌙", body: "Расслабьтесь под настоящее пение птиц." },
      { title: "Не потеряйте серию! 🔥", body: "Ещё есть время решить сегодняшнюю задачу." },
      { title: "Птицы возвращаются домой 🦉", body: "Пройдите пару уровней перед сном." },
      { title: "Вечерняя головоломка ⭐", body: "Соберите 3 звезды в следующем полёте!" },
      { title: "Добрый вечер! 🌌", body: "Очистите небо и откройте новые карточки птиц." },
    ],
  },
  ja: {
    morning: [
      { title: "おはようございます！鳥たちが起きました 🐦", body: "楽しいパズルで爽やかな朝を始めよう！" },
      { title: "朝のフライトタイム ☀️", body: "切り株の上で鳥たちが待っていますよ！" },
      { title: "朝の脳トレパズル 🌿", body: "数回のタップで頭をすっきりさせませんか？" },
      { title: "今日のパズルが到着 ✨", body: "朝の連続記録を伸ばしましょう！" },
      { title: "爽やかな朝の羽ばたき 🎶", body: "空を晴らして新しい星を集めよう！" },
    ],
    noon: [
      { title: "お昼休みのひととき ☕", body: "ちょっと息抜きに鳥たちを飛ばそう！" },
      { title: "午後の小さなパズル 🌤️", body: "2分だけ空けて次のステージをクリアしよう！" },
      { title: "鳥たちが待っています 🦜", body: "お昼休みにサクッと脳トレしよう！" },
      { title: "道を空けるのをお忘れなく 🌳", body: "賢いタップでボードをすっきりさせよう！" },
      { title: "休憩タイム！パタッ！💨", body: "1日の合間に心地よいリフレッシュを。" },
    ],
    evening: [
      { title: "夜のリラックスタイム 🌙", body: "鳥のさえずりとパズルで疲れを癒やそう。" },
      { title: "連続記録を守ろう！🔥", body: "今日のパズルをクリアするなら今がチャンス。" },
      { title: "鳥たちが巣に帰る時間 🦉", body: "おやすみ前にいくつかステージを解こう。" },
      { title: "静かな夜のパズル ⭐", body: "次のフライトで3つ星を目指そう！" },
      { title: "こんばんは！🌌", body: "空をきれいにして新しい鳥カードに近づこう。" },
    ],
  },
  ko: {
    morning: [
      { title: "좋은 아침! 새들이 깨어났어요 🐦", body: "즐거운 퍼즐로 상쾌한 하루를 시작하세요!" },
      { title: "아침 비행 시간 ☀️", body: "나무 그루터기에서 새들이 기다리고 있어요!" },
      { title: "상쾌한 아침 보드 🌿", body: "몇 번의 탭으로 두뇌를 깨워볼까요?" },
      { title: "오늘의 퍼즐 준비 완료 ✨", body: "아침 연속 기록을 이어가세요!" },
      { title: "활기찬 아침 날갯짓 🎶", body: "하늘을 비우고 더 많은 별을 모으세요!" },
    ],
    noon: [
      { title: "점심 휴식 시간 ☕", body: "잠깐 숨 돌리며 새 몇 마리를 날려보내세요!" },
      { title: "낮에 즐기는 짧은 퍼즐 🌤️", body: "2분만 투자해 다음 보드를 클리어하세요!" },
      { title: "새들이 아직 기다려요 🦜", body: "점심시간에 가볍게 두뇌 스트레칭!" },
      { title: "하늘을 비우는 걸 잊지 마세요 🌳", body: "똑똑한 몇 번의 탭으로 보드를 정리하세요!" },
      { title: "잠시 쉬어가는 시간! 푸드덕! 💨", body: "바쁜 하루 속 기분 좋은 휴식을 즐겨보세요." },
    ],
    evening: [
      { title: "편안한 저녁이 기다려요 🌙", body: "새 소리와 함께 하루의 피로를 풀어보세요." },
      { title: "연속 기록을 놓치지 마세요! 🔥", body: "오늘의 퍼즐을 끝내기 딱 좋은 저녁이에요." },
      { title: "새들이 둥지로 돌아가요 🦉", body: "자기 전에 몇 레벨 가볍게 풀어보세요." },
      { title: "평화로운 저녁 퍼즐 ⭐", body: "다음 비행에서 별 3개에 도전해보세요!" },
      { title: "좋은 저녁이에요! 🌌", body: "하늘을 비우고 새 앨범 카드에 한 걸음 더!" },
    ],
  },
  "zh-CN": {
    morning: [
      { title: "早安！小鸟醒啦 🐦", body: "用一场轻松的解谜开启美好一天！" },
      { title: "晨间起飞时间 ☀️", body: "小鸟们正在树桩上等着你呢！" },
      { title: "清新的早晨棋盘 🌿", body: "点几下唤醒你的大脑吧！" },
      { title: "今日谜题已就绪 ✨", body: "继续保持你的每日连胜纪录！" },
      { title: "清晨欢快振翅 🎶", body: "清空蓝天，收集更多星星！" },
    ],
    noon: [
      { title: "午休放松一下 ☕", body: "抽空放飞几只小鸟转换心情吧！" },
      { title: "午间小谜题 🌤️", body: "只需两分钟，通关下一块棋盘！" },
      { title: "小鸟们还在等你 🦜", body: "午间来一场快速的脑力热身吧！" },
      { title: "别忘了清空天空 🌳", body: "用几个巧妙的点击搞定棋盘！" },
      { title: "休息时间！扑棱！💨", body: "在忙碌的一天里享受片刻惬意。" },
    ],
    evening: [
      { title: "夜晚的惬意时光 🌙", body: "伴着鸟鸣放松一天的疲惫。" },
      { title: "别断了连胜！🔥", body: "今晚正适合完成今天的每日谜题。" },
      { title: "小鸟回巢啦 🦉", body: "睡前解开几关舒缓一下吧。" },
      { title: "宁静的夜晚谜题 ⭐", body: "再飞一局拿下 3 颗星！" },
      { title: "晚上好！🌌", body: "清空蓝天，离新图鉴卡更近一步。" },
    ],
  },
  "zh-TW": {
    morning: [
      { title: "早安！小鳥醒啦 🐦", body: "用一場輕鬆的解謎開啟美好一天！" },
      { title: "晨間起飛時間 ☀️", body: "小鳥們正在樹樁上等著你呢！" },
      { title: "清新的早晨棋盤 🌿", body: "點幾下喚醒你的大腦吧！" },
      { title: "今日謎題已就緒 ✨", body: "繼續保持你的每日連勝紀錄！" },
      { title: "清晨歡快振翅 🎶", body: "清空藍天，收集更多星星！" },
    ],
    noon: [
      { title: "午休放鬆一下 ☕", body: "抽空放飛幾隻小鳥轉換心情吧！" },
      { title: "午間小謎題 🌤️", body: "只需兩分鐘，通關下一塊棋盤！" },
      { title: "小鳥們還在等你 🦜", body: "午間來一場快速的腦力熱身吧！" },
      { title: "別忘了清空天空 🌳", body: "用幾個巧妙的點擊搞定棋盤！" },
      { title: "休息時間！撲稜！💨", body: "在忙碌的一天裡享受片刻愜意。" },
    ],
    evening: [
      { title: "夜晚的愜意時光 🌙", body: "伴著鳥鳴放鬆一天的疲憊。" },
      { title: "別斷了連勝！🔥", body: "今晚正適合完成今天的每日謎題。" },
      { title: "小鳥回巢啦 🦉", body: "睡前解開幾關舒緩一下吧。" },
      { title: "寧靜的夜晚謎題 ⭐", body: "再飛一局拿下 3 顆星！" },
      { title: "晚上好！🌌", body: "清空藍天，離新圖鑑卡更近一步。" },
    ],
  },
  ar: {
    morning: [
      { title: "صباح الخير! استيقظت الطيور 🐦", body: "ابدأ يومك بلغز مبهج وافتح السماء!" },
      { title: "وقت الطيران الصباحي ☀️", body: "الطيور تنتظرك على جذوع الأشجار!" },
      { title: "لوحة صباحية منعشة 🌿", body: "هل أنت مستعد لبضع نقرات لتنشيط ذهنك؟" },
      { title: "لغز اليوم جاهز ✨", body: "حافظ على سلسلة انتصاراتك الصباحية!" },
      { title: "بداية مشرقة 🎶", body: "افتح السماء واجمع المزيد من النجوم اليوم." },
    ],
    noon: [
      { title: "وقت استراحة الظهيرة ☕", body: "خذ استراحة سريعة وأطلق بعض الطيور!" },
      { title: "لغز قصير في منتصف اليوم 🌤️", body: "هل لديك دقيقتان؟ أنهِ اللوحة التالية!" },
      { title: "الطيور ما زالت تنتظرك 🦜", body: "تمرين ذهني سريع في استراحة الغداء!" },
      { title: "لا تنسَ فتح السماء 🌳", body: "نظّف اللوحة ببضع نقرات ذكية!" },
      { title: "وقت الراحة! فررر! 💨", body: "امنح يومك استراحة قصيرة وممتعة." },
    ],
    evening: [
      { title: "الاسترخاء المسائي بانتظارك 🌙", body: "هدّئ أعصابك مع أصوات الطيور الحقيقية." },
      { title: "لا تفقد سلسلتك! 🔥", body: "ما زال هناك وقت لحل لغز اليوم." },
      { title: "الطيور تعود إلى أعشاشها 🦉", body: "أنهِ بضع مراحل قبل النوم." },
      { title: "لغز مسائي هادئ ⭐", body: "اجمع 3 نجوم في طيرانك القادم!" },
      { title: "مساء الخير! 🌌", body: "افتح السماء واقترب من بطاقات الطيور الجديدة." },
    ],
  },
  id: {
    morning: [
      { title: "Selamat pagi! Burung sudah bangun 🐦", body: "Awali harimu dengan teka-teki ceria!" },
      { title: "Waktunya terbang pagi ☀️", body: "Burung-burung menunggumu di tunggul pohon!" },
      { title: "Papan pagi yang segar 🌿", body: "Siap mengetuk beberapa kali untuk menyegarkan pikiran?" },
      { title: "Teka-teki hari ini siap ✨", body: "Jaga rekor beruntun pagimu tetap terbang tinggi!" },
      { title: "Semangat pagi yang cerah 🎶", body: "Bersihkan langit dan kumpulkan lebih banyak bintang." },
    ],
    noon: [
      { title: "Waktunya istirahat siang ☕", body: "Ambil jeda sejenak dan terbangkan beberapa burung!" },
      { title: "Teka-teki singkat tengah hari 🌤️", body: "Punya 2 menit? Selesaikan papan berikutnya!" },
      { title: "Burung-burung masih menunggumu 🦜", body: "Latihan otak cepat saat istirahat makan siang!" },
      { title: "Jangan lupa bersihkan langit 🌳", body: "Ketuk dengan cerdas untuk membersihkan papan!" },
      { title: "Waktunya jeda! Wusss! 💨", body: "Nikmati istirahat singkat yang menyenangkan." },
    ],
    evening: [
      { title: "Santai sore menantimu 🌙", body: "Lepaskan penat dengan suara burung yang menenangkan." },
      { title: "Jangan putus rekormu! 🔥", body: "Masih ada waktu untuk menuntaskan teka-teki hari ini." },
      { title: "Burung-burung pulang ke sarang 🦉", body: "Selesaikan beberapa level sebelum tidur." },
      { title: "Teka-teki malam yang tenang ⭐", body: "Raih 3 bintang di penerbangan berikutnya!" },
      { title: "Selamat malam! 🌌", body: "Bersihkan langit dan dekati kartu burung baru." },
    ],
  },
  vi: {
    morning: [
      { title: "Chào buổi sáng! Chim đã thức dậy 🐦", body: "Bắt đầu ngày mới với câu đố vui vẻ!" },
      { title: "Giờ bay buổi sáng ☀️", body: "Đàn chim đang chờ bạn trên gốc cây đấy!" },
      { title: "Bảng buổi sáng tươi mới 🌿", body: "Sẵn sàng vài cú chạm để đánh thức trí não chưa?" },
      { title: "Câu đố hôm nay đã sẵn sàng ✨", body: "Giữ vững chuỗi ngày của bạn thật cao nhé!" },
      { title: "Khởi đầu rạng rỡ 🎶", body: "Quét sạch bầu trời và thu thập thêm sao." },
    ],
    noon: [
      { title: "Giờ nghỉ trưa rồi ☕", body: "Thư giãn một chút và cho vài chú chim bay đi!" },
      { title: "Câu đố ngắn giữa ngày 🌤️", body: "Có 2 phút rảnh không? Vượt qua bảng tiếp theo nào!" },
      { title: "Đàn chim vẫn đang chờ bạn 🦜", body: "Luyện trí não nhanh trong giờ nghỉ trưa!" },
      { title: "Đừng quên quét sạch bầu trời 🌳", body: "Dọn sạch bảng chỉ với vài cú chạm thông minh!" },
      { title: "Giờ giải lao! Vù! 💨", body: "Tận hưởng khoảng nghỉ ngắn đầy thú vị." },
    ],
    evening: [
      { title: "Buổi tối thư giãn đang chờ 🌙", body: "Thả lỏng tâm trí cùng tiếng chim hót tự nhiên." },
      { title: "Đừng để mất chuỗi! 🔥", body: "Vẫn còn thời gian để giải câu đố hôm nay." },
      { title: "Chim bay về tổ rồi 🦉", body: "Hoàn thành vài màn nhẹ nhàng trước khi ngủ." },
      { title: "Câu đố tối yên bình ⭐", body: "Chinh phục 3 sao ở lượt bay tiếp theo nhé!" },
      { title: "Chào buổi tối! 🌌", body: "Quét sạch bầu trời và tiến gần hơn tới thẻ chim mới." },
    ],
  },
  th: {
    morning: [
      { title: "อรุณสวัสดิ์! เหล่านกตื่นแล้ว 🐦", body: "เริ่มต้นวันใหม่ด้วยปริศนาแสนสนุก!" },
      { title: "ได้เวลาบินยามเช้า ☀️", body: "นกๆ กำลังรอคุณอยู่บนตอไม้แล้วนะ!" },
      { title: "กระดานยามเช้าแสนสดชื่น 🌿", body: "พร้อมแตะสักสองสามทีเพื่อปลุกสมองหรือยัง?" },
      { title: "ปริศนาวันนี้พร้อมแล้ว ✨", body: "รักษาสถิติต่อเนื่องยามเช้าให้บินสูงต่อไป!" },
      { title: "เช้าที่สดใส 🎶", body: "เปิดฟ้าให้ใสและเก็บดาวเพิ่มกันเถอะ!" },
    ],
    noon: [
      { title: "ได้เวลาพักเที่ยงแล้ว ☕", body: "พักหายใจสักครู่แล้วปล่อยนกบินกัน!" },
      { title: "ปริศนาสั้นๆ กลางวัน 🌤️", body: "มีเวลา 2 นาทีไหม? มาเคลียร์กระดานถัดไปกัน!" },
      { title: "เหล่านกยังรอคุณอยู่ 🦜", body: "ฝึกสมองเบาๆ ช่วงพักกลางวัน!" },
      { title: "อย่าลืมเปิดฟ้าให้ใส 🌳", body: "เคลียร์กระดานด้วยการแตะอย่างชาญฉลาด!" },
      { title: "เวลาพักเบรก! ฟึ่บ! 💨", body: "ให้รางวัลตัวเองด้วยช่วงพักสั้นๆ แสนเพลิดเพลิน" },
    ],
    evening: [
      { title: "ความผ่อนคลายยามเย็นรออยู่ 🌙", body: "พักผ่อนใจไปกับเสียงนกร้องธรรมชาติ" },
      { title: "อย่าให้สถิติหลุดนะ! 🔥", body: "ยังมีเวลาแก้ปริศนาของวันนี้ให้สำเร็จ" },
      { title: "นกกำลังบินกลับรัง 🦉", body: "ผ่านสักสองสามด่านก่อนเข้านอนกันเถอะ" },
      { title: "ปริศนายามค่ำอันเงียบสงบ ⭐", body: "คว้า 3 ดาวในเที่ยวบินถัดไป!" },
      { title: "สวัสดีตอนเย็น! 🌌", body: "เปิดฟ้าให้ใสและเข้าใกล้การ์ดนกใบใหม่!" },
    ],
  },
  pl: {
    morning: [
      { title: "Dzień dobry! Ptaki się obudziły 🐦", body: "Zacznij dzień od wesołej łamigłówki!" },
      { title: "Czas na poranny lot ☀️", body: "Ptaki czekają na Ciebie na pniach drzew!" },
      { title: "Świeża poranna plansza 🌿", body: "Gotowy na kilka szybkich ruchów na rozbudzenie?" },
      { title: "Dzisiejsza łamigłówka gotowa ✨", body: "Utrzymaj swoją poranną serię w locie!" },
      { title: "Rześki poranek 🎶", body: "Oczyść niebo i zdobądź jeszcze więcej gwiazdek." },
    ],
    noon: [
      { title: "Czas na przerwę w południe ☕", body: "Zrób krótką pauzę i wypuść kilka ptaków!" },
      { title: "Krótka łamigłówka w ciągu dnia 🌤️", body: "Masz 2 minuty? Ukończ następną planszę!" },
      { title: "Ptaki wciąż czekają 🦜", body: "Szybki trening umysłu w przerwie na lunch!" },
      { title: "Nie zapomnij oczyścić nieba 🌳", body: "Uporządkuj planszę kilkoma sprytnymi ruchami!" },
      { title: "Pora na chwilę relaksu! Fruu! 💨", body: "Podaruj sobie krótką, przyjemną przerwę." },
    ],
    evening: [
      { title: "Wieczorny relaks czeka 🌙", body: "Wycisz się przy prawdziwym śpiewie ptaków." },
      { title: "Nie trać swojej serii! 🔥", body: "Wciąż jest czas na dzisiejszą łamigłówkę." },
      { title: "Ptaki wracają do gniazd 🦉", body: "Rozwiąż kilka poziomów przed snem." },
      { title: "Spokojna wieczorna łamigłówka ⭐", body: "Zdobądź 3 gwiazdki w kolejnym locie!" },
      { title: "Dobry wieczór! 🌌", body: "Oczyść niebo i zbliż się do nowych kart ptaków." },
    ],
  },
};

let plugin = null;
let syncQueue = Promise.resolve();

function getCapacitor() {
  return typeof globalThis !== "undefined" ? globalThis.Capacitor : null;
}

function isNative() {
  try {
    const cap = getCapacitor();
    return Boolean(cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform());
  } catch {
    return false;
  }
}

function getPlugin() {
  if (plugin) return plugin;
  const cap = getCapacitor();
  if (!cap || typeof cap.registerPlugin !== "function") return null;
  try {
    plugin = cap.registerPlugin("LocalNotifications");
    return plugin;
  } catch {
    return null;
  }
}

export async function cancelDailyNotifications() {
  if (!isNative()) return;
  const ln = getPlugin();
  if (!ln) return;
  try {
    const pending = await ln.getPending();
    const ours = (pending?.notifications || []).filter((n) => n.id >= BASE_ID && n.id < BASE_ID + 100);
    if (ours.length > 0) {
      await ln.cancel({ notifications: ours.map((n) => ({ id: n.id })) });
    }
  } catch (err) {
    console.warn("[Notifications] cancel warning:", err);
  }
}

export function syncDailyNotifications(enabled, lang = "en", askPermission = false) {
  syncQueue = syncQueue
    .then(() => _syncDailyNotificationsImpl(enabled, lang, askPermission))
    .catch(() => false);
  return syncQueue;
}

async function _syncDailyNotificationsImpl(enabled, lang = "en", askPermission = false) {
  if (!isNative()) return false;
  const ln = getPlugin();
  if (!ln) return false;

  if (!enabled) {
    await cancelDailyNotifications();
    return false;
  }

  try {
    let perm = await ln.checkPermissions();
    if (perm?.display !== "granted") {
      if (!askPermission) return false;
      perm = await ln.requestPermissions();
      if (perm?.display !== "granted") return false;
    }

    try {
      await ln.createChannel({
        id: CHANNEL_ID,
        name: lang === "tr" ? "Günlük Kuş Hatırlatıcıları" : "Daily Bird Reminders",
        description: lang === "tr" ? "Sabah, öğlen ve akşam oyun hatırlatmaları" : "Morning, noon and evening puzzle reminders",
        importance: 3,
        visibility: 1,
      });
    } catch {}

    await cancelDailyNotifications();

    const dict = MESSAGES[lang] || MESSAGES.en;
    const now = new Date();
    const notifications = [];
    let nextId = BASE_ID;

    for (let day = 0; day < DAYS_AHEAD; day++) {
      for (let s = 0; s < SLOTS.length; s++) {
        const slot = SLOTS[s];
        const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + day, slot.hour, slot.minute, 0, 0);
        // Skip slots that already passed today (with 2-minute buffer)
        if (at.getTime() <= now.getTime() + 120000) continue;

        const pool = dict[slot.key];
        const msg = pool[(day + s) % pool.length];
        notifications.push({
          id: nextId++,
          title: msg.title,
          body: msg.body,
          channelId: CHANNEL_ID,
          schedule: { at, allowWhileIdle: true },
          // A reminder does not need an exact alarm. Left at its default (true), the plugin
          // opens the system "Alarms & reminders" screen on Android 12+.
          isExactNotification: false,
        });
      }
    }

    if (notifications.length > 0) {
      await ln.schedule({ notifications });
    }
    return true;
  } catch (err) {
    console.warn("[Notifications] schedule warning:", err);
    return false;
  }
}
