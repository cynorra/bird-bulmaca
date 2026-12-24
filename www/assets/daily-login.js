export const DAILY_REWARDS = [
  { day: 1, coins: 15, hints: 0 },
  { day: 2, coins: 25, hints: 0 },
  { day: 3, coins: 0, hints: 1 },
  { day: 4, coins: 40, hints: 0 },
  { day: 5, coins: 60, hints: 0 },
  { day: 6, coins: 0, hints: 2 },
  { day: 7, coins: 100, hints: 2 },
];

let claiming = false;

function getYesterdayISO(todayISO) {
  const [y, m, d] = todayISO.split("-").map(Number);
  const dt = new Date(y, m - 1, d - 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function getLoginStreakStatus(save, todayISO) {
  const st = save?.loginStreak || { streak: 0, lastClaimDate: "", totalClaims: 0 };
  const last = st.lastClaimDate || "";
  const streak = Math.max(0, Math.min(7, Number(st.streak) || 0));

  // Prevent claiming twice on the same day or after rolling the clock back
  if (last && last >= todayISO) {
    return {
      canClaim: false,
      claimedToday: true,
      currentDay: streak || 1,
      streak: streak || 1,
      totalClaims: st.totalClaims || 0,
      rewards: DAILY_REWARDS,
    };
  }

  const yesterday = getYesterdayISO(todayISO);
  const nextDay = last === yesterday && streak > 0 ? (streak % 7) + 1 : 1;

  return {
    canClaim: true,
    claimedToday: false,
    currentDay: nextDay,
    streak: last === yesterday ? streak : 0,
    totalClaims: st.totalClaims || 0,
    rewards: DAILY_REWARDS,
  };
}

export function claimDailyLoginReward(save, todayISO, addCoinsFn, persistFn, emitWalletFn) {
  if (claiming) return null;
  claiming = true;
  try {
    const status = getLoginStreakStatus(save, todayISO);
    if (!status.canClaim) return null;

    const reward = DAILY_REWARDS[status.currentDay - 1];
    if (!reward) return null;

    const prevTotal = save?.loginStreak?.totalClaims || 0;
    // Mark claimed BEFORE mutating wallet to guarantee idempotency
    save.loginStreak = {
      streak: status.currentDay,
      lastClaimDate: todayISO,
      totalClaims: prevTotal + 1,
    };

    if (reward.coins > 0 && typeof addCoinsFn === "function") {
      addCoinsFn(reward.coins);
    }
    if (reward.hints > 0 && save?.wallet) {
      save.wallet.hints = Math.min(100000, (save.wallet.hints || 0) + reward.hints);
    }

    persistFn?.();
    emitWalletFn?.("wallet");
    return reward;
  } finally {
    claiming = false;
  }
}
