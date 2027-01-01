import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const capConfig = JSON.parse(fs.readFileSync(path.join(root, "capacitor.config.json"), "utf8"));
const appMeta = JSON.parse(fs.readFileSync(path.join(root, "app-meta.json"), "utf8"));

const appId = capConfig.appId;
const appName = capConfig.appName;
const versionName = pkg.version;
const versionCode = Math.max(1, Number.parseInt(process.env.VERSION_CODE || process.env.GITHUB_RUN_NUMBER || "1", 10) || 1);

const androidDir = path.join(root, "android");
const appDir = path.join(androidDir, "app");
const resDst = path.join(appDir, "src", "main", "res");
const resSrc = path.join(root, "android_resources");

if (!fs.existsSync(androidDir)) {
  console.error("Error: android/ directory not found. Run 'npx cap add android' first.");
  process.exit(1);
}

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "\\'");
}

function copyDirRecursive(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

// 0. Sync AdMob config into www/assets/ad-config.js from app-meta.json
const adConfigPath = path.join(root, "www", "assets", "ad-config.js");
if (fs.existsSync(path.dirname(adConfigPath))) {
  const adConfigContent = `// Auto-synced from app-meta.json by scripts/configure-android.mjs
export const AD_CONFIG = {
  appId: ${JSON.stringify(appMeta.admobAppId || "")},
  bannerId: ${JSON.stringify(appMeta.admobBannerId || "")},
  interstitialId: ${JSON.stringify(appMeta.admobInterstitialId || "")},
  rewardedId: ${JSON.stringify(appMeta.admobRewardedId || "")},
  interstitialType: ${JSON.stringify(appMeta.interstitialType || "rewarded_interstitial")},
  iosBannerId: ${JSON.stringify(appMeta.iosAdmobBannerId || "")},
  iosInterstitialId: ${JSON.stringify(appMeta.iosAdmobInterstitialId || "")},
  iosRewardedId: ${JSON.stringify(appMeta.iosAdmobRewardedId || "")},
  iosInterstitialType: ${JSON.stringify(appMeta.iosInterstitialType || "interstitial")},
  isTesting: ${Boolean(appMeta.admobTestMode)},
  interstitialMinLevels: 2,
  interstitialEveryLevels: 2,
  interstitialCooldownMs: 60000,
  maxRevivesPerLevel: 2
};
`;
  fs.writeFileSync(adConfigPath, adConfigContent, "utf8");
}

// 1. Copy mipmap-* icons and drawable* splash screens & xml configs
if (fs.existsSync(resSrc)) {
  for (const entry of fs.readdirSync(resSrc, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const srcFolder = path.join(resSrc, entry.name);
    if (entry.name.startsWith("mipmap-")) {
      // Clear default Capacitor mipmaps to avoid duplicate/conflicting files
      const dstFolder = path.join(resDst, entry.name);
      fs.rmSync(dstFolder, { recursive: true, force: true });
      copyDirRecursive(srcFolder, dstFolder);
    } else if (entry.name.startsWith("drawable")) {
      const cleanName = entry.name.replace(/-v\d+$/, "");
      copyDirRecursive(srcFolder, path.join(resDst, cleanName));
    } else if (entry.name === "xml") {
      fs.mkdirSync(path.join(resDst, "xml"), { recursive: true });
      for (const file of fs.readdirSync(srcFolder)) {
        if (file === "config.xml") continue; // managed by Capacitor
        fs.copyFileSync(path.join(srcFolder, file), path.join(resDst, "xml", file));
      }
    }
  }
}

// 2. Write clean values/strings.xml, values/colors.xml, values/styles.xml
const valuesDir = path.join(resDst, "values");
fs.mkdirSync(valuesDir, { recursive: true });
// Remove Capacitor template's duplicate ic_launcher_background.xml
fs.rmSync(path.join(valuesDir, "ic_launcher_background.xml"), { force: true });

const stringsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">${escapeXml(appName)}</string>
    <string name="title_activity_main">${escapeXml(appName)}</string>
    <string name="package_name">${escapeXml(appId)}</string>
    <string name="custom_url_scheme">${escapeXml(appId)}</string>
</resources>
`;
fs.writeFileSync(path.join(valuesDir, "strings.xml"), stringsXml, "utf8");

const colorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#3F51B5</color>
    <color name="colorPrimaryDark">#303F9F</color>
    <color name="colorAccent">#FF4081</color>
    <color name="ic_launcher_background">#FEF9EA</color>
    <color name="splash_background">#FEF9EA</color>
    <color name="system_bar_background">#FEF9EA</color>
</resources>
`;
fs.writeFileSync(path.join(valuesDir, "colors.xml"), colorsXml, "utf8");

const stylesXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:background">@null</item>
        <item name="android:windowBackground">@color/system_bar_background</item>
        <item name="android:statusBarColor">@color/system_bar_background</item>
        <item name="android:navigationBarColor">@color/system_bar_background</item>
    </style>

    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:background">@drawable/splash</item>
        <item name="windowSplashScreenBackground">@color/splash_background</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>
</resources>
`;
fs.writeFileSync(path.join(valuesDir, "styles.xml"), stylesXml, "utf8");

// 3. Update android/variables.gradle SDK versions
const variablesGradlePath = path.join(androidDir, "variables.gradle");
if (fs.existsSync(variablesGradlePath)) {
  let vars = fs.readFileSync(variablesGradlePath, "utf8");
  vars = vars
    .replace(/minSdkVersion\s*=\s*\d+/, `minSdkVersion = ${appMeta.minSdkVersion || 24}`)
    .replace(/compileSdkVersion\s*=\s*\d+/, `compileSdkVersion = ${appMeta.compileSdkVersion || 36}`)
    .replace(/targetSdkVersion\s*=\s*\d+/, `targetSdkVersion = ${appMeta.targetSdkVersion || 36}`);
  fs.writeFileSync(variablesGradlePath, vars, "utf8");
}

// 4. Update android/app/build.gradle namespace, applicationId, versionCode, versionName & optional release signing
const appGradlePath = path.join(appDir, "build.gradle");
if (fs.existsSync(appGradlePath)) {
  let gradle = fs.readFileSync(appGradlePath, "utf8");
  gradle = gradle
    .replace(/namespace\s*=\s*["'][^"']+["']/, `namespace = "${appId}"`)
    .replace(/namespace\s+["'][^"']+["']/, `namespace "${appId}"`)
    .replace(/applicationId\s+["'][^"']+["']/, `applicationId "${appId}"`)
    .replace(/versionCode\s+\d+/, `versionCode ${versionCode}`)
    .replace(/versionName\s+["'][^"']+["']/, `versionName "${versionName}"`);

  if (!gradle.includes("ANDROID_KEYSTORE_PATH") && process.env.ANDROID_KEYSTORE_PATH) {
    const signingBlock = `
    signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
`;
    gradle = gradle.replace(
      /(buildTypes\s*\{\s*release\s*\{)/,
      `$1\n            signingConfig signingConfigs.release`,
    );
    gradle = gradle.replace(/buildTypes\s*\{/, `${signingBlock}\n    buildTypes {`);
  }

  fs.writeFileSync(appGradlePath, gradle, "utf8");
}

// 5. Update AndroidManifest.xml
const manifestPath = path.join(appDir, "src", "main", "AndroidManifest.xml");
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, "utf8");

  // Ensure required permissions (VIBRATE, ACCESS_NETWORK_STATE, AD_ID, POST_NOTIFICATIONS)
  for (const perm of [
    "android.permission.VIBRATE",
    "android.permission.ACCESS_NETWORK_STATE",
    "android.permission.POST_NOTIFICATIONS",
    "com.google.android.gms.permission.AD_ID",
  ]) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace(
        "</manifest>",
        `    <uses-permission android:name="${perm}" />\n</manifest>`,
      );
    }
  }

  // The notifications plugin declares SCHEDULE_EXACT_ALARM; daily reminders do not use it.
  if (!manifest.includes("android.permission.SCHEDULE_EXACT_ALARM")) {
    if (!manifest.includes("xmlns:tools=")) {
      manifest = manifest.replace("<manifest", '<manifest xmlns:tools="http://schemas.android.com/tools"');
    }
    manifest = manifest.replace(
      "</manifest>",
      `    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n</manifest>`,
    );
  }

  // Ensure <application> attributes
  const appAttrs = [
    ["android:appCategory", "game"],
    ["android:usesCleartextTraffic", "false"],
    ["android:networkSecurityConfig", "@xml/network_security_config"],
    ["android:fullBackupContent", "@xml/backup_rules"],
    ["android:dataExtractionRules", "@xml/data_extraction_rules"],
  ];
  manifest = manifest.replace(/<application\b([^>]*)>/, (full, attrs) => {
    let updated = attrs;
    for (const [key, val] of appAttrs) {
      const re = new RegExp(`${key}="[^"]*"`);
      if (re.test(updated)) {
        updated = updated.replace(re, `${key}="${val}"`);
      } else {
        updated += `\n        ${key}="${val}"`;
      }
    }
    return `<application${updated}>`;
  });

  // Ensure portrait orientation on MainActivity
  manifest = manifest.replace(/<activity\b([^>]*MainActivity[^>]*)>/s, (full, attrs) => {
    const orientation = appMeta.screenOrientation || "portrait";
    if (/android:screenOrientation="[^"]*"/.test(attrs)) {
      return full.replace(/android:screenOrientation="[^"]*"/, `android:screenOrientation="${orientation}"`);
    }
    return `<activity${attrs}\n            android:screenOrientation="${orientation}">`;
  });

  // Inject AdMob App ID if configured
  if (appMeta.admobAppId && appMeta.admobAppId.trim()) {
    const admobMeta = `        <meta-data\n            android:name="com.google.android.gms.ads.APPLICATION_ID"\n            android:value="${escapeXml(appMeta.admobAppId.trim())}" />`;
    if (manifest.includes("com.google.android.gms.ads.APPLICATION_ID")) {
      manifest = manifest.replace(
        /<meta-data\s+android:name="com\.google\.android\.gms\.ads\.APPLICATION_ID"\s+android:value="[^"]*"\s*\/>/s,
        admobMeta.trim(),
      );
    } else {
      manifest = manifest.replace("</application>", `${admobMeta}\n    </application>`);
    }
  }

  fs.writeFileSync(manifestPath, manifest, "utf8");
}

console.log(`Configured Android project: appId=${appId}, appName="${appName}", versionName=${versionName}, versionCode=${versionCode}`);
