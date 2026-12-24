import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const capConfig = JSON.parse(fs.readFileSync(path.join(root, "capacitor.config.json"), "utf8"));
const appMeta = JSON.parse(fs.readFileSync(path.join(root, "app-meta.json"), "utf8"));

const appId = capConfig.appId;
const appName = capConfig.appName;
const versionName = pkg.version;
const buildNumber = String(
  Math.max(1, Number.parseInt(process.env.VERSION_CODE || process.env.GITHUB_RUN_NUMBER || "1", 10) || 1)
);

const iosDir = path.join(root, "ios");
const appDir = path.join(iosDir, "App", "App");
const infoPlistPath = path.join(appDir, "Info.plist");
const pbxprojPath = path.join(iosDir, "App", "App.xcodeproj", "project.pbxproj");

if (!fs.existsSync(iosDir)) {
  console.error("Error: ios/ directory not found. Run 'npx cap add ios' first.");
  process.exit(1);
}

// 0. Sync AdMob config into www/assets/ad-config.js from app-meta.json
const adConfigPath = path.join(root, "www", "assets", "ad-config.js");
if (fs.existsSync(path.dirname(adConfigPath))) {
  const adConfigContent = `// Auto-synced from app-meta.json
export const AD_CONFIG = {
  appId: ${JSON.stringify(appMeta.admobAppId || "")},
  bannerId: ${JSON.stringify(appMeta.admobBannerId || "")},
  interstitialId: ${JSON.stringify(appMeta.admobInterstitialId || "")},
  rewardedId: ${JSON.stringify(appMeta.admobRewardedId || "")},
  iosBannerId: ${JSON.stringify(appMeta.iosAdmobBannerId || "")},
  iosInterstitialId: ${JSON.stringify(appMeta.iosAdmobInterstitialId || "")},
  iosRewardedId: ${JSON.stringify(appMeta.iosAdmobRewardedId || "")},
  isTesting: ${Boolean(appMeta.admobTestMode)},
  interstitialMinLevels: 3,
  interstitialEveryLevels: 3,
  interstitialCooldownMs: 90000,
  maxRevivesPerLevel: 2
};
`;
  fs.writeFileSync(adConfigPath, adConfigContent, "utf8");
}

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function upsertPlistEntry(xml, key, valueXml) {
  const keyTag = `<key>${key}</key>`;
  const re = new RegExp(
    `\\s*<key>${key}</key>\\s*(?:<string>[\\s\\S]*?</string>|<true/>|<false/>|<array>[\\s\\S]*?</array>)`,
    "m"
  );
  if (re.test(xml)) {
    return xml.replace(re, `\n\t${keyTag}\n\t${valueXml}`);
  }
  return xml.replace(/<\/dict>\s*<\/plist>/, `\t${keyTag}\n\t${valueXml}\n</dict>\n</plist>`);
}

// 1. Update Info.plist (AdMob GADApplicationIdentifier, ATT, encryption flag, portrait, version)
if (fs.existsSync(infoPlistPath)) {
  let plist = fs.readFileSync(infoPlistPath, "utf8");
  const iosAdmobAppId = appMeta.iosAdmobAppId || "ca-app-pub-3940256099942544~1458002511";
  plist = upsertPlistEntry(plist, "CFBundleDisplayName", `<string>${escapeXml(appName)}</string>`);
  plist = upsertPlistEntry(plist, "CFBundleShortVersionString", `<string>${escapeXml(versionName)}</string>`);
  plist = upsertPlistEntry(plist, "CFBundleVersion", `<string>${escapeXml(buildNumber)}</string>`);
  plist = upsertPlistEntry(plist, "GADApplicationIdentifier", `<string>${escapeXml(iosAdmobAppId)}</string>`);
  plist = upsertPlistEntry(
    plist,
    "NSUserTrackingUsageDescription",
    `<string>This identifier will be used to deliver personalized ads to you.</string>`
  );
  plist = upsertPlistEntry(plist, "ITSAppUsesNonExemptEncryption", `<false/>`);
  plist = upsertPlistEntry(plist, "UIRequiresFullScreen", `<true/>`);
  plist = upsertPlistEntry(
    plist,
    "UISupportedInterfaceOrientations",
    `<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>`
  );
  fs.writeFileSync(infoPlistPath, plist, "utf8");
  console.log("Updated Info.plist for", appName, versionName, `(${buildNumber})`);
}

// 2. Update project.pbxproj bundle ID & version
if (fs.existsSync(pbxprojPath)) {
  let pbx = fs.readFileSync(pbxprojPath, "utf8");
  pbx = pbx.replace(/PRODUCT_BUNDLE_IDENTIFIER = [^;]+;/g, `PRODUCT_BUNDLE_IDENTIFIER = ${appId};`);
  pbx = pbx.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${versionName};`);
  pbx = pbx.replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${buildNumber};`);
  fs.writeFileSync(pbxprojPath, pbx, "utf8");
  console.log("Updated project.pbxproj for", appId);
}

// 3. Copy app icon into AppIcon.appiconset if available
const iconSrc = path.join(root, "android_resources", "mipmap-xxxhdpi", "ic_launcher.png");
const appIconDir = path.join(appDir, "Assets.xcassets", "AppIcon.appiconset");
if (fs.existsSync(iconSrc) && fs.existsSync(appIconDir)) {
  const dstIcon = path.join(appIconDir, "AppIcon-512@2x.png");
  fs.copyFileSync(iconSrc, dstIcon);
  console.log("Copied AppIcon-512@2x.png");
}
