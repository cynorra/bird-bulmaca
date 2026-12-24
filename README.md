# Bird Escape: Brain Puzzle Game

Capacitor 8 tabanlı Android bulmaca oyunu projesi (`com.cynora.birdspuzzle` · **Cynora**). Yerel makineyi yormamak için Android projesi oluşturma ve APK/AAB derlemeleri **GitHub Actions** üzerinde çalıştırılır.

## Özellikler (v0.2.0)

- **Paket adı**: `com.cynora.birdspuzzle`
- **Dil desteği**: İngilizce (`en`), Bengalce (`bn`), Hintçe (`hi`), **Türkçe (`tr`)** (cihaz diline göre otomatik seçim + Ayarlar'dan manuel değiştirme)
- **AdMob entegrasyonu** (`@capacitor-community/admob` v8 — şimdilik Google resmi test ID'leri):
  - **Banner**: Alt kısımda adaptive banner (UI & 3D görünüm `--ad-banner-h` ile otomatik kayar)
  - **Ödüllü Reklam (Rewarded)**:
    - Can bittiğinde **"Reklam izle (+1 Can)"** (bölüm başına 2 devam hakkı)
    - İpucu bittiğinde **"Reklam izle (+1 İpucu)"**
  - **Geçiş Reklamı (Interstitial)**: İlk 3 bölümden sonra, her 3 bölümde bir ve en az 90 sn bekleme süreli

## Yapı

- `www/` — Oyunun web kaynakları (`admob.js`, `ad-config.js`, HTML, JS, CSS, sesler, fontlar, ikonlar)
- `android_resources/` — Uygulama ikonları (`mipmap-*`), splash ekranları (`drawable*`) ve XML ayarları
- `capacitor.config.json` — Paket adı (`appId`), oyun adı (`appName`) ve Capacitor ayarları
- `app-meta.json` — SDK sürümleri, ekran yönü, stüdyo/gizlilik bilgileri ve **tüm AdMob ID'leri** (build sırasında hem `AndroidManifest.xml`'e hem `www/assets/ad-config.js`'e otomatik yazılır)
- `scripts/configure-android.mjs` — `npx cap add android` sonrası ikon, tema, manifest, izinler (`AD_ID`, `ACCESS_NETWORK_STATE`, `VIBRATE`), sürüm (`GITHUB_RUN_NUMBER`) ve opsiyonel imza/AdMob ayarlarını uygular
- `.github/workflows/android-build.yml` — Otomatik Debug APK ve Release AAB build hattı

## Gerçek AdMob ID'lerine Geçiş

`app-meta.json` içindeki şu alanları kendi AdMob kimliklerinizle değiştirip `admobTestMode: false` yapmanız yeterlidir:
- `admobAppId`
- `admobBannerId`
- `admobInterstitialId`
- `admobRewardedId`

## İmzalı Release AAB için GitHub Secrets

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
