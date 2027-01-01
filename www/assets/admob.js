import { AD_CONFIG } from "./ad-config.js";

const BannerAdSize = {
  ADAPTIVE_BANNER: "ADAPTIVE_BANNER",
  BANNER: "BANNER",
};

const BannerAdPosition = {
  BOTTOM_CENTER: "BOTTOM_CENTER",
};

const BannerEvents = {
  SizeChanged: "bannerAdSizeChanged",
  FailedToLoad: "bannerAdFailedToLoad",
};

const InterstitialEvents = {
  Loaded: "interstitialAdLoaded",
  FailedToLoad: "interstitialAdFailedToLoad",
  Showed: "interstitialAdShowed",
  FailedToShow: "interstitialAdFailedToShow",
  Dismissed: "interstitialAdDismissed",
};

const RewardEvents = {
  Loaded: "onRewardedVideoAdLoaded",
  FailedToLoad: "onRewardedVideoAdFailedToLoad",
  Showed: "onRewardedVideoAdShowed",
  FailedToShow: "onRewardedVideoAdFailedToShow",
  Rewarded: "onRewardedVideoAdReward",
  Dismissed: "onRewardedVideoAdDismissed",
};

const RewardInterstitialEvents = {
  Loaded: "onRewardedInterstitialAdLoaded",
  FailedToLoad: "onRewardedInterstitialAdFailedToLoad",
  Showed: "onRewardedInterstitialAdShowed",
  FailedToShow: "onRewardedInterstitialAdFailedToShow",
  Rewarded: "onRewardedInterstitialAdReward",
  Dismissed: "onRewardedInterstitialAdDismissed",
};

let plugin = null;
let initialized = false;
let initPromise = null;
let bannerShown = false;
let bannerLoading = false;
let interstitialReady = false;
let interstitialLoading = false;
let rewardedReady = false;
let rewardedLoading = false;
let rewardAdInFlight = false;
let interstitialInFlight = false;
let levelsCompletedSinceAd = 0;
let lastInterstitialAt = 0;
let lastRewardedAt = 0;
let listenersBound = false;
let privacyOptionsRequired = false;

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

function getPlatform() {
  try {
    const cap = getCapacitor();
    return typeof cap?.getPlatform === "function" ? cap.getPlatform() : "web";
  } catch {
    return "web";
  }
}

function getAdId(kind) {
  const isIos = getPlatform() === "ios";
  if (kind === "banner") return (isIos ? AD_CONFIG.iosBannerId : AD_CONFIG.bannerId) || AD_CONFIG.bannerId || "";
  if (kind === "interstitial") return (isIos ? AD_CONFIG.iosInterstitialId : AD_CONFIG.interstitialId) || AD_CONFIG.interstitialId || "";
  if (kind === "rewarded") return (isIos ? AD_CONFIG.iosRewardedId : AD_CONFIG.rewardedId) || AD_CONFIG.rewardedId || "";
  return "";
}

function isRewardedInterstitial() {
  const isIos = getPlatform() === "ios";
  const t = isIos ? AD_CONFIG.iosInterstitialType : AD_CONFIG.interstitialType;
  return t === "rewarded_interstitial";
}

function isTestingMode() {
  return Boolean(AD_CONFIG.isTesting);
}

function getAdMobPlugin() {
  if (plugin) return plugin;
  const cap = getCapacitor();
  if (!cap || typeof cap.registerPlugin !== "function") return null;
  try {
    plugin = cap.registerPlugin("AdMob");
    return plugin;
  } catch {
    return null;
  }
}

function setBannerHeight(px) {
  const safePx = Math.max(0, Math.round(Number(px) || 0));
  document.documentElement.style.setProperty("--ad-banner-h", `${safePx}px`);
}

async function bindListeners(admob) {
  if (listenersBound) return;
  listenersBound = true;
  try {
    await admob.addListener(BannerEvents.SizeChanged, (info) => {
      if (info && typeof info.height === "number") {
        setBannerHeight(info.height);
      }
    });
    await admob.addListener(BannerEvents.FailedToLoad, () => {
      bannerShown = false;
      setBannerHeight(0);
    });
    await admob.addListener(InterstitialEvents.Loaded, () => {
      interstitialReady = true;
      interstitialLoading = false;
    });
    await admob.addListener(InterstitialEvents.FailedToLoad, () => {
      interstitialReady = false;
      interstitialLoading = false;
    });
    await admob.addListener(RewardInterstitialEvents.Loaded, () => {
      interstitialReady = true;
      interstitialLoading = false;
    });
    await admob.addListener(RewardInterstitialEvents.FailedToLoad, () => {
      interstitialReady = false;
      interstitialLoading = false;
    });
    await admob.addListener(RewardEvents.Loaded, () => {
      rewardedReady = true;
      rewardedLoading = false;
    });
    await admob.addListener(RewardEvents.FailedToLoad, () => {
      rewardedReady = false;
      rewardedLoading = false;
    });
  } catch (err) {
    console.warn("[AdMob] listener setup warning:", err);
  }
}

async function prepareInterstitial() {
  const adId = getAdId("interstitial");
  if (!isNative() || !initialized || !adId) return false;
  if (interstitialReady) return true;
  if (interstitialLoading) return false;
  const admob = getAdMobPlugin();
  if (!admob) return false;
  interstitialLoading = true;
  try {
    if (isRewardedInterstitial() && typeof admob.prepareRewardInterstitialAd === "function") {
      await admob.prepareRewardInterstitialAd({
        adId,
        isTesting: isTestingMode(),
      });
    } else {
      await admob.prepareInterstitial({
        adId,
        isTesting: isTestingMode(),
      });
    }
    interstitialReady = true;
    interstitialLoading = false;
    return true;
  } catch (err) {
    interstitialReady = false;
    interstitialLoading = false;
    console.warn("[AdMob] prepareInterstitial failed:", err);
    return false;
  }
}

async function prepareRewarded() {
  const adId = getAdId("rewarded");
  if (!isNative() || !initialized || !adId) return false;
  if (rewardedReady) return true;
  if (rewardedLoading) return false;
  const admob = getAdMobPlugin();
  if (!admob) return false;
  rewardedLoading = true;
  try {
    await admob.prepareRewardVideoAd({
      adId,
      isTesting: isTestingMode(),
    });
    rewardedReady = true;
    rewardedLoading = false;
    return true;
  } catch (err) {
    rewardedReady = false;
    rewardedLoading = false;
    console.warn("[AdMob] prepareRewardVideoAd failed:", err);
    return false;
  }
}

export async function showBanner() {
  const adId = getAdId("banner");
  if (!isNative() || !initialized || bannerShown || bannerLoading || !adId) return;
  const admob = getAdMobPlugin();
  if (!admob) return;
  bannerLoading = true;
  try {
    await admob.showBanner({
      adId,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: isTestingMode(),
    });
    bannerShown = true;
  } catch (err) {
    bannerShown = false;
    setBannerHeight(0);
    console.warn("[AdMob] showBanner failed:", err);
  } finally {
    bannerLoading = false;
  }
}

export async function hideBanner() {
  if (!isNative() || !bannerShown) return;
  const admob = getAdMobPlugin();
  if (!admob) return;
  try {
    await admob.hideBanner();
  } catch {}
  bannerShown = false;
  setBannerHeight(0);
}

export async function initAds() {
  if (!isNative()) return false;
  if (initialized) return true;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const admob = getAdMobPlugin();
    if (!admob) return false;
    try {
      if (getPlatform() === "ios" && typeof admob.trackingAuthorizationStatus === "function") {
        const att = await admob.trackingAuthorizationStatus();
        if (att?.status === "notDetermined" && typeof admob.requestTrackingAuthorization === "function") {
          await admob.requestTrackingAuthorization();
        }
      }
    } catch (err) {
      console.warn("[AdMob] ATT check skipped:", err);
    }
    try {
      await admob.initialize({
        initializeForTesting: isTestingMode(),
      });
    } catch (err) {
      console.warn("[AdMob] initialize warning:", err);
    }

    try {
      if (typeof admob.requestConsentInfo === "function") {
        const consent = await admob.requestConsentInfo();
        privacyOptionsRequired = consent?.privacyOptionsRequirementStatus === "REQUIRED";
        if (consent?.isConsentFormAvailable && consent?.status === "REQUIRED") {
          const updated = await admob.showConsentForm();
          if (updated?.privacyOptionsRequirementStatus) {
            privacyOptionsRequired = updated.privacyOptionsRequirementStatus === "REQUIRED";
          }
        }
      }
    } catch (err) {
      console.warn("[AdMob] consent check skipped:", err);
    }

    initialized = true;
    await bindListeners(admob);
    showBanner().catch(() => {});
    prepareRewarded().catch(() => {});
    prepareInterstitial().catch(() => {});
    return true;
  })();

  return initPromise;
}

export function isPrivacyOptionsRequired() {
  return isNative() && privacyOptionsRequired;
}

export async function showAdPrivacyOptions() {
  if (!isNative()) return false;
  const admob = getAdMobPlugin();
  if (!admob) return false;
  try {
    if (typeof admob.showPrivacyOptionsForm === "function") {
      await admob.showPrivacyOptionsForm();
      return true;
    }
    if (typeof admob.showConsentForm === "function") {
      await admob.showConsentForm();
      return true;
    }
  } catch (err) {
    console.warn("[AdMob] showPrivacyOptionsForm error:", err);
  }
  return false;
}

export function isAdsSupported() {
  return isNative() && Boolean(getAdId("rewarded"));
}

export function isRewardedReady() {
  return isNative() && rewardedReady;
}

export function getMaxRevivesPerLevel() {
  return AD_CONFIG.maxRevivesPerLevel ?? 2;
}

/**
 * Show a rewarded video ad.
 * Resolves to { status: "rewarded" | "cancelled" | "unavailable" | "error" }.
 */
export async function showRewardedAd(hooks = {}) {
  if (!isNative()) return { status: "unavailable" };
  if (rewardAdInFlight) return { status: "busy" };
  rewardAdInFlight = true;

  await initAds();
  const admob = getAdMobPlugin();
  if (!admob) {
    rewardAdInFlight = false;
    return { status: "unavailable" };
  }

  if (!rewardedReady) {
    const ok = await prepareRewarded();
    if (!ok) {
      rewardAdInFlight = false;
      return { status: "unavailable" };
    }
  }

  let rewarded = false;
  let settled = false;
  let rewardSub = null;
  let dismissSub = null;
  let failSub = null;
  let timer = null;
  let dismissDelay = null;

  const wasBannerShown = bannerShown;
  if (wasBannerShown) {
    await hideBanner();
  }

  const cleanup = async () => {
    if (timer) clearTimeout(timer);
    if (dismissDelay) clearTimeout(dismissDelay);
    try { await rewardSub?.remove?.(); } catch {}
    try { await dismissSub?.remove?.(); } catch {}
    try { await failSub?.remove?.(); } catch {}
    try { hooks.onResume?.(); } catch {}
    if (rewarded) lastRewardedAt = Date.now();
    rewardedReady = false;
    rewardAdInFlight = false;
    if (wasBannerShown) {
      setTimeout(() => { showBanner().catch(() => {}); }, 400);
    }
    setTimeout(() => { prepareRewarded().catch(() => {}); }, 600);
  };

  return new Promise(async (resolve) => {
    const finish = async (status) => {
      if (settled) return;
      settled = true;
      await cleanup();
      resolve({ status });
    };

    try {
      rewardSub = await admob.addListener(RewardEvents.Rewarded, () => {
        rewarded = true;
      });
      dismissSub = await admob.addListener(RewardEvents.Dismissed, () => {
        if (dismissDelay) clearTimeout(dismissDelay);
        dismissDelay = setTimeout(() => {
          finish(rewarded ? "rewarded" : "cancelled");
        }, 150);
      });
      failSub = await admob.addListener(RewardEvents.FailedToShow, () => {
        finish("error");
      });

      timer = setTimeout(() => finish(rewarded ? "rewarded" : "error"), 90000);

      try { hooks.onPause?.(); } catch {}
      const result = await admob.showRewardVideoAd();
      if (result && typeof result.amount === "number" && result.amount > 0) {
        rewarded = true;
      }
      setTimeout(() => {
        if (!settled) finish(rewarded ? "rewarded" : "cancelled");
      }, 1500);
    } catch (err) {
      console.warn("[AdMob] showRewardVideoAd error:", err);
      finish("error");
    }
  });
}

/**
 * Call after a level/board is completed to decide whether to show an interstitial ad.
 */
export async function recordLevelCompleteAndMaybeShowAd(totalWins, hooks = {}) {
  if (!isNative() || interstitialInFlight || rewardAdInFlight) return false;
  levelsCompletedSinceAd += 1;

  if (totalWins < (AD_CONFIG.interstitialMinLevels ?? 3)) return false;
  if (levelsCompletedSinceAd < (AD_CONFIG.interstitialEveryLevels ?? 3)) return false;
  const now = Date.now();
  if (now - lastRewardedAt < 45000) return false;
  if (now - lastInterstitialAt < (AD_CONFIG.interstitialCooldownMs ?? 90000)) return false;

  await initAds();
  const admob = getAdMobPlugin();
  if (!admob || interstitialInFlight) return false;

  if (!interstitialReady) {
    prepareInterstitial().catch(() => {});
    return false;
  }

  const useRewardedInt = isRewardedInterstitial() && typeof admob.showRewardInterstitialAd === "function";
  // AdMob policy: a rewarded interstitial needs an intro screen that names the reward and lets the player skip.
  if (useRewardedInt && typeof hooks.confirm !== "function") return false;

  interstitialInFlight = true;
  if (useRewardedInt) {
    let accepted = false;
    try { accepted = await hooks.confirm(); } catch {}
    if (!accepted) {
      // Skipping counts as this break's ad, so the player is not asked again on the next level.
      levelsCompletedSinceAd = 0;
      lastInterstitialAt = Date.now();
      interstitialInFlight = false;
      return false;
    }
  }

  let settled = false;
  let earned = false;
  let rewardSub = null;
  let dismissDelay = null;
  let dismissSub = null;
  let failSub = null;
  let timer = null;
  const wasBannerShown = bannerShown;
  if (wasBannerShown) {
    await hideBanner();
  }

  const cleanup = async () => {
    if (timer) clearTimeout(timer);
    if (dismissDelay) clearTimeout(dismissDelay);
    try { await rewardSub?.remove?.(); } catch {}
    try { await dismissSub?.remove?.(); } catch {}
    try { await failSub?.remove?.(); } catch {}
    try { hooks.onResume?.(); } catch {}
    if (earned) {
      try { hooks.onReward?.(); } catch {}
    }
    interstitialReady = false;
    interstitialInFlight = false;
    if (wasBannerShown) {
      setTimeout(() => { showBanner().catch(() => {}); }, 400);
    }
    setTimeout(() => { prepareInterstitial().catch(() => {}); }, 800);
  };

  return new Promise(async (resolve) => {
    const finish = async (shown) => {
      if (settled) return;
      settled = true;
      await cleanup();
      resolve(shown);
    };

    try {
      const ev = useRewardedInt ? RewardInterstitialEvents : InterstitialEvents;
      if (useRewardedInt) {
        rewardSub = await admob.addListener(ev.Rewarded, () => {
          earned = true;
        });
      }
      // The reward event can arrive just after the dismiss event.
      dismissSub = await admob.addListener(ev.Dismissed, () => {
        dismissDelay = setTimeout(() => finish(true), 150);
      });
      failSub = await admob.addListener(ev.FailedToShow, () => finish(false));
      timer = setTimeout(() => finish(false), 90000);

      try { hooks.onPause?.(); } catch {}
      if (useRewardedInt) {
        const result = await admob.showRewardInterstitialAd();
        if (result && typeof result.amount === "number" && result.amount > 0) {
          earned = true;
        }
      } else {
        await admob.showInterstitial();
      }
      levelsCompletedSinceAd = 0;
      lastInterstitialAt = Date.now();
    } catch (err) {
      console.warn("[AdMob] showInterstitial error:", err);
      finish(false);
    }
  });
}
