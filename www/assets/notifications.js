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
