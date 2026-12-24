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
