export const DAILY_QUEST_DEFS = [
  { id: "win3", key: "quests.q_win3", metric: "wins", target: 3, coins: 25, hints: 0 },
  { id: "perfect1", key: "quests.q_perfect1", metric: "perfects", target: 1, coins: 0, hints: 1 },
  { id: "win5", key: "quests.q_win5", metric: "wins", target: 5, coins: 50, hints: 0 },
];

let claiming = false;

function ensureDailyQuests(save, todayISO) {
  if (!save || typeof save !== "object") {
    return { date: todayISO, progress: { wins: 0, perfects: 0 }, claimed: [] };
  }
  const cur = save.dailyQuests;
  if (!cur || typeof cur !== "object") {
    save.dailyQuests = { date: todayISO, progress: { wins: 0, perfects: 0 }, claimed: [] };
    return save.dailyQuests;
  }
  // Reset only when moving forward to a new day (ignore clock rollbacks)
  if (!cur.date || cur.date < todayISO) {
    save.dailyQuests = { date: todayISO, progress: { wins: 0, perfects: 0 }, claimed: [] };
    return save.dailyQuests;
  }
  if (!cur.progress || typeof cur.progress !== "object") {
    cur.progress = { wins: 0, perfects: 0 };
  }
  if (!Array.isArray(cur.claimed)) {
    cur.claimed = [];
  }
  return cur;
}

export function recordDailyQuestProgress(save, todayISO, delta = {}) {
  if (!save || !todayISO) return;
  const dq = ensureDailyQuests(save, todayISO);
  // If user rolled device clock back before dq.date, don't mutate future-dated state
  if (dq.date > todayISO) return;
  if (delta.wins) {
    dq.progress.wins = Math.min(999, (Number(dq.progress.wins) || 0) + delta.wins);
  }
  if (delta.perfects) {
    dq.progress.perfects = Math.min(999, (Number(dq.progress.perfects) || 0) + delta.perfects);
  }
}

export function getDailyQuestsStatus(save, todayISO) {
  const dq = ensureDailyQuests(save, todayISO);
  const quests = DAILY_QUEST_DEFS.map((def) => {
    const raw = Number(dq.progress?.[def.metric]) || 0;
    const progress = Math.min(def.target, Math.max(0, raw));
    const completed = progress >= def.target;
    const claimed = dq.claimed.includes(def.id);
    return {
      ...def,
      progress,
      completed,
      claimed,
      canClaim: completed && !claimed,
    };
  });
  const unclaimedCount = quests.filter((q) => q.canClaim).length;
  return { date: dq.date, quests, unclaimedCount };
}

export function claimDailyQuest(save, todayISO, questId, addCoinsFn, persistFn, emitWalletFn) {
  if (claiming) return null;
  claiming = true;
  try {
    const status = getDailyQuestsStatus(save, todayISO);
    const quest = status.quests.find((q) => q.id === questId);
    if (!quest || !quest.canClaim) return null;

    const dq = ensureDailyQuests(save, todayISO);
    // Mark claimed BEFORE mutating wallet to guarantee idempotency
    dq.claimed.push(quest.id);

    if (quest.coins > 0 && typeof addCoinsFn === "function") {
      addCoinsFn(quest.coins);
    }
    if (quest.hints > 0 && save?.wallet) {
      save.wallet.hints = Math.min(100000, (save.wallet.hints || 0) + quest.hints);
    }

    persistFn?.();
    emitWalletFn?.("wallet");
    return { coins: quest.coins, hints: quest.hints };
  } finally {
    claiming = false;
  }
}
