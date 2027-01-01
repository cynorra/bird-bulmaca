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
  const iosDisplayName = "Bird Escape";
  plist = upsertPlistEntry(plist, "CFBundleDisplayName", `<string>${escapeXml(iosDisplayName)}</string>`);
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
  // Google and third-party buyers: https://developers.google.com/admob/ios/3p-skadnetworks (2026-01-30)
  const skAdNetworkIds = [
    "cstr6suwn9", "4fzdc2evr5", "2fnua5tdw4", "ydx93a7ass", "p78axxw29g",
    "v72qych5uu", "ludvb6z3bs", "cp8zw746q7", "3sh42y64q3", "c6k4g5qg8m",
    "s39g8k73mm", "wg4vff78zm", "3qy4746246", "f38h382jlk", "hs6bdukanm",
    "mlmmfzh3r3", "v4nxqhlyqp", "wzmmz9fp6w", "su67r6k2v3", "yclnxrl5pm",
    "t38b2kh725", "7ug5zh24hu", "gta9lk7p23", "vutu7akeur", "y5ghdn5j9k",
    "v9wttpbfk9", "n38lu8286q", "47vhws6wlr", "kbd757ywx3", "9t245vhmpl",
    "a2p9lx4jpn", "22mmun2rn5", "44jx6755aq", "k674qkevps", "4468km3ulz",
    "2u9pt9hc89", "8s468mfl3y", "klf5c3l5u5", "ppxm28t8ap", "kbmxgpxpgc",
    "uw77j35x4d", "578prtvx9j", "4dzt52r2t5", "tl55sbb4fm", "c3frkrj4fj",
    "e5fvkxwrpn", "8c4e2ghe7u", "3rd42ekr43", "97r2b46745", "3qcr597p9d",
  ];
  const skAdNetworkXml = skAdNetworkIds
    .map((id) => `\t\t<dict>\n\t\t\t<key>SKAdNetworkIdentifier</key>\n\t\t\t<string>${id}.skadnetwork</string>\n\t\t</dict>`)
    .join("\n");
  plist = upsertPlistEntry(plist, "SKAdNetworkItems", `<array>\n${skAdNetworkXml}\n\t</array>`);
  fs.writeFileSync(infoPlistPath, plist, "utf8");
  console.log("Updated Info.plist for", appName, versionName, `(${buildNumber})`);
}

// 1b. Write Apple PrivacyInfo.xcprivacy (App Store privacy manifest)
const privacyManifestPath = path.join(appDir, "PrivacyInfo.xcprivacy");
const privacyManifestXml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
\t<key>NSPrivacyTracking</key>
\t<false/>
\t<key>NSPrivacyTrackingDomains</key>
\t<array/>
\t<key>NSPrivacyCollectedDataTypes</key>
\t<array>
\t\t<dict>
\t\t\t<key>NSPrivacyCollectedDataType</key>
\t\t\t<string>NSPrivacyCollectedDataTypeDeviceID</string>
\t\t\t<key>NSPrivacyCollectedDataTypeLinked</key>
\t\t\t<false/>
\t\t\t<key>NSPrivacyCollectedDataTypeTracking</key>
\t\t\t<true/>
\t\t\t<key>NSPrivacyCollectedDataTypePurposes</key>
\t\t\t<array>
\t\t\t\t<string>NSPrivacyCollectedDataTypePurposeThirdPartyAdvertising</string>
\t\t\t</array>
\t\t</dict>
\t</array>
\t<key>NSPrivacyAccessedAPITypes</key>
\t<array>
\t\t<dict>
\t\t\t<key>NSPrivacyAccessedAPIType</key>
\t\t\t<string>NSPrivacyAccessedAPICategoryUserDefaults</string>
\t\t\t<key>NSPrivacyAccessedAPITypeReasons</key>
\t\t\t<array>
\t\t\t\t<string>CA92.1</string>
\t\t\t</array>
\t\t</dict>
\t</array>
</dict>
</plist>
`;
fs.writeFileSync(privacyManifestPath, privacyManifestXml, "utf8");
console.log("Wrote PrivacyInfo.xcprivacy");

// 2. Update project.pbxproj bundle ID, version & register PrivacyInfo.xcprivacy
if (fs.existsSync(pbxprojPath)) {
  let pbx = fs.readFileSync(pbxprojPath, "utf8");
  pbx = pbx.replace(/PRODUCT_BUNDLE_IDENTIFIER = [^;]+;/g, `PRODUCT_BUNDLE_IDENTIFIER = ${appId};`);
  pbx = pbx.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${versionName};`);
  pbx = pbx.replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${buildNumber};`);

  if (!pbx.includes("PrivacyInfo.xcprivacy")) {
    const fileRefId = "C70000000000000000000001";
    const buildFileId = "C70000000000000000000002";
    pbx = pbx.replace(
      "/* Begin PBXBuildFile section */",
      `/* Begin PBXBuildFile section */\n\t\t${buildFileId} /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = ${fileRefId} /* PrivacyInfo.xcprivacy */; };`
    );
    pbx = pbx.replace(
      "/* Begin PBXFileReference section */",
      `/* Begin PBXFileReference section */\n\t\t${fileRefId} /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };`
    );
    pbx = pbx.replace(
      /(\/\* App \*\/ = \{\s*isa = PBXGroup;\s*children = \()/,
      `$1\n\t\t\t\t${fileRefId} /* PrivacyInfo.xcprivacy */,`
    );
    pbx = pbx.replace(
      /(\/\* Resources \*\/ = \{\s*isa = PBXResourcesBuildPhase;[\s\S]*?files = \()/,
      `$1\n\t\t\t\t${buildFileId} /* PrivacyInfo.xcprivacy in Resources */,`
    );
    console.log("Registered PrivacyInfo.xcprivacy in project.pbxproj");
  }

  fs.writeFileSync(pbxprojPath, pbx, "utf8");
  console.log("Updated project.pbxproj for", appId);
}

// 3. Copy 1024x1024 opaque app icon into AppIcon.appiconset
const iconSrc = path.join(root, "ios_resources", "AppIcon-1024.png");
const appIconDir = path.join(appDir, "Assets.xcassets", "AppIcon.appiconset");
if (fs.existsSync(iconSrc) && fs.existsSync(appIconDir)) {
  const dstIcon = path.join(appIconDir, "AppIcon-512@2x.png");
  fs.copyFileSync(iconSrc, dstIcon);
  console.log("Copied 1024x1024 AppIcon-512@2x.png");
}
