# Bird Bulmaca (Pakhi Phurr)

Capacitor 8 tabanlı Android bulmaca oyunu projesi. Yerel makineyi yormamak için Android projesi oluşturma ve APK/AAB derlemeleri **GitHub Actions** üzerinde çalıştırılır.

## Yapı

- `www/` — Oyunun web kaynakları (HTML, JS, CSS, sesler, fontlar, ikonlar)
- `android_resources/` — Uygulama ikonları (`mipmap-*`), splash ekranları (`drawable*`) ve XML ayarları
- `capacitor.config.json` — Paket adı (`appId`), oyun adı (`appName`) ve Capacitor ayarları
- `app-meta.json` — SDK sürümleri, ekran yönü, stüdyo/gizlilik bilgileri ve AdMob App ID
- `scripts/configure-android.mjs` — `npx cap add android` sonrası ikon, tema, manifest, sürüm (`GITHUB_RUN_NUMBER`) ve opsiyonel imza/AdMob ayarlarını uygular
- `.github/workflows/android-build.yml` — Otomatik Debug APK ve Release AAB build hattı

## Paket Adı / AdMob / İmzalı Release

1. **Paket adı ve oyun adı**: `capacitor.config.json` içindeki `appId` ve `appName` alanlarını güncelleyin.
2. **Sürüm (`versionName`)**: `package.json` içindeki `version` alanını artırın (`versionCode` GitHub Actions tarafından `GITHUB_RUN_NUMBER` ile otomatik artırılır).
3. **AdMob App ID**: `app-meta.json` içindeki `admobAppId` alanına ekleyin (`configure-android.mjs` otomatik olarak `AndroidManifest.xml`'e yazar).
4. **İmzalı Release AAB için GitHub Secrets**:
   - `ANDROID_KEYSTORE_BASE64`
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS`
   - `ANDROID_KEY_PASSWORD`
