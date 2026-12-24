const COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const MAX_PROMPTS = 3;
const MIN_WINS = 5;

let plugin = null;
let sessionTriggered = false;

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

function getReviewPlugin() {
  if (plugin) return plugin;
  const cap = getCapacitor();
  if (!cap || typeof cap.registerPlugin !== "function") return null;
  try {
    plugin = cap.registerPlugin("InAppReview");
    return plugin;
  } catch {
    return null;
  }
}

/**
 * Policy-compliant Google Play In-App Review trigger.
 * - Never gates rewards or asks for "5 stars" conditionally.
 * - Uses official Google Play ReviewManager flow after positive moments (3-star / clean win).
 */
export async function maybeRequestReview(save, persistFn, { stars = 0, force = false } = {}) {
  if (!isNative()) return false;
  const rev = getReviewPlugin();
  if (!rev || typeof rev.requestReview !== "function") return false;

  if (!force) {
    if (sessionTriggered) return false;
    const wins = save?.stats?.wins ?? 0;
    if (wins < MIN_WINS) return false;
    if (stars < 3) return false;

    const state = save?.review || { count: 0, lastAt: 0 };
    if (state.count >= MAX_PROMPTS) return false;
    if (Date.now() - state.lastAt < COOLDOWN_MS) return false;
  }

  try {
    sessionTriggered = true;
    await rev.requestReview();
    if (!force && save) {
      const prev = save.review || { count: 0, lastAt: 0 };
      save.review = { count: (prev.count || 0) + 1, lastAt: Date.now() };
      persistFn?.();
    }
    return true;
  } catch (err) {
    console.warn("[InAppReview] requestReview skipped:", err);
    return false;
  }
}
