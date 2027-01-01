// Intro screen shown before a rewarded interstitial: title, reward, watch, skip.
const TEXT = {
  en: ["Short ad break", "Watch a short ad and get {n} coins.", "Watch", "No thanks"],
  tr: ["Kısa reklam arası", "Kısa bir reklam izle, {n} altın kazan.", "İzle", "İstemiyorum"],
  es: ["Pausa publicitaria", "Mira un anuncio corto y gana {n} monedas.", "Ver", "No, gracias"],
  pt: ["Pausa para anúncio", "Assista a um anúncio curto e ganhe {n} moedas.", "Assistir", "Não, obrigado"],
  de: ["Kurze Werbepause", "Sieh dir eine kurze Werbung an und erhalte {n} Münzen.", "Ansehen", "Nein, danke"],
  fr: ["Courte pause pub", "Regardez une courte publicité et gagnez {n} pièces.", "Regarder", "Non merci"],
  it: ["Breve pausa pubblicitaria", "Guarda un breve annuncio e ottieni {n} monete.", "Guarda", "No, grazie"],
  ru: ["Короткая рекламная пауза", "Посмотрите короткую рекламу и получите монеты: {n}.", "Смотреть", "Нет, спасибо"],
  ja: ["広告の時間", "短い広告を見ると{n}コインもらえます。", "見る", "見ない"],
  ko: ["잠깐 광고", "짧은 광고를 보고 {n}코인을 받으세요.", "보기", "괜찮아요"],
  "zh-CN": ["广告时间", "观看一段短广告即可获得 {n} 金币。", "观看", "不用了"],
  "zh-TW": ["廣告時間", "觀看一段短廣告即可獲得 {n} 金幣。", "觀看", "不用了"],
  ar: ["استراحة إعلانية قصيرة", "شاهد إعلانًا قصيرًا واحصل على {n} عملة.", "مشاهدة", "لا، شكرًا"],
  id: ["Jeda iklan singkat", "Tonton iklan singkat dan dapatkan {n} koin.", "Tonton", "Tidak, terima kasih"],
  vi: ["Nghỉ quảng cáo ngắn", "Xem một quảng cáo ngắn để nhận {n} xu.", "Xem", "Không, cảm ơn"],
  th: ["พักโฆษณาสั้น ๆ", "ดูโฆษณาสั้น ๆ แล้วรับ {n} เหรียญ", "ดู", "ไม่ล่ะ ขอบคุณ"],
  pl: ["Krótka przerwa na reklamę", "Obejrzyj krótką reklamę i zdobądź monety: {n}.", "Obejrzyj", "Nie, dziękuję"],
  hi: ["छोटा विज्ञापन ब्रेक", "एक छोटा विज्ञापन देखें और {n} सिक्के पाएँ।", "देखें", "नहीं, धन्यवाद"],
  bn: ["ছোট বিজ্ঞাপন বিরতি", "একটি ছোট বিজ্ঞাপন দেখে {n} কয়েন পান।", "দেখুন", "না, ধন্যবাদ"],
};

export function getAdIntroText(lang) {
  const [title, body, watch, skip] = TEXT[lang] || TEXT.en;
  return { title, body, watch, skip };
}
