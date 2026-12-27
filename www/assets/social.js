// iOS has no App Store id yet and must not point people to another store, so it shares no link.
const STORE_URL = globalThis.Capacitor?.getPlatform?.() === "ios"
  ? ""
  : "https://play.google.com/store/apps/details?id=com.cynora.birdspuzzle";
const REFERRAL_REWARD_COINS = 50;
const REFERRAL_REWARD_HINTS = 1;
const SHARE_BONUS_COINS = 25;
const MAX_SHARE_BONUSES = 5;

let sharePlugin = null;
let shareInFlight = false;
let redeemInFlight = false;

function getCapacitor() {
  return typeof globalThis !== "undefined" ? globalThis.Capacitor : null;
}

function getSharePlugin() {
  if (sharePlugin) return sharePlugin;
  const cap = getCapacitor();
  if (!cap || typeof cap.registerPlugin !== "function") return null;
  try {
    sharePlugin = cap.registerPlugin("Share");
    return sharePlugin;
  } catch {
    return null;
  }
}

export function generateReferralCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "BIRD-";
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function ensureReferralState(save, persistFn) {
  if (!save) return { myCode: "BIRD-CYNORA", redeemedCode: "", shareCount: 0, lastShareDate: "" };
  if (!save.referral || typeof save.referral !== "object") {
    save.referral = {
      myCode: generateReferralCode(),
      redeemedCode: "",
      shareCount: 0,
      lastShareDate: "",
    };
    persistFn?.();
  } else if (!/^BIRD-[A-Z0-9]{6}$/.test(save.referral.myCode || "")) {
    save.referral.myCode = generateReferralCode();
    persistFn?.();
  }
  return save.referral;
}

export function calculatePlayerStats(save) {
  const starsArr = save?.birds?.stars || [];
  const totalStars = starsArr.reduce((acc, s) => acc + (Number(s) || 0), 0);
  const wins = Number(save?.stats?.wins || 0);
  const unlocked = Number(save?.birds?.unlocked || 1);
  const skyCleared = Number(save?.birds?.sky?.cleared || 0);
  const dailyBest = Number(save?.birds?.daily?.best || 0);
  const score = totalStars * 100 + wins * 50 + skyCleared * 40 + dailyBest * 60;
  return { score, totalStars, wins, unlocked };
}

export function redeemReferralCode(save, rawCode, addCoinsFn, persistFn, emitWalletFn) {
  if (redeemInFlight) return { ok: false, reason: "busy" };
  redeemInFlight = true;
  try {
    const ref = ensureReferralState(save, persistFn);
    const code = String(rawCode || "").trim().toUpperCase();

    if (!/^BIRD-[A-Z0-9]{6}$/.test(code)) {
      return { ok: false, reason: "invalid" };
    }
    if (code === ref.myCode) {
      return { ok: false, reason: "self" };
    }
    if (ref.redeemedCode) {
      return { ok: false, reason: "already" };
    }

    // Lock redeemedCode before mutating wallet to prevent double claims
    ref.redeemedCode = code;
    if (typeof addCoinsFn === "function") {
      addCoinsFn(REFERRAL_REWARD_COINS);
    }
    if (save?.wallet) {
      save.wallet.hints = Math.min(100000, (save.wallet.hints || 0) + REFERRAL_REWARD_HINTS);
    }
    persistFn?.();
    emitWalletFn?.("wallet");
    return { ok: true, coins: REFERRAL_REWARD_COINS, hints: REFERRAL_REWARD_HINTS };
  } finally {
    redeemInFlight = false;
  }
}

export function grantInviteShareBonus(save, todayISO, addCoinsFn, persistFn, emitWalletFn) {
  const ref = ensureReferralState(save, persistFn);
  if ((ref.shareCount || 0) >= MAX_SHARE_BONUSES) return 0;
  if (ref.lastShareDate === todayISO) return 0;

  ref.lastShareDate = todayISO;
  ref.shareCount = (ref.shareCount || 0) + 1;
  if (typeof addCoinsFn === "function") {
    addCoinsFn(SHARE_BONUS_COINS);
  }
  persistFn?.();
  emitWalletFn?.("wallet");
  return SHARE_BONUS_COINS;
}

export async function copyText(text) {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  } catch {
    return false;
  }
}

export async function shareContent({ title, text, channel = "native" }) {
  if (shareInFlight) return false;
  shareInFlight = true;
  try {
    const fullText = STORE_URL ? `${text}\n${STORE_URL}` : text;
    if (channel === "whatsapp") {
      const url = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return true;
    }
    if (channel === "x") {
      const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}${STORE_URL ? `&url=${encodeURIComponent(STORE_URL)}` : ""}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return true;
    }

    const sp = getSharePlugin();
    if (sp && typeof sp.share === "function") {
      await sp.share({
        title,
        text,
        url: STORE_URL || undefined,
        dialogTitle: title,
      });
      return true;
    }
    if (navigator?.share) {
      await navigator.share({ title, text, url: STORE_URL || undefined });
      return true;
    }
    return await copyText(fullText);
  } catch (err) {
    // User cancelled share sheet
    return false;
  } finally {
    shareInFlight = false;
  }
}

export { REFERRAL_REWARD_COINS, REFERRAL_REWARD_HINTS, SHARE_BONUS_COINS };
