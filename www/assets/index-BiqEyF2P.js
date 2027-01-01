import {
  initAds as __initAds,
  isAdsSupported as __isAdsSupported,
  getMaxRevivesPerLevel as __getMaxRevives,
  showRewardedAd as __showRewardedAd,
  recordLevelCompleteAndMaybeShowAd as __maybeShowInterstitial,
  isPrivacyOptionsRequired as __isPrivacyOptsReq,
  showAdPrivacyOptions as __showAdPrivacy,
} from "./admob.js";
import {
  syncDailyNotifications as __syncNotifs,
  cancelDailyNotifications as __cancelNotifs,
} from "./notifications.js";
import { getAdIntroText as __adIntroText } from "./ad-intro.js";
import { maybeRequestReview as __maybeReview } from "./review.js";
import {
  getLoginStreakStatus as __getLoginStatus,
  claimDailyLoginReward as __claimLoginReward,
} from "./daily-login.js";
import {
  ensureReferralState as __ensureRef,
  calculatePlayerStats as __calcStats,
  redeemReferralCode as __redeemRef,
  grantInviteShareBonus as __grantShareBonus,
  copyText as __copyText,
  shareContent as __shareContent,
} from "./social.js";
import { EXTRA_LOCALES as __XL } from "./locales-extra.js";
import {
  getDailyQuestsStatus as __getQuestsStatus,
  recordDailyQuestProgress as __recordQuest,
  claimDailyQuest as __claimQuest,
} from "./daily-quests.js";
var e;
(function (e) {
  ((e.Unimplemented = `UNIMPLEMENTED`), (e.Unavailable = `UNAVAILABLE`));
})(e || (e = {}));
var t = class extends Error {
    constructor(e, t, n) {
      (super(e), (this.message = e), (this.code = t), (this.data = n));
    }
  },
  n = (e) =>
    e?.androidBridge
      ? `android`
      : e?.webkit?.messageHandlers?.bridge
        ? `ios`
        : `web`,
  r = (r) => {
    let i = r.CapacitorCustomPlatform || null,
      a = r.Capacitor || {},
      o = (a.Plugins = a.Plugins || {}),
      s = () => (i === null ? n(r) : i.name),
      c = () => s() !== `web`,
      l = (e) => !!(f.get(e)?.platforms.has(s()) || u(e)),
      u = (e) => a.PluginHeaders?.find((t) => t.name === e),
      d = (e) => r.console.error(e),
      f = new Map();
    return (
      a.convertFileSrc || (a.convertFileSrc = (e) => e),
      (a.getPlatform = s),
      (a.handleError = d),
      (a.isNativePlatform = c),
      (a.isPluginAvailable = l),
      (a.registerPlugin = (n, r = {}) => {
        let c = f.get(n);
        if (c)
          return (
            console.warn(
              `Capacitor plugin "${n}" already registered. Cannot register plugins twice.`,
            ),
            c.proxy
          );
        let l = s(),
          d = u(n),
          p,
          m = async () => (
            !p && l in r
              ? (p = p = typeof r[l] == `function` ? await r[l]() : r[l])
              : i !== null &&
                !p &&
                `web` in r &&
                (p = p = typeof r.web == `function` ? await r.web() : r.web),
            p
          ),
          h = (r, i) => {
            if (d) {
              let e = d?.methods.find((e) => i === e.name);
              if (e)
                return e.rtype === `promise`
                  ? (e) => a.nativePromise(n, i.toString(), e)
                  : (e, t) => a.nativeCallback(n, i.toString(), e, t);
              if (r) return r[i]?.bind(r);
            } else if (r) return r[i]?.bind(r);
            else
              throw new t(
                `"${n}" plugin is not implemented on ${l}`,
                e.Unimplemented,
              );
          },
          g = (r) => {
            let i,
              a = (...a) => {
                let o = m().then((o) => {
                  let s = h(o, r);
                  if (s) {
                    let e = s(...a);
                    return ((i = e?.remove), e);
                  }
                  throw new t(
                    `"${n}.${r}()" is not implemented on ${l}`,
                    e.Unimplemented,
                  );
                });
                return (r === `addListener` && (o.remove = async () => i()), o);
              };
            return (
              (a.toString = () => `${r.toString()}() { [capacitor code] }`),
              Object.defineProperty(a, "name", {
                value: r,
                writable: !1,
                configurable: !1,
              }),
              a
            );
          },
          _ = g(`addListener`),
          v = g(`removeListener`),
          y = (e, t) => {
            let n = _({ eventName: e }, t).then((e) => e),
              r = async () => {
                let t = await n;
                await v({ eventName: e, callbackId: t });
              },
              i = new Promise((e) => n.then(() => e({ remove: r })));
            return (
              (i.remove = async () => {
                (console.warn(
                  `Using addListener() without 'await' is deprecated.`,
                ),
                  await r());
              }),
              i
            );
          },
          b = new Proxy(
            {},
            {
              get(e, t) {
                switch (t) {
                  case `$$typeof`:
                    return;
                  case `toJSON`:
                    return () => ({});
                  case `addListener`:
                    return d ? y : _;
                  case `removeListener`:
                    return v;
                  default:
                    return g(t);
                }
              },
            },
          );
        return (
          (o[n] = b),
          f.set(n, {
            name: n,
            proxy: b,
            platforms: new Set([...Object.keys(r), ...(d ? [l] : [])]),
          }),
          b
        );
      }),
      (a.Exception = t),
      (a.DEBUG = !!a.DEBUG),
      (a.isLoggingEnabled = !!a.isLoggingEnabled),
      a
    );
  },
  i = ((e) => (e.Capacitor = r(e)))(
    typeof globalThis < `u`
      ? globalThis
      : typeof self < `u`
        ? self
        : typeof window < `u`
          ? window
          : typeof global < `u`
            ? global
            : {},
  ),
  a = i.registerPlugin,
  o = class {
    constructor() {
      ((this.listeners = {}),
        (this.retainedEventArguments = {}),
        (this.windowListeners = {}));
    }
    addListener(e, t) {
      let n = !1;
      (this.listeners[e] || ((this.listeners[e] = []), (n = !0)),
        this.listeners[e].push(t));
      let r = this.windowListeners[e];
      return (
        r && !r.registered && this.addWindowListener(r),
        n && this.sendRetainedArgumentsForEvent(e),
        Promise.resolve({ remove: async () => this.removeListener(e, t) })
      );
    }
    async removeAllListeners() {
      this.listeners = {};
      for (let e in this.windowListeners)
        this.removeWindowListener(this.windowListeners[e]);
      this.windowListeners = {};
    }
    notifyListeners(e, t, n) {
      let r = this.listeners[e];
      if (r) r.forEach((e) => e(t));
      else if (n) {
        let n = this.retainedEventArguments[e];
        (n || (n = []), n.push(t), (this.retainedEventArguments[e] = n));
      }
    }
    hasListeners(e) {
      return !!this.listeners[e]?.length;
    }
    registerWindowListener(e, t) {
      this.windowListeners[t] = {
        registered: !1,
        windowEventName: e,
        pluginEventName: t,
        handler: (e) => {
          this.notifyListeners(t, e);
        },
      };
    }
    unimplemented(t = `not implemented`) {
      return new i.Exception(t, e.Unimplemented);
    }
    unavailable(t = `not available`) {
      return new i.Exception(t, e.Unavailable);
    }
    async removeListener(e, t) {
      let n = this.listeners[e];
      if (!n) return;
      let r = n.indexOf(t);
      (r !== -1 && this.listeners[e].splice(r, 1),
        this.listeners[e].length ||
          this.removeWindowListener(this.windowListeners[e]));
    }
    addWindowListener(e) {
      (window.addEventListener(e.windowEventName, e.handler),
        (e.registered = !0));
    }
    removeWindowListener(e) {
      e &&
        (window.removeEventListener(e.windowEventName, e.handler),
        (e.registered = !1));
    }
    sendRetainedArgumentsForEvent(e) {
      let t = this.retainedEventArguments[e];
      t &&
        (delete this.retainedEventArguments[e],
        t.forEach((t) => {
          this.notifyListeners(e, t);
        }));
    }
  },
  s = (e) =>
    encodeURIComponent(e)
      .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
      .replace(/[()]/g, escape),
  c = (e) => e.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent),
  l = class extends o {
    async getCookies() {
      let e = document.cookie,
        t = {};
      return (
        e.split(`;`).forEach((e) => {
          if (e.length <= 0) return;
          let [n, r] = e.replace(/=/, `CAP_COOKIE`).split(`CAP_COOKIE`);
          ((n = c(n).trim()), (r = c(r).trim()), (t[n] = r));
        }),
        t
      );
    }
    async setCookie(e) {
      try {
        let t = s(e.key),
          n = s(e.value),
          r = e.expires ? `; expires=${e.expires.replace(`expires=`, ``)}` : ``,
          i = (e.path || `/`).replace(`path=`, ``),
          a = e.url != null && e.url.length > 0 ? `domain=${e.url}` : ``;
        document.cookie = `${t}=${n || ``}${r}; path=${i}; ${a};`;
      } catch (e) {
        return Promise.reject(e);
      }
    }
    async deleteCookie(e) {
      try {
        document.cookie = `${e.key}=; Max-Age=0`;
      } catch (e) {
        return Promise.reject(e);
      }
    }
    async clearCookies() {
      try {
        let e = document.cookie.split(`;`) || [];
        for (let t of e)
          document.cookie = t
            .replace(/^ +/, ``)
            .replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
      } catch (e) {
        return Promise.reject(e);
      }
    }
    async clearAllCookies() {
      try {
        await this.clearCookies();
      } catch (e) {
        return Promise.reject(e);
      }
    }
  };
a(`CapacitorCookies`, { web: () => new l() });
var u = async (e) =>
    new Promise((t, n) => {
      let r = new FileReader();
      ((r.onload = () => {
        let e = r.result;
        t(e.indexOf(`,`) >= 0 ? e.split(`,`)[1] : e);
      }),
        (r.onerror = (e) => n(e)),
        r.readAsDataURL(e));
    }),
  d = (e = {}) => {
    let t = Object.keys(e);
    return Object.keys(e)
      .map((e) => e.toLocaleLowerCase())
      .reduce((n, r, i) => ((n[r] = e[t[i]]), n), {});
  },
  f = (e, t = !0) =>
    e
      ? Object.entries(e)
          .reduce((e, n) => {
            let [r, i] = n,
              a,
              o;
            return (
              Array.isArray(i)
                ? ((o = ``),
                  i.forEach((e) => {
                    ((a = t ? encodeURIComponent(e) : e), (o += `${r}=${a}&`));
                  }),
                  o.slice(0, -1))
                : ((a = t ? encodeURIComponent(i) : i), (o = `${r}=${a}`)),
              `${e}&${o}`
            );
          }, ``)
          .substr(1)
      : null,
  p = (e, t = {}) => {
    let n = Object.assign({ method: e.method || `GET`, headers: e.headers }, t),
      r = d(e.headers)[`content-type`] || ``;
    if (typeof e.data == `string`) n.body = e.data;
    else if (r.includes(`application/x-www-form-urlencoded`)) {
      let t = new URLSearchParams();
      for (let [n, r] of Object.entries(e.data || {})) t.set(n, r);
      n.body = t.toString();
    } else if (
      r.includes(`multipart/form-data`) ||
      e.data instanceof FormData
    ) {
      let t = new FormData();
      if (e.data instanceof FormData)
        e.data.forEach((e, n) => {
          t.append(n, e);
        });
      else for (let n of Object.keys(e.data)) t.append(n, e.data[n]);
      n.body = t;
      let r = new Headers(n.headers);
      (r.delete(`content-type`), (n.headers = r));
    } else
      (r.includes(`application/json`) || typeof e.data == `object`) &&
        (n.body = JSON.stringify(e.data));
    return n;
  },
  m = class extends o {
    async request(e) {
      let t = p(e, e.webFetchExtra),
        n = f(e.params, e.shouldEncodeUrlParams),
        r = n ? `${e.url}?${n}` : e.url,
        i = await fetch(r, t),
        a = i.headers.get(`content-type`) || ``,
        { responseType: o = `text` } = i.ok ? e : {};
      a.includes(`application/json`) && (o = `json`);
      let s, c;
      switch (o) {
        case `arraybuffer`:
        case `blob`:
          ((c = await i.blob()), (s = await u(c)));
          break;
        case `json`:
          s = await i.json();
          break;
        default:
          s = await i.text();
      }
      let l = {};
      return (
        i.headers.forEach((e, t) => {
          l[t] = e;
        }),
        { data: s, headers: l, status: i.status, url: i.url }
      );
    }
    async get(e) {
      return this.request(
        Object.assign(Object.assign({}, e), { method: `GET` }),
      );
    }
    async post(e) {
      return this.request(
        Object.assign(Object.assign({}, e), { method: `POST` }),
      );
    }
    async put(e) {
      return this.request(
        Object.assign(Object.assign({}, e), { method: `PUT` }),
      );
    }
    async patch(e) {
      return this.request(
        Object.assign(Object.assign({}, e), { method: `PATCH` }),
      );
    }
    async delete(e) {
      return this.request(
        Object.assign(Object.assign({}, e), { method: `DELETE` }),
      );
    }
  };
a(`CapacitorHttp`, { web: () => new m() });
var h;
(function (e) {
  ((e.Dark = `DARK`), (e.Light = `LIGHT`), (e.Default = `DEFAULT`));
})(h || (h = {}));
var g;
(function (e) {
  ((e.StatusBar = `StatusBar`), (e.NavigationBar = `NavigationBar`));
})(g || (g = {}));
var _ = class extends o {
    async setStyle() {
      this.unavailable(`not available for web`);
    }
    async setAnimation() {
      this.unavailable(`not available for web`);
    }
    async show() {
      this.unavailable(`not available for web`);
    }
    async hide() {
      this.unavailable(`not available for web`);
    }
  },
  v = a(`SystemBars`, { web: () => new _() }),
  y = {
    "app.tagline": `Tap the birds. Clear the sky. Phurr!`,
    "app.descriptor": `Tap Away Brain Puzzle Game`,
    "common.play": `Play`,
    "common.next": `Next`,
    "common.retry": `Retry`,
    "common.home": `Home`,
    "common.back": `Back`,
    "common.close": `Close`,
    "common.ok": `OK`,
    "common.cancel": `Cancel`,
    "common.resume": `Resume`,
    "common.restart": `Restart`,
    "common.levels": `Levels`,
    "common.settings": `Settings`,
    "common.loading": `Loading…`,
    "common.level": `Level {n}`,
    "common.on": `On`,
    "common.off": `Off`,
    "home.daily": `Daily`,
    "home.zen": `Zen`,
    "home.levels": `Levels`,
    "home.daily_new": `New puzzle`,
    "home.daily_done": `Solved today`,
    "home.zen_sub": `No hearts`,
    "home.all_done": `All clear!`,
    "streak.days_one": `{n} day`,
    "streak.days_other": `{n} days`,
    "game.hint": `Hint`,
    "game.restart": `Restart`,
    "game.pause": `Pause`,
    "game.paused": `Paused`,
    "game.hard": `Hard`,
    "game.zen_board": `Board {n}`,
    "game.daily_label": `Daily puzzle`,
    "game.fit": `Whole board`,
    "game.free": `Free`,
    "cheer.combo": `Phurr!`,
    "win.title": `Level clear!`,
    "win.perfect": `Perfect!`,
    "win.no_mistakes": `Not a heart lost.`,
    "win.daily_title": `Daily solved!`,
    "win.zen_title": `Board clear!`,
    "win.next": `Next level`,
    "win.replay": `Replay`,
    "win.finished_all": `You cleared every level! New ones are on the way.`,
    "lose.title": `Out of hearts`,
    "lose.retry": `Try again`,
    "hint.title": `Need a hint?`,
    "hint.body": `A hint lights up an arrow that can fly right now.`,
    "hint.toast": `This one can go. Phurr!`,
    "hint.use_coins": `Use {n} coins`,
    "hint.not_enough": `Not enough coins`,
    "hint.balance": `You have {n} coins`,
    "levels.title": `Levels`,
    "levels.chapter": `Chapter {n}`,
    "levels.range": `Levels {a}–{b}`,
    "levels.locked": `Locked`,
    "levels.prev": `Previous chapter`,
    "levels.next": `Next chapter`,
    "daily.title": `Daily puzzle`,
    "daily.streak": `Current streak`,
    "daily.best": `Best: {s}`,
    "daily.streak_msg": `{n}-day streak. Keep it flying!`,
    "daily.play_today": `Play today's puzzle`,
    "daily.done_today": `Today's puzzle: solved!`,
    "daily.next_in": `Next puzzle in {time}`,
    "daily.play_day": `Play {date}`,
    "daily.calendar": `Last 30 days`,
    "daily.legend_done": `Solved`,
    "daily.legend_late": `Solved later`,
    "daily.legend_missed": `Missed`,
    "daily.today": `Today`,
    "zen.title": `Zen`,
    "zen.subtitle": `Endless boards. No hearts. Just flow.`,
    "zen.cleared": `Boards cleared: {n}`,
    "settings.title": `Settings`,
    "settings.section_audio": `Sound and feel`,
    "settings.sound": `Sound effects`,
    "settings.calls": `Bird calls`,
    "settings.music": `Music`,
    "settings.haptics": `Vibration`,
    "settings.section_display": `Display`,
    "settings.theme": `Theme`,
    "settings.theme_night": `Night`,
    "settings.theme_paper": `Paper`,
    "settings.high_contrast": `High contrast`,
    "settings.thick_lines": `Thick lines`,
    "settings.reduce_motion": `Reduce motion`,
    "settings.larger_tap": `Larger tap area`,
    "settings.text_size": `Text size`,
    "settings.language": `Language`,
    "settings.section_more": `More`,
    "settings.about": `About and licenses`,
    "settings.version": `Version {v}`,
    "about.title": `About`,
    "about.body": `An original puzzle game by Cynora. The birds, scenes and animations are made in code; the bird calls are real recordings.`,
    "about.fonts": `Fonts`,
    "about.libraries": `Open-source libraries`,
    "about.view_license": `View license`,
    "about.license_title": `License`,
    "about.calls": `Bird calls`,
    "about.calls_note": `Real recordings shared on xeno-canto.org. Each sound is a short cut of the original and keeps its licence.`,
    "about.call_license_text": `{license}
{licenseUrl}

Recording by {recordist}, {url}

Changes: a short cut of the recording, filtered and made the same loudness as the other calls. The cut is shared under the same licence.`,
    "about.doyel_synth": `Song made in code: its recordings are protected because the bird is caught for the cage-bird trade.`,
    "about.privacy_policy": `Privacy policy`,
    "about.data_note": `All game progress is stored locally on your device. Ads are served by Google AdMob. You can delete all local data anytime in Settings.`,
    "time.hm": `{h}h {m}m`,
    "time.m": `{m}m`,
    "tip.tap": `Tap an arrow with a clear path.`,
    "tip.blocked": `Blocked arrows bounce back and cost a heart.`,
    "tip.chain": `Free one arrow to open the path for another.`,
    "tip.hearts": `You have 3 hearts. Look before you tap!`,
    "tip.hint": `Stuck? Tap the bulb to light up an arrow that can fly.`,
    "toast.hint_added": `+1 hint`,
    "a11y.board": `Puzzle board`,
    "a11y.hearts": `{n} hearts left`,
    "a11y.coins": `{n} coins`,
    "a11y.hints": `{n} hints`,
    "a11y.stars": `{n} of 3 stars`,
    "a11y.close": `Close`,
    "a11y.pause": `Pause`,
    "a11y.settings": `Settings`,
    "settings.show_timer": `Show timer`,
    "a11y.time": `Time: {t}`,
    "a11y.time_spoken": `{m} min {s} s`,
    "win.time": `Time`,
    "win.par": `Par`,
    "win.score": `Score`,
    "win.base": `Base`,
    "win.speed": `Speed`,
    "win.clean": `Clean`,
    "win.new_best": `New best!`,
    "win.hint_halved": `Hint used: speed bonus halved`,
    "records.title": `Records`,
    "records.total": `Total score`,
    "records.fastest": `Fastest levels`,
    "records.top_scores": `Top scores`,
    "records.daily": `Daily puzzles`,
    "records.empty": `Finish a level to set your first record.`,
    "records.local_note": `Records are kept on this device.`,
    "levels.score": `Score {n}`,
    "a11y.best_time": `Best time {t}`,
    "a11y.points": `{n} points`,
    "settings.timer_beeps": `Timer beeps`,
    "flight.title": `Doyel`,
    "flight.level_name": `First flight`,
    "flight.tip": `Tap a bird with a clear way ahead. Phurr!`,
    "flight.bump_free": `Oops, that way is blocked! Try another bird.`,
    "flight.tip_hearts": `From now on a bump costs a heart. You have 3!`,
    "flight.tip_blocked": `Bump! Fly the bird in front first.`,
    "flight.left": `{n} left`,
    "flight.win_title": `Sky clear!`,
    "flight.win_body": `Every doyel flew away. Phurr!`,
    "flight.lose_body": `The birds got in each other's way. Try again?`,
    "flight.loading": `Waking the birds…`,
    "flight.no3d": `This phone could not start the 3D view.`,
    "flight.a11y_board": `A garden island with birds on tree stumps`,
    "flight.a11y_bird": `Bird`,
    "lab.title": `Bird lab`,
    "lab.sub": `Try every bird`,
    "lab.title_n": `Lab {n}/{total}`,
    "lab.prev": `Previous board`,
    "lab.next": `Next board`,
    "lab.win_body": `Every bird flew away. Ready for the next one?`,
    "lab.name.bok": `Long legs`,
    "lab.name.flock": `Myna flock`,
    "lab.name.crow": `Stubborn crow`,
    "lab.name.owl": `Sleepy owl`,
    "lab.name.dive": `Dive!`,
    "lab.name.pair": `Parrot pairs`,
    "lab.name.hidden": `Hide and seek`,
    "lab.name.wind": `Windy day`,
    "lab.name.finale": `Everyone!`,
    "lab.tip.bok": `An egret is long: its whole body blocks, but only its head needs a clear way.`,
    "lab.tip.flock": `Mynas fly as a flock: tap one, and every one's way must be clear.`,
    "lab.tip.crow": `Crows won't budge when tapped. Each bird that flies away counts them down.`,
    "lab.tip.owl": `Owls are asleep. Tap once to wake, tap again to fly.`,
    "lab.tip.dive": `Kingfishers turn on water, to the side their small arrow shows.`,
    "lab.tip.pair": `Parrot pairs fly together, so both ways must be clear.`,
    "lab.tip.hidden": `Koels hide in nests. Fly a bird next to one to see its way.`,
    "lab.tip.wind": `A gust turns every bird that flies into it.`,
    "lab.tip.finale": `Every bird at once. Plan your way!`,
    "lab.say.woke": `Awake! Tap again to fly.`,
    "lab.say.crow_one": `This crow waits for {n} more bird.`,
    "lab.say.crow_other": `This crow waits for {n} more birds.`,
    "lab.say.hidden": `Hidden! Fly a bird next to it first.`,
    "chapter.bird.1": `Doyel`,
    "chapter.bird.2": `Egret`,
    "chapter.bird.3": `Myna`,
    "chapter.bird.4": `Crow`,
    "chapter.bird.5": `Owl`,
    "chapter.bird.6": `Kingfisher`,
    "chapter.bird.7": `Parrot`,
    "chapter.bird.8": `Koel`,
    "chapter.bird.9": `Bulbul`,
    "chapter.bird.10": `Everyone`,
    "level.next": `Next level`,
    "level.boss": `Boss`,
    "level.all_done": `You cleared all 120 levels. Phurr!`,
    "flight.undo": `Undo the last tap`,
    "flight.hint_body": `A hint shows a bird that can fly away right now.`,
    "flight.hint_toast": `This bird can fly. Phurr!`,
    "home.map": `River map`,
    "home.album": `Bird album`,
    "home.sky": `Sky`,
    "home.sky_sub": `Endless boards`,
    "home.after_level": `After level {n}`,
    "home.cards": `{n}/{total} cards`,
    "home.new": `New!`,
    "home.locked_toast": `Clear level {n} to open this.`,
    "map.title": `River route`,
    "map.you": `You are here`,
    "map.sea": `Bay of Bengal`,
    "map.card_won": `Album card won`,
    "map.card_boss": `Beat the boss to win the {bird} card`,
    "map.stars": `{n} of {max} stars`,
    "map.stop": `{river}, {place}`,
    "route.river.1": `Teesta`,
    "route.place.1": `Rangpur`,
    "route.river.2": `Karatoya`,
    "route.place.2": `Bogura`,
    "route.river.3": `Jamuna`,
    "route.place.3": `Sirajganj`,
    "route.river.4": `Padma`,
    "route.place.4": `Goalundo`,
    "route.river.5": `Padma`,
    "route.place.5": `Mawa`,
    "route.river.6": `Buriganga`,
    "route.place.6": `Dhaka`,
    "route.river.7": `Meghna`,
    "route.place.7": `Chandpur`,
    "route.river.8": `Kirtankhola`,
    "route.place.8": `Barishal`,
    "route.river.9": `Rupsha`,
    "route.place.9": `Khulna`,
    "route.river.10": `Pashur`,
    "route.place.10": `Sundarbans`,
    "album.title": `Bird album`,
    "album.progress": `{n} of {total} cards`,
    "album.locked": `Beat level {n} to win this card`,
    "album.new": `New`,
    "album.listen": `Hear its call`,
    "album.facts": `Did you know?`,
    "album.from": `Won on the {river} at {place}`,
    "album.won_title": `New album card!`,
    "album.open": `See the card`,
    "album.mystery": `A mystery bird`,
    "album.species.1": `Oriental Magpie-Robin`,
    "album.species.2": `Little Egret`,
    "album.species.3": `Common Myna`,
    "album.species.4": `House Crow`,
    "album.species.5": `Spotted Owlet`,
    "album.species.6": `White-throated Kingfisher`,
    "album.species.7": `Rose-ringed Parakeet`,
    "album.species.8": `Asian Koel`,
    "album.species.9": `Red-vented Bulbul`,
    "album.species.10": `Birds of Bangladesh`,
    "album.fact.1.1": `The national bird of Bangladesh. Dhaka even has a Doyel Square.`,
    "album.fact.1.2": `The male is shiny black and white; the female is grey and white.`,
    "album.fact.1.3": `It sings sweet songs at dawn and cocks its tail up high.`,
    "album.fact.2.1": `It stands still in shallow water, then spears a fish with its sharp bill.`,
    "album.fact.2.2": `Black legs, but bright yellow feet, like little slippers.`,
    "album.fact.2.3": `Egrets nest together in big, noisy groups in tall trees.`,
    "album.fact.3.1": `Look for the yellow patch of skin around its eye.`,
    "album.fact.3.2": `It walks with long steps instead of hopping.`,
    "album.fact.3.3": `Mynas are clever copycats: they can copy many sounds.`,
    "album.fact.4.1": `One of the cleverest birds: crows even solve puzzles to get food.`,
    "album.fact.4.2": `Its grey neck sets it apart from the all-black jungle crow.`,
    "album.fact.4.3": `At dusk, hundreds of crows gather in trees to sleep together.`,
    "album.fact.5.1": `A small owl with white spots, about as long as a pencil.`,
    "album.fact.5.2": `It hunts insects and mice at night and rests in tree holes by day.`,
    "album.fact.5.3": `An owl can turn its head almost all the way round to look behind.`,
    "album.fact.6.1": `Its back flashes bright blue when it flies.`,
    "album.fact.6.2": `It eats fish, but also frogs, lizards and big insects, so it lives far from water too.`,
    "album.fact.6.3": `Its call is a loud rattle, as if it were laughing.`,
    "album.fact.7.1": `Grown-up males wear a black and pink ring around the neck.`,
    "album.fact.7.2": `Its strong hooked beak cracks seeds and nuts.`,
    "album.fact.7.3": `Parakeets fly fast in noisy flocks.`,
    "album.fact.8.1": `Its 'ku-oo, ku-oo' song tells everyone that spring has come.`,
    "album.fact.8.2": `The male is glossy black with red eyes; the female is brown with white spots.`,
    "album.fact.8.3": `A koel lays its eggs in a crow's nest, and the crows raise the chicks!`,
    "album.fact.9.1": `Look under its tail for a bright red patch.`,
    "album.fact.9.2": `It has a little black crest on its head.`,
    "album.fact.9.3": `It loves fruit, flower nectar and insects, and visits gardens every day.`,
    "album.fact.10.1": `Bangladesh is home to about 700 kinds of birds.`,
    "album.fact.10.2": `Every winter, ducks and waders fly in from the far north to its rivers and haors.`,
    "album.fact.10.3": `The Sundarbans, the biggest mangrove forest in the world, is home to many of them.`,
    "daily.expert": `Expert Friday`,
    "daily.expert_body": `Fridays bring a harder board. Take your time!`,
    "daily.making": `Making the puzzle…`,
    "daily.win_body": `A new puzzle comes tomorrow.`,
    "daily.reward": `Solve today's puzzle for +1 hint.`,
    "daily.replay": `Play again`,
    "sky.title": `Sky`,
    "sky.board": `Sky {n}`,
    "sky.sub": `Endless boards with every bird you know. Bumps cost no hearts.`,
    "sky.tip": `Bumps cost no hearts here. Take it easy!`,
    "sky.bump": `Bump! No heart lost here.`,
    "sky.next": `Next board`,
    "sky.cleared_one": `{n} board cleared`,
    "sky.cleared_other": `{n} boards cleared`,
    "sky.reward": `Every 5 boards brings a hint.`,
    "sky.making": `Drawing a new sky…`,
    "win.stars_new": `New best!`,
    "a11y.map_level": `Level {n}`,
    "daily.expert_short": `Expert`,
    "gate.title": `Ask a grown-up`,
    "gate.body": `This part is for grown-ups. What is {a} × {b}?`,
    "gate.wrong": `Not quite. Ask a grown-up to help.`,
    "lose.watch_ad": `Watch ad (+1 Heart)`,
    "lose.revives_left": `{n} revives left this level`,
    "hint.watch_ad": `Watch ad (+1 Hint)`,
    "ad.loading": `Loading ad…`,
    "ad.not_ready": `Ad not ready right now. Try again in a moment.`,
    "ad.reward_cancelled": `Watch the full ad to earn the reward.`,
    "ad.reward_heart_ok": `+1 heart! Keep flying!`,
    "ad.reward_hint_ok": `+1 hint earned!`,
    "settings.notifications": `Daily reminders`,
    "settings.rate": `Rate this game`,
    "error.load": `Something went wrong while loading.`,
    "daily_login.title": `Daily Rewards`,
    "daily_login.sub": `Log in every day to grow your streak and earn free rewards!`,
    "daily_login.day": `Day {n}`,
    "daily_login.claim": `Claim Reward`,
    "daily_login.claimed": `Claimed today`,
    "daily_login.btn": `Daily rewards`,
    "daily_login.toast_coins": `+{n} coins!`,
    "daily_login.toast_hints": `+{n} hints!`,
    "daily_login.toast_both": `+{c} coins & +{h} hints!`,
    "social.share_score": `Share score`,
    "social.share_more": `Instagram / TikTok / More`,
    "social.share_msg": `I cleared Level {level} in Bird Escape Puzzle with {stars} stars! Total Score: {score}. Can you beat me?`,
    "social.share_lb_msg": `My Bird Escape Puzzle score is {score} ({stars} stars)! Can you beat it?`,
    "social.copied": `Copied!`,
    "leaderboard.title": `My score`,
    "leaderboard.btn": `Score & invite`,
    "leaderboard.your_score": `Your Score: {n}`,
    "leaderboard.you": `You`,
    "leaderboard.pts": `{n} pts`,
    "invite.title": `Invite Friends & Earn`,
    "invite.sub": `Share your code! Get +{sb} coins per invite share & friends give +{c} coins + {h} hint.`,
    "invite.your_code": `Your code`,
    "invite.copy": `Copy`,
    "invite.share": `Invite`,
    "invite.msg": `Join me in Bird Escape Puzzle! Use my invite code {code} to get free rewards:`,
    "invite.placeholder": `Enter friend's code (BIRD-...)`,
    "invite.redeem": `Claim`,
    "invite.already": `You already claimed a referral code.`,
    "invite.err_invalid": `Enter a valid code (e.g. BIRD-ABC123).`,
    "invite.err_self": `You cannot use your own invite code.`,
    "invite.ok": `+{c} coins & +{h} hint claimed!`,
    "invite.share_bonus": `+{n} share bonus coins!`,
    "leaderboard.rank": `Rank #{n}`,
    "shop.title": `Coin & Hint Shop`,
    "shop.balance": `{c} coins · {h} hints`,
    "shop.buy_1": `30 coins → +1 Hint`,
    "shop.buy_5": `120 coins → +5 Hints`,
    "shop.ad_coins": `Watch ad (+20 Coins)`,
    "shop.ad_hint": `Watch ad (+1 Hint)`,
    "shop.coins_ok": `+20 coins earned!`,
    "settings.delete_data": `Delete my data & progress`,
    "delete.title": `Delete All Data?`,
    "delete.body": `This game stores all data locally on your device (no account on any server). Deleting will permanently erase all levels, stars, coins, hints, streaks, and invite codes.`,
    "delete.confirm": `Yes, Delete Everything`,
    "delete.done": `All local data deleted.`,
    "quests.btn": `Daily quests`,
    "quests.title": `Daily Quests`,
    "quests.sub": `Complete daily goals to earn extra coins and hints!`,
    "quests.q_win3": `Win 3 levels`,
    "quests.q_perfect1": `Clear 1 level with 3 stars`,
    "quests.q_win5": `Win 5 levels`,
    "quests.claim": `Claim`,
    "quests.claimed": `Claimed`,
    "ad.double_coins": `Watch ad (2x Coins: +{n})`,
    "settings.ad_privacy": `Ad privacy (GDPR)`,
  },
  b = {
    "app.tagline": `ট্যাপ করো, পাখি ওড়াও, ফুর্র্!`,
    "app.descriptor": `পাখির ধাঁধা খেলা`,
    "common.play": `খেলো`,
    "common.next": `পরেরটা`,
    "common.retry": `আবার চেষ্টা`,
    "common.home": `হোম`,
    "common.back": `ফিরে যাও`,
    "common.close": `বন্ধ করো`,
    "common.ok": `ঠিক আছে`,
    "common.cancel": `বাতিল`,
    "common.resume": `চালিয়ে যাও`,
    "common.restart": `আবার শুরু`,
    "common.levels": `লেভেল`,
    "common.settings": `সেটিংস`,
    "common.loading": `লোড হচ্ছে…`,
    "common.level": `লেভেল {n}`,
    "common.on": `চালু`,
    "common.off": `বন্ধ`,
    "home.daily": `দৈনিক ধাঁধা`,
    "home.zen": `জেন`,
    "home.levels": `লেভেল`,
    "home.daily_new": `নতুন ধাঁধা`,
    "home.daily_done": `আজকেরটা শেষ`,
    "home.zen_sub": `হার্টের চিন্তা নেই`,
    "home.all_done": `সব শেষ!`,
    "streak.days_one": `{n} দিন`,
    "streak.days_other": `{n} দিন`,
    "game.hint": `হিন্ট`,
    "game.restart": `আবার শুরু`,
    "game.pause": `বিরতি`,
    "game.paused": `বিরতি চলছে`,
    "game.hard": `কঠিন`,
    "game.zen_board": `বোর্ড {n}`,
    "game.daily_label": `দৈনিক ধাঁধা`,
    "game.fit": `পুরো বোর্ড`,
    "game.free": `ফ্রি`,
    "cheer.combo": `ফুর্র্!`,
    "win.title": `লেভেল পার!`,
    "win.perfect": `দারুণ!`,
    "win.no_mistakes": `একটা হার্টও যায়নি।`,
    "win.daily_title": `আজকের ধাঁধা শেষ!`,
    "win.zen_title": `বোর্ড ফাঁকা!`,
    "win.next": `পরের লেভেল`,
    "win.replay": `আবার খেলো`,
    "win.finished_all": `সব লেভেল শেষ করে ফেলেছ! নতুন লেভেল শিগগিরই আসছে।`,
    "lose.title": `হার্ট শেষ`,
    "lose.retry": `আবার চেষ্টা করো`,
    "hint.title": `হিন্ট লাগবে?`,
    "hint.body": `হিন্ট এমন একটা তীর দেখিয়ে দেয়, যেটা এখনই বেরোতে পারবে।`,
    "hint.toast": `এটা বেরোতে পারবে। ফুর্র্!`,
    "hint.use_coins": `{n} কয়েনে নাও`,
    "hint.not_enough": `যথেষ্ট কয়েন নেই`,
    "hint.balance": `তোমার কাছে {n} কয়েন আছে`,
    "levels.title": `লেভেল বাছাই`,
    "levels.chapter": `অধ্যায় {n}`,
    "levels.range": `লেভেল {a}–{b}`,
    "levels.locked": `লক করা`,
    "levels.prev": `আগের অধ্যায়`,
    "levels.next": `পরের অধ্যায়`,
    "daily.title": `দৈনিক ধাঁধা`,
    "daily.streak": `টানা সমাধান`,
    "daily.best": `সেরা: {s}`,
    "daily.streak_msg": `টানা {n} দিন! উড়তে থাকো!`,
    "daily.play_today": `আজকের ধাঁধা খেলো`,
    "daily.done_today": `আজকের ধাঁধা শেষ!`,
    "daily.next_in": `পরের ধাঁধা {time} পরে`,
    "daily.play_day": `{date}-এর ধাঁধা খেলো`,
    "daily.calendar": `গত ৩০ দিন`,
    "daily.legend_done": `সমাধান`,
    "daily.legend_late": `পরে সমাধান`,
    "daily.legend_missed": `বাদ গেছে`,
    "daily.today": `আজ`,
    "zen.title": `জেন মোড`,
    "zen.subtitle": `অফুরন্ত বোর্ড। হার্টের চিন্তা নেই। শুধু আরাম।`,
    "zen.cleared": `ফাঁকা করা বোর্ড: {n}`,
    "settings.title": `সেটিংস`,
    "settings.section_audio": `শব্দ ও অনুভূতি`,
    "settings.sound": `সাউন্ড ইফেক্ট`,
    "settings.calls": `পাখির ডাক`,
    "settings.music": `মিউজিক`,
    "settings.haptics": `ভাইব্রেশন`,
    "settings.section_display": `ডিসপ্লে`,
    "settings.theme": `থিম`,
    "settings.theme_night": `রাত`,
    "settings.theme_paper": `কাগজ`,
    "settings.high_contrast": `হাই কনট্রাস্ট`,
    "settings.thick_lines": `মোটা রেখা`,
    "settings.reduce_motion": `কম অ্যানিমেশন`,
    "settings.larger_tap": `বড় ট্যাপ এলাকা`,
    "settings.text_size": `লেখার আকার`,
    "settings.language": `ভাষা`,
    "settings.section_more": `আরও`,
    "settings.about": `অ্যাপ পরিচিতি ও লাইসেন্স`,
    "settings.version": `সংস্করণ {v}`,
    "about.title": `অ্যাপ পরিচিতি`,
    "about.body": `Cynora-এর বানানো একটা মৌলিক ধাঁধার খেলা। পাখি, দৃশ্য আর অ্যানিমেশন কোড দিয়ে তৈরি; পাখির ডাকগুলো আসল রেকর্ডিং।`,
    "about.fonts": `ফন্ট`,
    "about.libraries": `ওপেন-সোর্স লাইব্রেরি`,
    "about.view_license": `লাইসেন্স দেখো`,
    "about.license_title": `লাইসেন্স`,
    "about.calls": `পাখির ডাক`,
    "about.calls_note": `xeno-canto.org-এ ভাগ করা আসল রেকর্ডিং। প্রতিটা শব্দ মূল রেকর্ডিংয়ের ছোট একটা অংশ, লাইসেন্স একই আছে।`,
    "about.call_license_text": `{license}
{licenseUrl}

রেকর্ড করেছেন {recordist}, {url}

যা বদলানো হয়েছে: রেকর্ডিংয়ের ছোট একটা অংশ কেটে নেওয়া, ফিল্টার করা আর অন্য ডাকগুলোর সমান জোরে আনা। কাটা অংশটাও একই লাইসেন্সে দেওয়া।`,
    "about.doyel_synth": `গানটা কোডে বানানো: খাঁচার পাখি হিসেবে ধরা হয় বলে এর রেকর্ডিং সুরক্ষিত রাখা হয়।`,
    "about.privacy_policy": `প্রাইভেসি পলিসি`,
    "about.data_note": `সব খেলার তথ্য আপনার ডিভাইসে সংরক্ষিত থাকে। বিজ্ঞাপনের জন্য Google AdMob ব্যবহৃত হয়। সেটিংস থেকে যেকোনো সময় ডেটা মুছে ফেলতে পারেন।`,
    "time.hm": `{h} ঘণ্টা {m} মিনিট`,
    "time.m": `{m} মিনিট`,
    "tip.tap": `যে তীরের সামনে রাস্তা ফাঁকা, সেটায় ট্যাপ করো।`,
    "tip.blocked": `সামনে রাস্তা বন্ধ থাকলে তীর ধাক্কা খেয়ে ফেরে, আর একটা হার্ট যায়।`,
    "tip.chain": `একটা তীর সরালে আরেকটার রাস্তা খুলে যায়। কোনটা আগে, ভেবে দেখো।`,
    "tip.hearts": `তোমার আছে ৩টা হার্ট। ট্যাপ করার আগে রাস্তাটা দেখে নাও!`,
    "tip.hint": `আটকে গেছ? বাল্বে ট্যাপ করো, বেরোতে পারে এমন তীর জ্বলে উঠবে।`,
    "toast.hint_added": `+১ হিন্ট`,
    "a11y.board": `ধাঁধার বোর্ড`,
    "a11y.hearts": `{n}টা হার্ট বাকি`,
    "a11y.coins": `{n} কয়েন`,
    "a11y.hints": `{n}টা হিন্ট`,
    "a11y.stars": `৩টার মধ্যে {n}টা তারা`,
    "a11y.close": `বন্ধ করো`,
    "a11y.pause": `বিরতি`,
    "a11y.settings": `সেটিংস`,
    "settings.show_timer": `টাইমার দেখাও`,
    "a11y.time": `সময়: {t}`,
    "a11y.time_spoken": `{m} মিনিট {s} সেকেন্ড`,
    "win.time": `সময়`,
    "win.par": `লক্ষ্য`,
    "win.score": `পয়েন্ট`,
    "win.base": `মূল`,
    "win.speed": `গতি`,
    "win.clean": `নিখুঁত`,
    "win.new_best": `নতুন রেকর্ড!`,
    "win.hint_halved": `হিন্ট নেওয়ায় গতির বোনাস অর্ধেক`,
    "records.title": `রেকর্ড`,
    "records.total": `মোট পয়েন্ট`,
    "records.fastest": `সবচেয়ে দ্রুত লেভেল`,
    "records.top_scores": `সেরা পয়েন্ট`,
    "records.daily": `দৈনিক ধাঁধা`,
    "records.empty": `একটা লেভেল শেষ করো, প্রথম রেকর্ড হয়ে যাবে।`,
    "records.local_note": `রেকর্ড এই ডিভাইসেই থাকে।`,
    "levels.score": `পয়েন্ট {n}`,
    "a11y.best_time": `সেরা সময় {t}`,
    "a11y.points": `{n} পয়েন্ট`,
    "settings.timer_beeps": `টাইমারের বিপ`,
    "flight.title": `দোয়েল`,
    "flight.level_name": `প্রথম উড়াল`,
    "flight.tip": `সামনে পথ খোলা এমন পাখিতে ট্যাপ করো। ফুর্র্!`,
    "flight.bump_free": `উফ, ওই পথ আটকানো! অন্য একটা পাখি ছুঁয়ে দেখো।`,
    "flight.tip_hearts": `এখন থেকে ধাক্কা খেলে একটা হার্ট কমবে। তোমার আছে ৩টা!`,
    "flight.tip_blocked": `ধাক্কা! আগে সামনের পাখিটাকে ওড়াও।`,
    "flight.left": `আর {n}টা`,
    "flight.win_title": `আকাশ ফাঁকা!`,
    "flight.win_body": `সব দোয়েল উড়ে গেল। ফুর্র্!`,
    "flight.lose_body": `পাখিরা একে অপরের পথ আটকে দিয়েছে। আবার চেষ্টা করবে?`,
    "flight.loading": `পাখিদের জাগানো হচ্ছে…`,
    "flight.no3d": `এই ফোনে 3D দৃশ্য চালু করা গেল না।`,
    "flight.a11y_board": `গাছের গুঁড়িতে বসা পাখিদের বাগান-দ্বীপ`,
    "flight.a11y_bird": `পাখি`,
    "lab.title": `পাখির ল্যাব`,
    "lab.sub": `সব পাখি খেলে দেখো`,
    "lab.title_n": `ল্যাব {n}/{total}`,
    "lab.prev": `আগের বোর্ড`,
    "lab.next": `পরের বোর্ড`,
    "lab.win_body": `সব পাখি উড়ে গেল। পরেরটা খেলবে?`,
    "lab.name.bok": `লম্বা ঠ্যাং`,
    "lab.name.flock": `শালিকের ঝাঁক`,
    "lab.name.crow": `জেদি কাক`,
    "lab.name.owl": `ঘুমকাতুরে পেঁচা`,
    "lab.name.dive": `ডুব!`,
    "lab.name.pair": `টিয়া জুটি`,
    "lab.name.hidden": `লুকোচুরি`,
    "lab.name.wind": `ঝোড়ো দিন`,
    "lab.name.finale": `সবাই মিলে!`,
    "lab.tip.bok": `বক লম্বা: পুরো শরীর পথ আটকায়, তবে শুধু মাথার সামনে পথ খোলা লাগে।`,
    "lab.tip.flock": `শালিক ঝাঁক বেঁধে ওড়ে: একটায় ট্যাপ করো, সবার পথ খোলা থাকতে হবে।`,
    "lab.tip.crow": `কাক ট্যাপে নড়ে না। প্রতিটা পাখি উড়ে গেলে কাকের গোনা কমে।`,
    "lab.tip.owl": `পেঁচা ঘুমিয়ে আছে। একবার ট্যাপে জাগবে, আবার ট্যাপে উড়বে।`,
    "lab.tip.dive": `মাছরাঙা পানিতে বাঁক নেয়, ছোট তীর যেদিকে দেখায় সেদিকে।`,
    "lab.tip.pair": `টিয়া জুটি একসাথে ওড়ে, তাই দুজনের পথই খোলা লাগবে।`,
    "lab.tip.hidden": `কোকিল বাসায় লুকিয়ে আছে। পাশের পাখি ওড়ালে তার পথ দেখা যাবে।`,
    "lab.tip.wind": `দমকা হাওয়া তার ভেতর দিয়ে ওড়া সব পাখিকে ঘুরিয়ে দেয়।`,
    "lab.tip.finale": `সব পাখি একসাথে। ভেবে চিন্তে ওড়াও!`,
    "lab.say.woke": `জেগে উঠেছে! উড়াতে আবার ট্যাপ করো।`,
    "lab.say.crow_one": `এই কাক আরও {n}টা পাখির অপেক্ষায়।`,
    "lab.say.crow_other": `এই কাক আরও {n}টা পাখির অপেক্ষায়।`,
    "lab.say.hidden": `লুকিয়ে আছে! আগে পাশের পাখিটা ওড়াও।`,
    "chapter.bird.1": `দোয়েল`,
    "chapter.bird.2": `বক`,
    "chapter.bird.3": `শালিক`,
    "chapter.bird.4": `কাক`,
    "chapter.bird.5": `পেঁচা`,
    "chapter.bird.6": `মাছরাঙা`,
    "chapter.bird.7": `টিয়া`,
    "chapter.bird.8": `কোকিল`,
    "chapter.bird.9": `বুলবুলি`,
    "chapter.bird.10": `সবাই মিলে`,
    "level.next": `পরের লেভেল`,
    "level.boss": `বস`,
    "level.all_done": `১২০টা লেভেলই শেষ। ফুর্র্!`,
    "flight.undo": `শেষ ট্যাপ ফিরিয়ে নাও`,
    "flight.hint_body": `হিন্ট দেখায় কোন পাখি এখনই উড়তে পারে।`,
    "flight.hint_toast": `এই পাখিটা উড়তে পারে। ফুর্র্!`,
    "home.map": `নদীপথ`,
    "home.album": `পাখির অ্যালবাম`,
    "home.sky": `আকাশ`,
    "home.sky_sub": `অফুরন্ত বোর্ড`,
    "home.after_level": `লেভেল {n}-এর পর`,
    "home.cards": `{n}/{total}টি কার্ড`,
    "home.new": `নতুন!`,
    "home.locked_toast": `এটা খুলতে লেভেল {n} শেষ করো।`,
    "map.title": `নদীপথ`,
    "map.you": `তুমি এখানে`,
    "map.sea": `বঙ্গোপসাগর`,
    "map.card_won": `অ্যালবাম কার্ড পেয়েছ`,
    "map.card_boss": `বসকে হারালেই {bird} কার্ড`,
    "map.stars": `{max}টার মধ্যে {n}টা তারা`,
    "map.stop": `{river}, {place}`,
    "route.river.1": `তিস্তা`,
    "route.place.1": `রংপুর`,
    "route.river.2": `করতোয়া`,
    "route.place.2": `বগুড়া`,
    "route.river.3": `যমুনা`,
    "route.place.3": `সিরাজগঞ্জ`,
    "route.river.4": `পদ্মা`,
    "route.place.4": `গোয়ালন্দ`,
    "route.river.5": `পদ্মা`,
    "route.place.5": `মাওয়া`,
    "route.river.6": `বুড়িগঙ্গা`,
    "route.place.6": `ঢাকা`,
    "route.river.7": `মেঘনা`,
    "route.place.7": `চাঁদপুর`,
    "route.river.8": `কীর্তনখোলা`,
    "route.place.8": `বরিশাল`,
    "route.river.9": `রূপসা`,
    "route.place.9": `খুলনা`,
    "route.river.10": `পশুর`,
    "route.place.10": `সুন্দরবন`,
    "album.title": `পাখির অ্যালবাম`,
    "album.progress": `{total}টির মধ্যে {n}টি কার্ড`,
    "album.locked": `লেভেল {n} জিতলে এই কার্ড পাবে`,
    "album.new": `নতুন`,
    "album.listen": `ডাক শোনো`,
    "album.facts": `জানো কি?`,
    "album.from": `{river} নদীর {place}-এ জেতা`,
    "album.won_title": `নতুন অ্যালবাম কার্ড!`,
    "album.open": `কার্ড দেখো`,
    "album.mystery": `রহস্যময় পাখি`,
    "album.species.1": `ম্যাগপাই রবিন`,
    "album.species.2": `ছোট সাদা বক`,
    "album.species.3": `ভাত শালিক`,
    "album.species.4": `পাতি কাক`,
    "album.species.5": `খুঁড়ুলে পেঁচা`,
    "album.species.6": `ধলাগলা মাছরাঙা`,
    "album.species.7": `সবুজ টিয়া`,
    "album.species.8": `এশীয় কোকিল`,
    "album.species.9": `বাংলা বুলবুলি`,
    "album.species.10": `বাংলাদেশের পাখি`,
    "album.fact.1.1": `বাংলাদেশের জাতীয় পাখি। ঢাকায় দোয়েল চত্বরও আছে।`,
    "album.fact.1.2": `ছেলে দোয়েল চকচকে কালো-সাদা, মেয়ে দোয়েল ধূসর-সাদা।`,
    "album.fact.1.3": `ভোরবেলা মিষ্টি সুরে গান গায় আর লেজ উঁচু করে নাচায়।`,
    "album.fact.2.1": `অগভীর পানিতে চুপ করে দাঁড়িয়ে থাকে, তারপর ধারালো ঠোঁটে খপ করে মাছ ধরে।`,
    "album.fact.2.2": `পা কালো, কিন্তু পায়ের পাতা উজ্জ্বল হলুদ, যেন ছোট্ট চটি।`,
    "album.fact.2.3": `বকেরা উঁচু গাছে দল বেঁধে হইচই করে বাসা বাঁধে।`,
    "album.fact.3.1": `চোখের চারপাশে হলুদ চামড়ার ছোপ দেখে চেনা যায়।`,
    "album.fact.3.2": `লাফিয়ে নয়, লম্বা পা ফেলে হাঁটে।`,
    "album.fact.3.3": `শালিক খুব চালাক, নানা রকম শব্দ নকল করতে পারে।`,
    "album.fact.4.1": `সবচেয়ে বুদ্ধিমান পাখিদের একটি। খাবার পেতে কাক ধাঁধাও সমাধান করে।`,
    "album.fact.4.2": `ঘাড়টা ধূসর, তাই পুরো কালো দাঁড়কাক থেকে আলাদা করে চেনা যায়।`,
    "album.fact.4.3": `সন্ধ্যায় শত শত কাক গাছে জড়ো হয়ে একসাথে ঘুমায়।`,
    "album.fact.5.1": `সাদা ফোঁটাওয়ালা ছোট্ট পেঁচা, প্রায় একটা পেনসিলের সমান লম্বা।`,
    "album.fact.5.2": `রাতে পোকা আর ইঁদুর শিকার করে, দিনে গাছের কোটরে বিশ্রাম নেয়।`,
    "album.fact.5.3": `পেঁচা মাথা প্রায় পুরোটা ঘুরিয়ে পেছনে তাকাতে পারে।`,
    "album.fact.6.1": `উড়লে পিঠটা ঝকঝকে নীল ঝলক দেয়।`,
    "album.fact.6.2": `মাছ তো খায়ই, ব্যাঙ, টিকটিকি আর বড় পোকাও খায়। তাই পানি থেকে দূরেও থাকে।`,
    "album.fact.6.3": `ডাকটা জোরালো, যেন খিলখিল করে হাসছে।`,
    "album.fact.7.1": `বড় ছেলে টিয়ার গলায় কালো-গোলাপি একটা মালা থাকে।`,
    "album.fact.7.2": `বাঁকা শক্ত ঠোঁটে বীজ আর বাদাম ভাঙে।`,
    "album.fact.7.3": `টিয়ারা দল বেঁধে জোরে ডাকতে ডাকতে খুব দ্রুত ওড়ে।`,
    "album.fact.8.1": `কুহু কুহু ডাক শুনলেই বোঝা যায় বসন্ত এসেছে।`,
    "album.fact.8.2": `ছেলে কোকিল চকচকে কালো, চোখ লাল; মেয়ে কোকিল বাদামি, গায়ে সাদা ফোঁটা।`,
    "album.fact.8.3": `কোকিল কাকের বাসায় ডিম পাড়ে, আর কাকই ছানা বড় করে!`,
    "album.fact.9.1": `লেজের নিচে উজ্জ্বল লাল ছোপ খুঁজে দেখো।`,
    "album.fact.9.2": `মাথায় ছোট্ট কালো ঝুঁটি।`,
    "album.fact.9.3": `ফল, ফুলের মধু আর পোকা খেতে ভালোবাসে, রোজ বাগানে আসে।`,
    "album.fact.10.1": `বাংলাদেশে প্রায় ৭০০ রকমের পাখি আছে।`,
    "album.fact.10.2": `প্রতি শীতে অনেক দূর উত্তর থেকে হাঁস আর জলচর পাখি নদী আর হাওরে উড়ে আসে।`,
    "album.fact.10.3": `পৃথিবীর সবচেয়ে বড় ম্যানগ্রোভ বন সুন্দরবনে এদের অনেকের বাড়ি।`,
    "daily.expert": `শুক্রবার: কঠিন ধাঁধা`,
    "daily.expert_body": `শুক্রবারের বোর্ড একটু কঠিন। সময় নিয়ে খেলো!`,
    "daily.making": `ধাঁধা তৈরি হচ্ছে…`,
    "daily.win_body": `কাল আবার নতুন ধাঁধা আসবে।`,
    "daily.reward": `আজকের ধাঁধা মেলালে +১ হিন্ট।`,
    "daily.replay": `আবার খেলো`,
    "sky.title": `আকাশ`,
    "sky.board": `আকাশ {n}`,
    "sky.sub": `তোমার চেনা সব পাখি নিয়ে অফুরন্ত বোর্ড। ধাক্কা লাগলেও হার্ট যায় না।`,
    "sky.tip": `এখানে ধাক্কায় হার্ট যায় না। আরাম করে খেলো!`,
    "sky.bump": `ধাক্কা! এখানে হার্ট যায় না।`,
    "sky.next": `পরের বোর্ড`,
    "sky.cleared_one": `{n}টি বোর্ড ফাঁকা`,
    "sky.cleared_other": `{n}টি বোর্ড ফাঁকা`,
    "sky.reward": `প্রতি ৫টি বোর্ডে একটা হিন্ট।`,
    "sky.making": `নতুন আকাশ আঁকা হচ্ছে…`,
    "win.stars_new": `নতুন সেরা!`,
    "a11y.map_level": `লেভেল {n}`,
    "daily.expert_short": `কঠিন`,
    "gate.title": `বড় কাউকে ডাকো`,
    "gate.body": `এই অংশটা বড়দের জন্য। {a} × {b} কত?`,
    "gate.wrong": `হলো না। বড় কারও সাহায্য নাও।`,
    "lose.watch_ad": `বিজ্ঞাপন দেখুন (+১ প্রাণ)`,
    "lose.revives_left": `এই লেভেলে {n}টি সুযোগ বাকি`,
    "hint.watch_ad": `বিজ্ঞাপন দেখুন (+১ হিন্ট)`,
    "ad.loading": `বিজ্ঞাপন লোড হচ্ছে…`,
    "ad.not_ready": `বিজ্ঞাপন এখন তৈরি নয়। একটু পরে চেষ্টা করুন।`,
    "ad.reward_cancelled": `পুরস্কার পেতে পুরো বিজ্ঞাপন দেখুন।`,
    "ad.reward_heart_ok": `+১ প্রাণ! খেলা চালিয়ে যান!`,
    "ad.reward_hint_ok": `+১ হিন্ট পেয়েছেন!`,
    "settings.notifications": `দৈনিক রিমাইন্ডার`,
    "settings.rate": `গেমটি রেট করুন`,
    "error.load": `লোড করার সময় কিছু ভুল হয়েছে।`,
    "daily_login.title": `দৈনিক পুরস্কার`,
    "daily_login.sub": `প্রতিদিন লগ ইন করে বিনামূল্যে পুরস্কার জিতুন!`,
    "daily_login.day": `দিন {n}`,
    "daily_login.claim": `পুরস্কার নিন`,
    "daily_login.claimed": `আজ নেওয়া হয়েছে`,
    "daily_login.btn": `দৈনিক পুরস্কার`,
    "daily_login.toast_coins": `+{n} কয়েন!`,
    "daily_login.toast_hints": `+{n} হিন্ট!`,
    "daily_login.toast_both": `+{c} কয়েন ও +{h} হিন্ট!`,
    "social.share_score": `স্কোর শেয়ার করুন`,
    "social.share_more": `Instagram / TikTok / আরও`,
    "social.share_msg": `আমি Bird Escape Puzzle-এ {stars} তারা নিয়ে লেভেল {level} জিতেছি! মোট স্কোর: {score}!`,
    "social.share_lb_msg": `Bird Escape Puzzle-এ আমার স্কোর {score} ({stars} তারা)! আমাকে হারাতে পারবে?`,
    "social.copied": `কপি হয়েছে!`,
    "leaderboard.title": `আমার স্কোর`,
    "leaderboard.btn": `স্কোর ও আমন্ত্রণ`,
    "leaderboard.your_score": `আপনার স্কোর: {n}`,
    "leaderboard.you": `আপনি`,
    "leaderboard.pts": `{n} পয়েন্ট`,
    "invite.title": `বন্ধু আমন্ত্রণ ও পুরস্কার`,
    "invite.sub": `কোড শেয়ার করুন! শেয়ারে +{sb} কয়েন এবং কোডে +{c} কয়েন ও {h} হিন্ট পান।`,
    "invite.your_code": `আপনার কোড`,
    "invite.copy": `কপি`,
    "invite.share": `আমন্ত্রণ`,
    "invite.msg": `Bird Escape Puzzle খেলো! আমার কোড {code} ব্যবহার করে ফ্রি পুরস্কার নাও:`,
    "invite.placeholder": `বন্ধুর কোড লিখুন (BIRD-...)`,
    "invite.redeem": `নিন`,
    "invite.already": `আপনি ইতিমধ্যে একটি কোড ব্যবহার করেছেন।`,
    "invite.err_invalid": `সঠিক কোড দিন (যেমন BIRD-ABC123)।`,
    "invite.err_self": `নিজের কোড ব্যবহার করা যাবে না।`,
    "invite.ok": `+{c} কয়েন ও +{h} হিন্ট পেয়েছেন!`,
    "invite.share_bonus": `+{n} শেয়ার বোনাস কয়েন!`,
    "leaderboard.rank": `র‍্যাঙ্ক #{n}`,
    "shop.title": `কয়েন ও হিন্ট শপ`,
    "shop.balance": `{c} কয়েন · {h} হিন্ট`,
    "shop.buy_1": `৩০ কয়েন → +১ হিন্ট`,
    "shop.buy_5": `১২০ কয়েন → +৫ হিন্ট`,
    "shop.ad_coins": `বিজ্ঞাপন দেখুন (+২০ কয়েন)`,
    "shop.ad_hint": `বিজ্ঞাপন দেখুন (+১ হিন্ট)`,
    "shop.coins_ok": `+২০ কয়েন পেয়েছেন!`,
    "settings.delete_data": `আমার ডেটা ও অগ্রগতি মুছুন`,
    "delete.title": `সব ডেটা মুছবেন?`,
    "delete.body": `এই গেমটি সমস্ত ডেটা শুধুমাত্র আপনার ডিভাইসে সংরক্ষণ করে। মুছলে আপনার সমস্ত লেভেল, তারা, কয়েন, হিন্ট, ধারা এবং আমন্ত্রণ কোড স্থায়ীভাবে মুছে যাবে।`,
    "delete.confirm": `হ্যাঁ, সব মুছুন`,
    "delete.done": `সমস্ত ডেটা মুছে ফেলা হয়েছে।`,
    "quests.btn": `দৈনিক মিশন`,
    "quests.title": `দৈনিক মিশন`,
    "quests.sub": `অতিরিক্ত কয়েন ও হিন্ট পেতে দৈনিক লক্ষ্য পূরণ করুন!`,
    "quests.q_win3": `৩টি লেভেল জিতুন`,
    "quests.q_perfect1": `৩ স্টারে ১টি লেভেল শেষ করুন`,
    "quests.q_win5": `৫টি লেভেল জিতুন`,
    "quests.claim": `সংগ্রহ করুন`,
    "quests.claimed": `সংগৃহীত`,
    "ad.double_coins": `বিজ্ঞাপন দেখুন (২গুণ কয়েন: +{n})`,
    "settings.ad_privacy": `বিজ্ঞাপন গোপনীয়তা (GDPR)`,
  },
  x = {
    "app.tagline": `टैप करो, चिड़िया उड़ाओ, फुर्र!`,
    "app.descriptor": `चिड़िया उड़ाओ पहेली`,
    "common.play": `खेलो`,
    "common.next": `आगे`,
    "common.retry": `फिर कोशिश`,
    "common.home": `होम`,
    "common.back": `वापस`,
    "common.close": `बंद करो`,
    "common.ok": `ठीक है`,
    "common.cancel": `रद्द करो`,
    "common.resume": `जारी रखो`,
    "common.restart": `फिर से शुरू`,
    "common.levels": `लेवल`,
    "common.settings": `सेटिंग्स`,
    "common.loading": `लोड हो रहा है…`,
    "common.level": `लेवल {n}`,
    "common.on": `चालू`,
    "common.off": `बंद`,
    "home.daily": `रोज़ की पहेली`,
    "home.zen": `ज़ेन`,
    "home.levels": `लेवल`,
    "home.daily_new": `नई पहेली`,
    "home.daily_done": `आज की हो गई`,
    "home.zen_sub": `दिल की चिंता नहीं`,
    "home.all_done": `सब पूरा!`,
    "streak.days_one": `{n} दिन`,
    "streak.days_other": `{n} दिन`,
    "game.hint": `हिंट`,
    "game.restart": `फिर से शुरू`,
    "game.pause": `रोको`,
    "game.paused": `खेल रुका है`,
    "game.hard": `कठिन`,
    "game.zen_board": `बोर्ड {n}`,
    "game.daily_label": `रोज़ की पहेली`,
    "game.fit": `पूरा बोर्ड`,
    "game.free": `मुफ़्त`,
    "cheer.combo": `फुर्र!`,
    "win.title": `लेवल पार!`,
    "win.perfect": `शानदार!`,
    "win.no_mistakes": `एक भी दिल नहीं गया।`,
    "win.daily_title": `आज की पहेली हल!`,
    "win.zen_title": `बोर्ड साफ़!`,
    "win.next": `अगला लेवल`,
    "win.replay": `फिर खेलो`,
    "win.finished_all": `तुमने सारे लेवल पूरे कर लिए! नए लेवल जल्द आ रहे हैं।`,
    "lose.title": `दिल ख़त्म`,
    "lose.retry": `फिर से कोशिश करो`,
    "hint.title": `हिंट चाहिए?`,
    "hint.body": `हिंट ऐसा तीर दिखाता है जो अभी निकल सकता है।`,
    "hint.toast": `ये वाला निकल सकता है। फुर्र!`,
    "hint.use_coins": `{n} सिक्कों में लो`,
    "hint.not_enough": `सिक्के कम हैं`,
    "hint.balance": `तुम्हारे पास {n} सिक्के हैं`,
    "levels.title": `लेवल चुनो`,
    "levels.chapter": `अध्याय {n}`,
    "levels.range": `लेवल {a}–{b}`,
    "levels.locked": `लॉक है`,
    "levels.prev": `पिछला अध्याय`,
    "levels.next": `अगला अध्याय`,
    "daily.title": `रोज़ की पहेली`,
    "daily.streak": `लगातार दिन`,
    "daily.best": `सबसे अच्छा: {s}`,
    "daily.streak_msg": `लगातार {n} दिन! उड़ते रहो!`,
    "daily.play_today": `आज की पहेली खेलो`,
    "daily.done_today": `आज की पहेली हल हो गई!`,
    "daily.next_in": `अगली पहेली {time} में`,
    "daily.play_day": `{date} की पहेली खेलो`,
    "daily.calendar": `पिछले 30 दिन`,
    "daily.legend_done": `हल की`,
    "daily.legend_late": `बाद में हल की`,
    "daily.legend_missed": `छूट गई`,
    "daily.today": `आज`,
    "zen.title": `ज़ेन मोड`,
    "zen.subtitle": `अनगिनत बोर्ड। दिल की कोई चिंता नहीं। बस सुकून।`,
    "zen.cleared": `साफ़ किए बोर्ड: {n}`,
    "settings.title": `सेटिंग्स`,
    "settings.section_audio": `आवाज़ और एहसास`,
    "settings.sound": `साउंड इफ़ेक्ट`,
    "settings.calls": `चिड़ियों की आवाज़`,
    "settings.music": `संगीत`,
    "settings.haptics": `वाइब्रेशन`,
    "settings.section_display": `डिस्प्ले`,
    "settings.theme": `थीम`,
    "settings.theme_night": `रात`,
    "settings.theme_paper": `काग़ज़`,
    "settings.high_contrast": `हाई कंट्रास्ट`,
    "settings.thick_lines": `मोटी लाइनें`,
    "settings.reduce_motion": `कम एनिमेशन`,
    "settings.larger_tap": `बड़ा टैप एरिया`,
    "settings.text_size": `टेक्स्ट का आकार`,
    "settings.language": `भाषा`,
    "settings.section_more": `और`,
    "settings.about": `ऐप की जानकारी और लाइसेंस`,
    "settings.version": `वर्ज़न {v}`,
    "about.title": `ऐप की जानकारी`,
    "about.body": `Cynora का एक मौलिक पहेली खेल। चिड़ियाँ, दृश्य और एनिमेशन कोड से बने हैं; चिड़ियों की आवाज़ें असली रिकॉर्डिंग हैं।`,
    "about.fonts": `फ़ॉन्ट`,
    "about.libraries": `ओपन-सोर्स लाइब्रेरी`,
    "about.view_license": `लाइसेंस देखो`,
    "about.license_title": `लाइसेंस`,
    "about.calls": `चिड़ियों की आवाज़ें`,
    "about.calls_note": `xeno-canto.org पर साझा की गई असली रिकॉर्डिंग। हर आवाज़ मूल रिकॉर्डिंग का छोटा हिस्सा है और उसका लाइसेंस वही है।`,
    "about.call_license_text": `{license}
{licenseUrl}

रिकॉर्ड किया {recordist} ने, {url}

बदलाव: रिकॉर्डिंग का छोटा हिस्सा काटा गया, फ़िल्टर किया गया और बाकी आवाज़ों जितना तेज़ किया गया। कटा हिस्सा भी उसी लाइसेंस में है।`,
    "about.doyel_synth": `गाना कोड से बना है: पिंजरे के लिए पकड़े जाने की वजह से इसकी रिकॉर्डिंग सुरक्षित रखी जाती है।`,
    "about.privacy_policy": `प्राइवेसी पॉलिसी`,
    "about.data_note": `सारा गेम डेटा केवल आपके डिवाइस पर सहेजा जाता है। विज्ञापनों के लिए Google AdMob का उपयोग होता है। आप सेटिंग्स से कभी भी सारा डेटा हटा सकते हैं।`,
    "time.hm": `{h} घंटे {m} मिनट`,
    "time.m": `{m} मिनट`,
    "tip.tap": `जिस तीर के आगे रास्ता खाली हो, उस पर टैप करो।`,
    "tip.blocked": `रास्ता बंद हो तो तीर टकराकर लौट आता है और एक दिल चला जाता है।`,
    "tip.chain": `एक तीर हटाओ, तो दूसरे का रास्ता खुल जाता है। सोचो, पहले कौन जाए।`,
    "tip.hearts": `तुम्हारे पास 3 दिल हैं। टैप से पहले रास्ता देख लो!`,
    "tip.hint": `अटक गए? बल्ब पर टैप करो, निकल सकने वाला तीर चमक उठेगा।`,
    "toast.hint_added": `+1 हिंट`,
    "a11y.board": `पहेली का बोर्ड`,
    "a11y.hearts": `{n} दिल बाकी`,
    "a11y.coins": `{n} सिक्के`,
    "a11y.hints": `{n} हिंट`,
    "a11y.stars": `3 में से {n} सितारे`,
    "a11y.close": `बंद करो`,
    "a11y.pause": `रोको`,
    "a11y.settings": `सेटिंग्स`,
    "settings.show_timer": `टाइमर दिखाओ`,
    "a11y.time": `समय: {t}`,
    "a11y.time_spoken": `{m} मिनट {s} सेकंड`,
    "win.time": `समय`,
    "win.par": `लक्ष्य`,
    "win.score": `अंक`,
    "win.base": `आधार`,
    "win.speed": `रफ़्तार`,
    "win.clean": `बेदाग़`,
    "win.new_best": `नया रिकॉर्ड!`,
    "win.hint_halved": `हिंट लिया, रफ़्तार बोनस आधा`,
    "records.title": `रिकॉर्ड`,
    "records.total": `कुल अंक`,
    "records.fastest": `सबसे तेज़ लेवल`,
    "records.top_scores": `सबसे ज़्यादा अंक`,
    "records.daily": `रोज़ की पहेली`,
    "records.empty": `एक लेवल पूरा करो, पहला रिकॉर्ड बन जाएगा।`,
    "records.local_note": `रिकॉर्ड इसी डिवाइस पर रहते हैं।`,
    "levels.score": `अंक {n}`,
    "a11y.best_time": `सबसे अच्छा समय {t}`,
    "a11y.points": `{n} अंक`,
    "settings.timer_beeps": `टाइमर की बीप`,
    "flight.title": `दोयेल`,
    "flight.level_name": `पहली उड़ान`,
    "flight.tip": `जिस चिड़िया के आगे रास्ता खुला हो, उसे टैप करो। फुर्र!`,
    "flight.bump_free": `उफ़, वह रास्ता बंद है! कोई दूसरी चिड़िया छूकर देखो।`,
    "flight.tip_hearts": `अब से टकराने पर एक दिल कम होगा। तुम्हारे पास 3 हैं!`,
    "flight.tip_blocked": `टक्कर! पहले आगे वाली चिड़िया उड़ाओ।`,
    "flight.left": `{n} बाकी`,
    "flight.win_title": `आसमान साफ़!`,
    "flight.win_body": `सारी दोयेल उड़ गईं। फुर्र!`,
    "flight.lose_body": `चिड़ियाँ एक-दूसरे के रास्ते में आ गईं। फिर कोशिश करें?`,
    "flight.loading": `चिड़ियों को जगा रहे हैं…`,
    "flight.no3d": `इस फ़ोन पर 3D दृश्य शुरू नहीं हो सका।`,
    "flight.a11y_board": `पेड़ के ठूँठों पर बैठी चिड़ियों वाला बगीचा द्वीप`,
    "flight.a11y_bird": `चिड़िया`,
    "lab.title": `चिड़िया लैब`,
    "lab.sub": `हर चिड़िया आज़माओ`,
    "lab.title_n": `लैब {n}/{total}`,
    "lab.prev": `पिछला बोर्ड`,
    "lab.next": `अगला बोर्ड`,
    "lab.win_body": `सारी चिड़ियाँ उड़ गईं। अगला खेलें?`,
    "lab.name.bok": `लंबी टाँगें`,
    "lab.name.flock": `मैना का झुंड`,
    "lab.name.crow": `ज़िद्दी कौआ`,
    "lab.name.owl": `नींद में उल्लू`,
    "lab.name.dive": `डुबकी!`,
    "lab.name.pair": `तोते की जोड़ी`,
    "lab.name.hidden": `लुका-छिपी`,
    "lab.name.wind": `हवा वाला दिन`,
    "lab.name.finale": `सब एक साथ!`,
    "lab.tip.bok": `बगुला लंबा है: पूरा शरीर रास्ता रोकता है, पर सिर्फ़ सिर के आगे रास्ता खुला चाहिए।`,
    "lab.tip.flock": `मैना झुंड में उड़ती हैं: एक पर टैप करो, सबका रास्ता खुला होना चाहिए।`,
    "lab.tip.crow": `कौआ टैप से नहीं हिलता। हर उड़ती चिड़िया से उसकी गिनती घटती है।`,
    "lab.tip.owl": `उल्लू सो रहा है। एक टैप से जागेगा, दूसरे से उड़ेगा।`,
    "lab.tip.dive": `किंगफ़िशर पानी पर मुड़ता है, छोटा तीर जिस तरफ़ दिखाए।`,
    "lab.tip.pair": `तोते की जोड़ी साथ उड़ती है, इसलिए दोनों का रास्ता खुला चाहिए।`,
    "lab.tip.hidden": `कोयल घोंसले में छिपी है। बगल की चिड़िया उड़ाओ, तो उसका रास्ता दिखेगा।`,
    "lab.tip.wind": `हवा का झोंका उसमें उड़ने वाली हर चिड़िया को मोड़ देता है।`,
    "lab.tip.finale": `सारी चिड़ियाँ एक साथ। सोच-समझकर उड़ाओ!`,
    "lab.say.woke": `जाग गया! उड़ाने के लिए फिर टैप करो।`,
    "lab.say.crow_one": `यह कौआ {n} और चिड़िया का इंतज़ार कर रहा है।`,
    "lab.say.crow_other": `यह कौआ {n} और चिड़ियों का इंतज़ार कर रहा है।`,
    "lab.say.hidden": `छिपी है! पहले बगल वाली चिड़िया उड़ाओ।`,
    "chapter.bird.1": `दोयेल`,
    "chapter.bird.2": `बगुला`,
    "chapter.bird.3": `मैना`,
    "chapter.bird.4": `कौआ`,
    "chapter.bird.5": `उल्लू`,
    "chapter.bird.6": `किंगफ़िशर`,
    "chapter.bird.7": `तोता`,
    "chapter.bird.8": `कोयल`,
    "chapter.bird.9": `बुलबुल`,
    "chapter.bird.10": `सब एक साथ`,
    "level.next": `अगला लेवल`,
    "level.boss": `बॉस`,
    "level.all_done": `सारे 120 लेवल पूरे। फुर्र!`,
    "flight.undo": `आख़िरी टैप वापस लो`,
    "flight.hint_body": `हिंट बताता है कि कौन-सी चिड़िया अभी उड़ सकती है।`,
    "flight.hint_toast": `यह चिड़िया उड़ सकती है। फुर्र!`,
    "home.map": `नदी का रास्ता`,
    "home.album": `पक्षी एल्बम`,
    "home.sky": `आसमान`,
    "home.sky_sub": `अनगिनत बोर्ड`,
    "home.after_level": `लेवल {n} के बाद`,
    "home.cards": `{n}/{total} कार्ड`,
    "home.new": `नया!`,
    "home.locked_toast": `इसे खोलने के लिए लेवल {n} पूरा करो।`,
    "map.title": `नदी का रास्ता`,
    "map.you": `तुम यहाँ हो`,
    "map.sea": `बंगाल की खाड़ी`,
    "map.card_won": `एल्बम कार्ड मिल गया`,
    "map.card_boss": `बॉस को हराओ, {bird} कार्ड पाओ`,
    "map.stars": `{max} में से {n} सितारे`,
    "map.stop": `{river}, {place}`,
    "route.river.1": `तीस्ता`,
    "route.place.1": `रंगपुर`,
    "route.river.2": `करतोया`,
    "route.place.2": `बोगुड़ा`,
    "route.river.3": `जमुना`,
    "route.place.3": `सिराजगंज`,
    "route.river.4": `पद्मा`,
    "route.place.4": `गोआलंदो`,
    "route.river.5": `पद्मा`,
    "route.place.5": `मावा`,
    "route.river.6": `बूढ़ीगंगा`,
    "route.place.6": `ढाका`,
    "route.river.7": `मेघना`,
    "route.place.7": `चाँदपुर`,
    "route.river.8": `कीर्तनखोला`,
    "route.place.8": `बरिशाल`,
    "route.river.9": `रूपसा`,
    "route.place.9": `खुलना`,
    "route.river.10": `पशुर`,
    "route.place.10": `सुंदरबन`,
    "album.title": `पक्षी एल्बम`,
    "album.progress": `{total} में से {n} कार्ड`,
    "album.locked": `लेवल {n} जीतो, यह कार्ड पाओ`,
    "album.new": `नया`,
    "album.listen": `आवाज़ सुनो`,
    "album.facts": `क्या तुम जानते हो?`,
    "album.from": `{river} नदी पर {place} में जीता`,
    "album.won_title": `नया एल्बम कार्ड!`,
    "album.open": `कार्ड देखो`,
    "album.mystery": `रहस्यमय पक्षी`,
    "album.species.1": `मैगपाई रॉबिन (दहियल)`,
    "album.species.2": `छोटा बगुला`,
    "album.species.3": `आम मैना`,
    "album.species.4": `घरेलू कौआ`,
    "album.species.5": `चित्तीदार उल्लू`,
    "album.species.6": `सफ़ेद-गला किलकिला`,
    "album.species.7": `लाल-कंठी तोता`,
    "album.species.8": `एशियाई कोयल`,
    "album.species.9": `लाल-पुच्छ बुलबुल`,
    "album.species.10": `बांग्लादेश के पक्षी`,
    "album.fact.1.1": `बांग्लादेश का राष्ट्रीय पक्षी। ढाका में इसके नाम पर दोयेल चौक भी है।`,
    "album.fact.1.2": `नर चमकीला काला-सफ़ेद होता है, मादा स्लेटी-सफ़ेद।`,
    "album.fact.1.3": `सुबह-सुबह मीठा गाना गाता है और पूँछ ऊपर उठाकर नचाता है।`,
    "album.fact.2.1": `उथले पानी में चुपचाप खड़ा रहता है, फिर नुकीली चोंच से झट से मछली पकड़ता है।`,
    "album.fact.2.2": `टाँगें काली, पर पंजे चमकीले पीले, जैसे छोटी चप्पलें।`,
    "album.fact.2.3": `बगुले ऊँचे पेड़ों पर झुंड में शोर मचाते हुए घोंसले बनाते हैं।`,
    "album.fact.3.1": `आँख के चारों ओर पीली खाल का धब्बा देखकर इसे पहचानो।`,
    "album.fact.3.2": `यह फुदकती नहीं, लंबे कदमों से चलती है।`,
    "album.fact.3.3": `मैना बड़ी चतुर है, कई तरह की आवाज़ों की नकल कर लेती है।`,
    "album.fact.4.1": `सबसे होशियार पक्षियों में से एक। खाना पाने के लिए कौआ पहेलियाँ भी सुलझा लेता है।`,
    "album.fact.4.2": `इसकी गर्दन स्लेटी होती है, इसी से यह पूरे काले जंगली कौए से अलग दिखता है।`,
    "album.fact.4.3": `शाम को सैकड़ों कौए पेड़ों पर इकट्ठे होकर साथ सोते हैं।`,
    "album.fact.5.1": `सफ़ेद चित्तियों वाला छोटा उल्लू, लगभग एक पेंसिल जितना लंबा।`,
    "album.fact.5.2": `रात में कीड़े और चूहे पकड़ता है, दिन में पेड़ के खोखल में आराम करता है।`,
    "album.fact.5.3": `उल्लू अपना सिर लगभग पूरा घुमाकर पीछे देख सकता है।`,
    "album.fact.6.1": `उड़ते समय इसकी पीठ चमकीली नीली दमकती है।`,
    "album.fact.6.2": `मछली के साथ मेंढक, छिपकली और बड़े कीड़े भी खाता है, इसलिए पानी से दूर भी रहता है।`,
    "album.fact.6.3": `इसकी आवाज़ ज़ोरदार है, जैसे खिलखिलाकर हँस रहा हो।`,
    "album.fact.7.1": `बड़े नर तोते के गले में काली-गुलाबी कंठी होती है।`,
    "album.fact.7.2": `मुड़ी हुई मज़बूत चोंच से बीज और मेवे तोड़ता है।`,
    "album.fact.7.3": `तोते झुंड में ज़ोर-ज़ोर से बोलते हुए बहुत तेज़ उड़ते हैं।`,
    "album.fact.8.1": `इसकी 'कुहू-कुहू' सुनकर सब जान जाते हैं कि बसंत आ गया।`,
    "album.fact.8.2": `नर चमकीला काला, लाल आँखों वाला; मादा भूरी, सफ़ेद चित्तियों वाली।`,
    "album.fact.8.3": `कोयल कौए के घोंसले में अंडे देती है, और कौए ही बच्चों को पालते हैं!`,
    "album.fact.9.1": `इसकी पूँछ के नीचे चमकीला लाल धब्बा देखो।`,
    "album.fact.9.2": `सिर पर छोटी-सी काली कलगी होती है।`,
    "album.fact.9.3": `फल, फूलों का रस और कीड़े पसंद हैं, रोज़ बगीचे में आती है।`,
    "album.fact.10.1": `बांग्लादेश में लगभग 700 तरह के पक्षी रहते हैं।`,
    "album.fact.10.2": `हर सर्दी में दूर उत्तर से बत्तखें और जलपक्षी यहाँ की नदियों और हावरों में आते हैं।`,
    "album.fact.10.3": `दुनिया के सबसे बड़े मैंग्रोव जंगल, सुंदरबन, में इनमें से कई का घर है।`,
    "daily.expert": `शुक्रवार: मुश्किल पहेली`,
    "daily.expert_body": `शुक्रवार का बोर्ड थोड़ा मुश्किल होता है। आराम से खेलो!`,
    "daily.making": `पहेली बन रही है…`,
    "daily.win_body": `कल नई पहेली आएगी।`,
    "daily.reward": `आज की पहेली हल करो, +1 हिंट पाओ।`,
    "daily.replay": `फिर खेलो`,
    "sky.title": `आसमान`,
    "sky.board": `आसमान {n}`,
    "sky.sub": `तुम्हारे जाने-पहचाने सारे पक्षी, अनगिनत बोर्ड। टकराने पर दिल नहीं जाता।`,
    "sky.tip": `यहाँ टकराने से दिल नहीं जाता। आराम से खेलो!`,
    "sky.bump": `टक्कर! यहाँ दिल नहीं जाता।`,
    "sky.next": `अगला बोर्ड`,
    "sky.cleared_one": `{n} बोर्ड साफ़`,
    "sky.cleared_other": `{n} बोर्ड साफ़`,
    "sky.reward": `हर 5 बोर्ड पर एक हिंट।`,
    "sky.making": `नया आसमान बन रहा है…`,
    "win.stars_new": `नया रिकॉर्ड!`,
    "a11y.map_level": `लेवल {n}`,
    "daily.expert_short": `मुश्किल`,
    "gate.title": `किसी बड़े को बुलाओ`,
    "gate.body": `यह हिस्सा बड़ों के लिए है। {a} × {b} कितना है?`,
    "gate.wrong": `सही नहीं। किसी बड़े की मदद लो।`,
    "lose.watch_ad": `विज्ञापन देखें (+1 दिल)`,
    "lose.revives_left": `इस लेवल में {n} मौके बाकी`,
    "hint.watch_ad": `विज्ञापन देखें (+1 हिंट)`,
    "ad.loading": `विज्ञापन लोड हो रहा है…`,
    "ad.not_ready": `विज्ञापन अभी तैयार नहीं है। थोड़ी देर बाद कोशिश करें।`,
    "ad.reward_cancelled": `इनाम पाने के लिए पूरा विज्ञापन देखें।`,
    "ad.reward_heart_ok": `+1 दिल! खेल जारी रखें!`,
    "ad.reward_hint_ok": `+1 हिंट मिला!`,
    "settings.notifications": `दैनिक रिमाइंडर`,
    "settings.rate": `गेम को रेट करें`,
    "error.load": `लोड करते समय कुछ गड़बड़ हो गई।`,
    "daily_login.title": `दैनिक इनाम`,
    "daily_login.sub": `रोज़ाना लॉग इन करें और मुफ़्त इनाम जीतें!`,
    "daily_login.day": `दिन {n}`,
    "daily_login.claim": `इनाम लें`,
    "daily_login.claimed": `आज ले लिया गया`,
    "daily_login.btn": `दैनिक इनाम`,
    "daily_login.toast_coins": `+{n} सिक्के!`,
    "daily_login.toast_hints": `+{n} हिंट!`,
    "daily_login.toast_both": `+{c} सिक्के और +{h} हिंट!`,
    "social.share_score": `स्कोर शेयर करें`,
    "social.share_more": `Instagram / TikTok / अन्य`,
    "social.share_msg": `मैंने Bird Escape Puzzle में {stars} सितारों के साथ लेवल {level} पार किया! कुल स्कोर: {score}!`,
    "social.share_lb_msg": `Bird Escape Puzzle में मेरा स्कोर {score} ({stars} सितारे) है! क्या आप मुझे हरा सकते हैं?`,
    "social.copied": `कॉपी हो गया!`,
    "leaderboard.title": `मेरा स्कोर`,
    "leaderboard.btn": `स्कोर और आमंत्रण`,
    "leaderboard.your_score": `आपका स्कोर: {n}`,
    "leaderboard.you": `आप`,
    "leaderboard.pts": `{n} अंक`,
    "invite.title": `दोस्तों को बुलाएं और जीतें`,
    "invite.sub": `कोड शेयर करें! शेयर पर +{sb} सिक्के और कोड से +{c} सिक्के व {h} हिंट पाएं।`,
    "invite.your_code": `आपका कोड`,
    "invite.copy": `कॉपी`,
    "invite.share": `आमंत्रित करें`,
    "invite.msg": `Bird Escape Puzzle खेलें! मेरा कोड {code} इस्तेमाल करें और मुफ़्त इनाम पाएं:`,
    "invite.placeholder": `दोस्त का कोड डालें (BIRD-...)`,
    "invite.redeem": `लें`,
    "invite.already": `आप पहले ही रेफरल कोड इस्तेमाल कर चुके हैं।`,
    "invite.err_invalid": `मान्य कोड डालें (जैसे BIRD-ABC123)।`,
    "invite.err_self": `आप अपना खुद का कोड इस्तेमाल नहीं कर सकते।`,
    "invite.ok": `+{c} सिक्के और +{h} हिंट मिले!`,
    "invite.share_bonus": `+{n} शेयर बोनस सिक्के!`,
    "leaderboard.rank": `रैंक #{n}`,
    "shop.title": `सिक्के और हिंट शॉप`,
    "shop.balance": `{c} सिक्के · {h} हिंट`,
    "shop.buy_1": `30 सिक्के → +1 हिंट`,
    "shop.buy_5": `120 सिक्के → +5 हिंट`,
    "shop.ad_coins": `विज्ञापन देखें (+20 सिक्के)`,
    "shop.ad_hint": `विज्ञापन देखें (+1 हिंट)`,
    "shop.coins_ok": `+20 सिक्के मिले!`,
    "settings.delete_data": `मेरा डेटा और प्रगति हटाएं`,
    "delete.title": `सारा डेटा हटाएं?`,
    "delete.body": `यह गेम सारा डेटा केवल आपके डिवाइस पर सहेजता है। हटाने से आपके सभी लेवल, सितारे, सिक्के, हिंट, स्ट्रीक और रेफरल कोड हमेशा के लिए मिट जाएंगे।`,
    "delete.confirm": `हाँ, सब हटाएं`,
    "delete.done": `सारा स्थानीय डेटा हटा दिया गया।`,
    "quests.btn": `दैनिक मिशन`,
    "quests.title": `दैनिक मिशन`,
    "quests.sub": `अतिरिक्त सिक्के और संकेत पाने के लिए दैनिक लक्ष्य पूरे करें!`,
    "quests.q_win3": `3 लेवल जीतें`,
    "quests.q_perfect1": `3 स्टार के साथ 1 लेवल पूरा करें`,
    "quests.q_win5": `5 लेवल जीतें`,
    "quests.claim": `लें`,
    "quests.claimed": `लिया गया`,
    "ad.double_coins": `विज्ञापन देखें (2x सिक्के: +{n})`,
    "settings.ad_privacy": `विज्ञापन गोपनीयता (GDPR)`,
  },
  __tr = {
    "app.tagline": `Kuşlara dokun. Gökyüzünü aç. Fırr!`,
    "app.descriptor": `Kuş Bulmaca Oyunu`,
    "common.play": `Oyna`,
    "common.next": `İleri`,
    "common.retry": `Tekrar dene`,
    "common.home": `Ana sayfa`,
    "common.back": `Geri`,
    "common.close": `Kapat`,
    "common.ok": `Tamam`,
    "common.cancel": `İptal`,
    "common.resume": `Devam et`,
    "common.restart": `Yeniden başlat`,
    "common.levels": `Bölümler`,
    "common.settings": `Ayarlar`,
    "common.loading": `Yükleniyor…`,
    "common.level": `Bölüm {n}`,
    "common.on": `Açık`,
    "common.off": `Kapalı`,
    "home.daily": `Günlük`,
    "home.zen": `Zen`,
    "home.levels": `Bölümler`,
    "home.daily_new": `Yeni bulmaca`,
    "home.daily_done": `Bugün çözüldü`,
    "home.zen_sub": `Can yok`,
    "home.all_done": `Hepsi tamam!`,
    "streak.days_one": `{n} gün`,
    "streak.days_other": `{n} gün`,
    "game.hint": `İpucu`,
    "game.restart": `Yeniden başlat`,
    "game.pause": `Duraklat`,
    "game.paused": `Duraklatıldı`,
    "game.hard": `Zor`,
    "game.zen_board": `Tahta {n}`,
    "game.daily_label": `Günlük bulmaca`,
    "game.fit": `Tüm tahta`,
    "game.free": `Serbest`,
    "cheer.combo": `Fırr!`,
    "win.title": `Bölüm geçildi!`,
    "win.perfect": `Mükemmel!`,
    "win.no_mistakes": `Hiç can kaybetmedin.`,
    "win.daily_title": `Günlük çözüldü!`,
    "win.zen_title": `Tahta temizlendi!`,
    "win.next": `Sonraki bölüm`,
    "win.replay": `Tekrar oyna`,
    "win.finished_all": `Tüm bölümleri geçtin! Yenileri yolda.`,
    "lose.title": `Canın bitti`,
    "lose.retry": `Tekrar dene`,
    "lose.watch_ad": `Reklam izle (+1 Can)`,
    "lose.revives_left": `Bu bölümde {n} hak kaldı`,
    "hint.title": `İpucu ister misin?`,
    "hint.body": `İpucu, şu an uçabilecek bir kuşu işaretler.`,
    "hint.toast": `Bu kuş uçabilir. Fırr!`,
    "hint.use_coins": `{n} altın kullan`,
    "hint.watch_ad": `Reklam izle (+1 İpucu)`,
    "hint.not_enough": `Yeterli altın yok`,
    "hint.balance": `{n} altının var`,
    "ad.loading": `Reklam yükleniyor…`,
    "ad.not_ready": `Reklam şu an hazır değil. Biraz sonra tekrar dene.`,
    "ad.reward_cancelled": `Ödülü almak için reklamı sonuna kadar izle.`,
    "ad.reward_heart_ok": `+1 can! Devam et!`,
    "ad.reward_hint_ok": `+1 ipucu kazandın!`,
    "levels.title": `Bölümler`,
    "levels.chapter": `Kısım {n}`,
    "levels.range": `Bölümler {a}–{b}`,
    "levels.locked": `Kilitli`,
    "levels.prev": `Önceki kısım`,
    "levels.next": `Sonraki kısım`,
    "daily.title": `Günlük bulmaca`,
    "daily.streak": `Güncel seri`,
    "daily.best": `En iyi: {s}`,
    "daily.streak_msg": `{n} günlük seri. Uçmaya devam!`,
    "daily.play_today": `Bugünün bulmacasını oyna`,
    "daily.done_today": `Bugünün bulmacası: çözüldü!`,
    "daily.next_in": `Sonraki bulmaca: {time}`,
    "daily.play_day": `{date} oyna`,
    "daily.calendar": `Son 30 gün`,
    "daily.legend_done": `Çözüldü`,
    "daily.legend_late": `Sonradan çözüldü`,
    "daily.legend_missed": `Kaçırıldı`,
    "daily.today": `Bugün`,
    "zen.title": `Zen`,
    "zen.subtitle": `Sonsuz tahtalar. Can yok. Sadece rahatla.`,
    "zen.cleared": `Temizlenen tahta: {n}`,
    "settings.title": `Ayarlar`,
    "settings.section_audio": `Ses ve titreşim`,
    "settings.sound": `Ses efektleri`,
    "settings.calls": `Kuş sesleri`,
    "settings.music": `Müzik`,
    "settings.haptics": `Titreşim`,
    "settings.section_display": `Görünüm`,
    "settings.theme": `Tema`,
    "settings.theme_night": `Gece`,
    "settings.theme_paper": `Kâğıt`,
    "settings.high_contrast": `Yüksek kontrast`,
    "settings.thick_lines": `Kalın çizgiler`,
    "settings.reduce_motion": `Hareketi azalt`,
    "settings.larger_tap": `Geniş dokunma alanı`,
    "settings.text_size": `Yazı boyutu`,
    "settings.language": `Dil`,
    "settings.section_more": `Diğer`,
    "settings.about": `Hakkında ve lisanslar`,
    "settings.version": `Sürüm {v}`,
    "about.title": `Hakkında`,
    "about.body": `Cynora tarafından geliştirilen özgün bir bulmaca oyunu. Kuşlar, sahneler ve animasyonlar kodla üretilmiştir; kuş sesleri gerçek kayıtlardır.`,
    "about.fonts": `Yazı tipleri`,
    "about.libraries": `Açık kaynak kütüphaneler`,
    "about.view_license": `Lisansı görüntüle`,
    "about.license_title": `Lisans`,
    "about.calls": `Kuş sesleri`,
    "about.calls_note": `xeno-canto.org üzerinde paylaşılan gerçek kayıtlar. Her ses orijinal kaydın kısa bir kesitidir ve kendi lisansını korur.`,
    "about.call_license_text": `{license}
{licenseUrl}

Kayıt: {recordist}, {url}

Değişiklikler: kaydın kısa bir kesiti alındı, filtrelendi ve diğer seslerle aynı seviyeye getirildi. Kesit aynı lisansla paylaşılır.`,
    "about.doyel_synth": `Kodla üretilen ötüş: kuş kafes ticareti için yakalandığından kayıtları koruma altındadır.`,
    "about.privacy_policy": `Gizlilik ve KVKK politikası`,
    "about.data_note": `Oyun verileriniz yalnızca cihazınızda saklanır (sunucuda hesap tutulmaz). Reklamlar Google AdMob ile sunulur. Tüm verileri Ayarlar’dan silebilirsiniz.`,
    "time.hm": `{h} sa {m} dk`,
    "time.m": `{m} dk`,
    "tip.tap": `Önü açık bir oka dokun.`,
    "tip.blocked": `Önü kapalı oklar geri döner ve 1 can götürür.`,
    "tip.chain": `Bir oku göndererek diğerinin yolunu aç.`,
    "tip.hearts": `3 canın var. Dokunmadan önce iyi bak!`,
    "tip.hint": `Takıldın mı? Uçabilen bir kuşu görmek için ampule dokun.`,
    "toast.hint_added": `+1 ipucu`,
    "a11y.board": `Bulmaca tahtası`,
    "a11y.hearts": `{n} can kaldı`,
    "a11y.coins": `{n} altın`,
    "a11y.hints": `{n} ipucu`,
    "a11y.stars": `3 üzerinden {n} yıldız`,
    "a11y.close": `Kapat`,
    "a11y.pause": `Duraklat`,
    "a11y.settings": `Ayarlar`,
    "settings.show_timer": `Sayacı göster`,
    "a11y.time": `Süre: {t}`,
    "a11y.time_spoken": `{m} dk {s} sn`,
    "win.time": `Süre`,
    "win.par": `Hedef`,
    "win.score": `Puan`,
    "win.base": `Temel`,
    "win.speed": `Hız`,
    "win.clean": `Hatasız`,
    "win.new_best": `Yeni rekor!`,
    "win.hint_halved": `İpucu kullanıldı: hız bonusu yarıya indi`,
    "records.title": `Rekorlar`,
    "records.total": `Toplam puan`,
    "records.fastest": `En hızlı bölümler`,
    "records.top_scores": `En yüksek puanlar`,
    "records.daily": `Günlük bulmacalar`,
    "records.empty": `İlk rekorunu kırmak için bir bölüm bitir.`,
    "records.local_note": `Rekorlar bu cihazda saklanır.`,
    "levels.score": `Puan {n}`,
    "a11y.best_time": `En iyi süre {t}`,
    "a11y.points": `{n} puan`,
    "settings.timer_beeps": `Süre sesleri`,
    "flight.title": `Doyel`,
    "flight.level_name": `İlk uçuş`,
    "flight.tip": `Önü açık bir kuşa dokun. Fırr!`,
    "flight.bump_free": `Hop, o yol kapalı! Başka bir kuş dene.`,
    "flight.tip_hearts": `Artık her çarpma 1 can götürür. 3 canın var!`,
    "flight.tip_blocked": `Çarptı! Önce önündeki kuşu uçur.`,
    "flight.left": `{n} kaldı`,
    "flight.win_title": `Gökyüzü açıldı!`,
    "flight.win_body": `Bütün kuşlar uçtu. Fırr!`,
    "flight.lose_body": `Kuşlar birbirinin yoluna çıktı. Tekrar deneyelim mi?`,
    "flight.loading": `Kuşlar uyandırılıyor…`,
    "flight.no3d": `Bu cihaz 3D görünümü başlatamadı.`,
    "flight.a11y_board": `Kütüklerin üzerinde kuşlar olan bir bahçe adası`,
    "flight.a11y_bird": `Kuş`,
    "lab.title": `Kuş laboratuvarı`,
    "lab.sub": `Her kuşu dene`,
    "lab.title_n": `Lab {n}/{total}`,
    "lab.prev": `Önceki tahta`,
    "lab.next": `Sonraki tahta`,
    "lab.win_body": `Tüm kuşlar uçtu. Sıradakine hazır mısın?`,
    "lab.name.bok": `Uzun bacak`,
    "lab.name.flock": `Sığırcık sürüsü`,
    "lab.name.crow": `İnatçı karga`,
    "lab.name.owl": `Uykulu baykuş`,
    "lab.name.dive": `Dalış!`,
    "lab.name.pair": `Papağan çifti`,
    "lab.name.hidden": `Saklambaç`,
    "lab.name.wind": `Rüzgârlı gün`,
    "lab.name.finale": `Herkes!`,
    "lab.tip.bok": `Balıkçıl uzundur: tüm gövdesi yolu kapatır ama uçmak için sadece başının önü açık olmalıdır.`,
    "lab.tip.flock": `Sığırcıklar sürüyle uçar: birine dokununca hepsinin önü açık olmalıdır.`,
    "lab.tip.crow": `Kargalar dokununca kıpırdamaz. Uçan her kuş geri sayımı düşürür.`,
    "lab.tip.owl": `Baykuşlar uykuda. Uyandırmak için bir kez, uçurmak için tekrar dokun.`,
    "lab.tip.dive": `Yalıçapkınları su üzerinde küçük okun gösterdiği yöne döner.`,
    "lab.tip.pair": `Papağan çiftleri birlikte uçar, bu yüzden ikisinin de yolu açık olmalıdır.`,
    "lab.tip.hidden": `Kukular yuvalarda saklanır. Yolunu görmek için yanındaki bir kuşu uçur.`,
    "lab.tip.wind": `Rüzgâr esintisi içine giren her kuşun yönünü değiştirir.`,
    "lab.tip.finale": `Bütün kuşlar bir arada. Yolunu iyi planla!`,
    "lab.say.woke": `Uyandı! Uçurmak için tekrar dokun.`,
    "lab.say.crow_one": `Bu karga {n} kuş daha bekliyor.`,
    "lab.say.crow_other": `Bu karga {n} kuş daha bekliyor.`,
    "lab.say.hidden": `Saklı! Önce yanındaki bir kuşu uçur.`,
    "chapter.bird.1": `Doyel`,
    "chapter.bird.2": `Balıkçıl`,
    "chapter.bird.3": `Sığırcık`,
    "chapter.bird.4": `Karga`,
    "chapter.bird.5": `Baykuş`,
    "chapter.bird.6": `Yalıçapkını`,
    "chapter.bird.7": `Papağan`,
    "chapter.bird.8": `Kuku`,
    "chapter.bird.9": `Bülbül`,
    "chapter.bird.10": `Herkes`,
    "level.next": `Sonraki bölüm`,
    "level.boss": `Boss`,
    "level.all_done": `120 bölümün tamamını geçtin. Fırr!`,
    "flight.undo": `Son hamleyi geri al`,
    "flight.hint_body": `İpucu, şu an uçabilecek bir kuşu gösterir.`,
    "flight.hint_toast": `Bu kuş uçabilir. Fırr!`,
    "home.map": `Nehir haritası`,
    "home.album": `Kuş albümü`,
    "home.sky": `Gökyüzü`,
    "home.sky_sub": `Sonsuz tahtalar`,
    "home.after_level": `{n}. bölümden sonra`,
    "home.cards": `{n}/{total} kart`,
    "home.new": `Yeni!`,
    "home.locked_toast": `Bunu açmak için {n}. bölümü geç.`,
    "map.title": `Nehir rotası`,
    "map.you": `Buradasın`,
    "map.sea": `Bengal Körfezi`,
    "map.card_won": `Albüm kartı kazanıldı`,
    "map.card_boss": `{bird} kartını kazanmak için boss'u yen`,
    "map.stars": `{max} yıldızdan {n}`,
    "map.stop": `{river}, {place}`,
    "route.river.1": `Teesta`,
    "route.place.1": `Rangpur`,
    "route.river.2": `Karatoya`,
    "route.place.2": `Bogura`,
    "route.river.3": `Jamuna`,
    "route.place.3": `Sirajganj`,
    "route.river.4": `Padma`,
    "route.place.4": `Goalundo`,
    "route.river.5": `Padma`,
    "route.place.5": `Mawa`,
    "route.river.6": `Buriganga`,
    "route.place.6": `Dakka`,
    "route.river.7": `Meghna`,
    "route.place.7": `Chandpur`,
    "route.river.8": `Kirtankhola`,
    "route.place.8": `Barishal`,
    "route.river.9": `Rupsha`,
    "route.place.9": `Khulna`,
    "route.river.10": `Pashur`,
    "route.place.10": `Sundarbans`,
    "album.title": `Kuş albümü`,
    "album.progress": `{total} karttan {n}`,
    "album.locked": `Bu kartı kazanmak için {n}. bölümü geç`,
    "album.new": `Yeni`,
    "album.listen": `Sesini dinle`,
    "album.facts": `Biliyor muydun?`,
    "album.from": `{place} yakınlarında, {river} üzerinde kazanıldı`,
    "album.won_title": `Yeni albüm kartı!`,
    "album.open": `Kartı gör`,
    "album.mystery": `Gizemli bir kuş`,
    "album.species.1": `Doğu Saksağan-Kızılgerdanı`,
    "album.species.2": `Küçük Ak Balıkçıl`,
    "album.species.3": `Çoban Sığırcığı`,
    "album.species.4": `Ev Kargası`,
    "album.species.5": `Benekli Küçük Baykuş`,
    "album.species.6": `İzmir Yalıçapkını`,
    "album.species.7": `Yeşil Papağan`,
    "album.species.8": `Asya Kukusu`,
    "album.species.9": `Kızıl Kuyruklu Bülbül`,
    "album.species.10": `Bangladeş Kuşları`,
    "album.fact.1.1": `Bangladeş'in ulusal kuşu. Dakka'da bir Doyel Meydanı bile var.`,
    "album.fact.1.2": `Erkeği parlak siyah-beyaz, dişisi gri-beyazdır.`,
    "album.fact.1.3": `Şafak vakti tatlı şarkılar söyler ve kuyruğunu yukarı diker.`,
    "album.fact.2.1": `Sığ suda kıpırdamadan bekler, sonra keskin gagasıyla balığı yakalar.`,
    "album.fact.2.2": `Bacakları siyah ama ayakları küçük terlikler gibi parlak sarıdır.`,
    "album.fact.2.3": `Balıkçıllar yüksek ağaçlarda kalabalık ve gürültülü gruplar hâlinde yuva yapar.`,
    "album.fact.3.1": `Gözünün çevresindeki sarı deri lekesine dikkat et.`,
    "album.fact.3.2": `Zıplamak yerine uzun adımlarla yürür.`,
    "album.fact.3.3": `Sığırcıklar çok zeki taklitçilerdir: pek çok sesi taklit edebilirler.`,
    "album.fact.4.1": `En zeki kuşlardan biri: kargalar yiyecek için bulmaca bile çözer.`,
    "album.fact.4.2": `Gri boynu onu tamamen siyah orman kargasından ayırır.`,
    "album.fact.4.3": `Alacakaranlıkta yüzlerce karga birlikte uyumak için ağaçlarda toplanır.`,
    "album.fact.5.1": `Yaklaşık bir kalem boyunda, beyaz benekli küçük bir baykuş.`,
    "album.fact.5.2": `Gece böcek ve fare avlar, gündüz ağaç kovuklarında dinlenir.`,
    "album.fact.5.3": `Bir baykuş arkasına bakmak için başını neredeyse tamamen çevirebilir.`,
    "album.fact.6.1": `Uçarken sırtı parlak mavi renkte parlar.`,
    "album.fact.6.2": `Balığın yanı sıra kurbağa, kertenkele ve büyük böcek de yer; sudan uzakta da yaşar.`,
    "album.fact.6.3": `Ötüşü kahkaha atar gibi güçlü bir çığlık şeklindedir.`,
    "album.fact.7.1": `Yetişkin erkeklerin boynunda siyah ve pembe bir halka bulunur.`,
    "album.fact.7.2": `Güçlü kanca gagası tohumları ve kuruyemişleri kırar.`,
    "album.fact.7.3": `Papağanlar gürültülü sürüler hâlinde hızlı uçar.`,
    "album.fact.8.1": `'Ku-uu, ku-uu' ötüşü baharın geldiğini herkese müjdeler.`,
    "album.fact.8.2": `Erkeği parlak siyah ve kırmızı gözlüdür; dişisi kahverengi ve beyaz beneklidir.`,
    "album.fact.8.3": `Kuku yumurtalarını karga yuvasına bırakır, yavruları kargalar büyütür!`,
    "album.fact.9.1": `Kuyruğunun altındaki parlak kırmızı lekeye bak.`,
    "album.fact.9.2": `Başında küçük siyah bir ibik vardır.`,
    "album.fact.9.3": `Meyve, çiçek nektarı ve böcekleri sever; bahçeleri her gün ziyaret eder.`,
    "album.fact.10.1": `Bangladeş yaklaşık 700 kuş türüne ev sahipliği yapar.`,
    "album.fact.10.2": `Her kış uzak kuzeyden ördekler ve su kuşları nehirlerine göç eder.`,
    "album.fact.10.3": `Dünyanın en büyük mangrov ormanı Sundarbans pek çoğunun evidir.`,
    "daily.expert": `Uzman Cuma`,
    "daily.expert_body": `Cumaları daha zor bir tahta gelir. Acele etme!`,
    "daily.making": `Bulmaca hazırlanıyor…`,
    "daily.win_body": `Yarın yeni bir bulmaca gelecek.`,
    "daily.reward": `Bugünün bulmacasını çöz ve +1 ipucu kazan.`,
    "daily.replay": `Tekrar oyna`,
    "sky.title": `Gökyüzü`,
    "sky.board": `Gökyüzü {n}`,
    "sky.sub": `Tanıdığın tüm kuşlarla sonsuz tahtalar. Çarpmalar can götürmez.`,
    "sky.tip": `Burada çarpmak can götürmez. Rahatça oyna!`,
    "sky.bump": `Çarptı! Burada can gitmez.`,
    "sky.next": `Sonraki tahta`,
    "sky.cleared_one": `{n} tahta temizlendi`,
    "sky.cleared_other": `{n} tahta temizlendi`,
    "sky.reward": `Her 5 tahtada 1 ipucu kazanırsın.`,
    "sky.making": `Yeni bir gökyüzü çiziliyor…`,
    "win.stars_new": `Yeni rekor!`,
    "a11y.map_level": `Bölüm {n}`,
    "daily.expert_short": `Uzman`,
    "gate.title": `Bir büyüğüne sor`,
    "gate.body": `Bu bölüm büyükler içindir. {a} × {b} kaç eder?`,
    "gate.wrong": `Olmadı. Bir büyüğünden yardım iste.`,
    "settings.notifications": `Günlük bildirimler`,
    "settings.rate": `Uygulamayı değerlendir`,
    "error.load": `Yüklenirken bir hata oluştu.`,
    "daily_login.title": `Günlük Giriş Ödülü`,
    "daily_login.sub": `Her gün giriş yap, serini büyüt ve ücretsiz ödüller kazan!`,
    "daily_login.day": `{n}. Gün`,
    "daily_login.claim": `Ödülü Al`,
    "daily_login.claimed": `Bugün alındı`,
    "daily_login.btn": `Günlük ödüller`,
    "daily_login.toast_coins": `+{n} altın!`,
    "daily_login.toast_hints": `+{n} ipucu!`,
    "daily_login.toast_both": `+{c} altın ve +{h} ipucu!`,
    "social.share_score": `Skorunu paylaş`,
    "social.share_more": `Instagram / TikTok / Diğer`,
    "social.share_msg": `Bird Escape Puzzle'da {level}. bölümü {stars} yıldızla geçtim! Toplam Puanım: {score}. Beni geçebilir misin?`,
    "social.share_lb_msg": `Bird Escape Puzzle'da toplam puanım {score} ({stars} yıldız)! Beni geçebilir misin?`,
    "social.copied": `Kopyalandı!`,
    "leaderboard.title": `Puanım`,
    "leaderboard.btn": `Puan & Davet`,
    "leaderboard.your_score": `Puanın: {n}`,
    "leaderboard.you": `Sen`,
    "leaderboard.pts": `{n} puan`,
    "invite.title": `Arkadaşını Davet Et & Kazan`,
    "invite.sub": `Kodunu paylaş! Paylaşımda +{sb} altın, davet koduyla +{c} altın ve {h} ipucu kazan.`,
    "invite.your_code": `Davet kodun`,
    "invite.copy": `Kopyala`,
    "invite.share": `Davet Et`,
    "invite.msg": `Bird Escape Puzzle'a katıl! Davet kodum {code} ile ücretsiz ödül kazan:`,
    "invite.placeholder": `Arkadaş kodu gir (BIRD-...)`,
    "invite.redeem": `Al`,
    "invite.already": `Zaten bir davet kodu kullandın.`,
    "invite.err_invalid": `Geçerli bir kod gir (örn. BIRD-ABC123).`,
    "invite.err_self": `Kendi davet kodunu kullanamazsın.`,
    "invite.ok": `+{c} altın ve +{h} ipucu kazanıldı!`,
    "invite.share_bonus": `+{n} paylaşım bonusu!`,
    "leaderboard.rank": `Sıran #{n}`,
    "shop.title": `Altın & İpucu Mağazası`,
    "shop.balance": `{c} altın · {h} ipucu`,
    "shop.buy_1": `30 altın → +1 İpucu`,
    "shop.buy_5": `120 altın → +5 İpucu`,
    "shop.ad_coins": `Reklam izle (+20 Altın)`,
    "shop.ad_hint": `Reklam izle (+1 İpucu)`,
    "shop.coins_ok": `+20 altın kazanıldı!`,
    "settings.delete_data": `Verilerimi ve ilerlemeyi sil`,
    "delete.title": `Tüm Veriler Silinsin mi?`,
    "delete.body": `Bu oyun tüm verileri yalnızca cihazınızda saklar (sunucuda hesap tutulmaz). Silme işlemi tüm bölümleri, yıldızları, altınları, ipuçlarını, seriyi ve davet kodunu kalıcı olarak siler.`,
    "delete.confirm": `Evet, Tüm Verileri Sil`,
    "delete.done": `Tüm yerel veriler silindi.`,
    "quests.btn": `Günlük görevler`,
    "quests.title": `Günlük Görevler`,
    "quests.sub": `Ekstra coin ve ipucu kazanmak için günlük hedefleri tamamla!`,
    "quests.q_win3": `3 bölüm kazan`,
    "quests.q_perfect1": `1 bölümü 3 yıldızla tamamla`,
    "quests.q_win5": `5 bölüm kazan`,
    "quests.claim": `Al`,
    "quests.claimed": `Alındı`,
    "ad.double_coins": `Reklam izle (2x Coin: +{n})`,
    "settings.ad_privacy": `Reklam gizliliği (GDPR)`,
  },
  ee = [
    `en`,
    `tr`,
    `es`,
    `pt`,
    `de`,
    `fr`,
    `it`,
    `ru`,
    `ja`,
    `ko`,
    `zh-CN`,
    `zh-TW`,
    `ar`,
    `id`,
    `vi`,
    `th`,
    `pl`,
    `hi`,
    `bn`,
  ],
  S = {
    en: `English`,
    tr: `Türkçe`,
    es: `Español`,
    pt: `Português`,
    de: `Deutsch`,
    fr: `Français`,
    it: `Italiano`,
    ru: `Русский`,
    ja: `日本語`,
    ko: `한국어`,
    "zh-CN": `简体中文`,
    "zh-TW": `繁體中文`,
    ar: `العربية`,
    id: `Bahasa Indonesia`,
    vi: `Tiếng Việt`,
    th: `ภาษาไทย`,
    pl: `Polski`,
    hi: `हिन्दी`,
    bn: `বাংলা`,
  },
  C = {
    en: y,
    tr: __tr,
    es: __XL.es,
    pt: __XL.pt,
    de: __XL.de,
    fr: __XL.fr,
    it: __XL.it,
    ru: __XL.ru,
    ja: __XL.ja,
    ko: __XL.ko,
    "zh-CN": __XL[`zh-CN`],
    "zh-TW": __XL[`zh-TW`],
    ar: __XL.ar,
    id: __XL.id,
    vi: __XL.vi,
    th: __XL.th,
    pl: __XL.pl,
    hi: x,
    bn: b,
  },
  te = {
    en: `en`,
    tr: `tr-TR`,
    es: `es-ES`,
    pt: `pt-BR`,
    de: `de-DE`,
    fr: `fr-FR`,
    it: `it-IT`,
    ru: `ru-RU`,
    ja: `ja-JP`,
    ko: `ko-KR`,
    "zh-CN": `zh-CN`,
    "zh-TW": `zh-TW`,
    ar: `ar-SA`,
    id: `id-ID`,
    vi: `vi-VN`,
    th: `th-TH`,
    pl: `pl-PL`,
    hi: `hi-IN`,
    bn: `bn-BD`,
  },
  w = `en`,
  T = null,
  ne = null;
function re(e) {
  for (let t of e ?? []) {
    let n = t.toLowerCase().replace(/_/g, `-`);
    if (n.startsWith(`zh`)) {
      if (n.includes(`hant`) || n.includes(`tw`) || n.includes(`hk`) || n.includes(`mo`)) return `zh-TW`;
      return `zh-CN`;
    }
    let r = n.split(`-`)[0];
    if (ie(r)) return r;
  }
  return `en`;
}
function ie(e) {
  return ee.includes(e);
}
function ae(e) {
  ((w = e), (T = null), (ne = null));
  if (typeof document < `u` && document.documentElement) {
    document.documentElement.dir = e === `ar` ? `rtl` : `ltr`;
    document.documentElement.lang = te[e] || e;
  }
}
function oe() {
  return w;
}
function se(e, t) {
  return t
    ? e.replace(/\{(\w+)\}/g, (e, n) => {
        let r = t[n];
        return r === void 0 ? e : typeof r == `number` ? D(r) : r;
      })
    : e;
}
function E(e, t) {
  return se(C[w][e] ?? C.en[e] ?? e, t);
}
function ce(e, t, n) {
  if (!ne)
    try {
      ne = new Intl.PluralRules(te[w]);
    } catch {
      ne = new Intl.PluralRules(`en`);
    }
  let r = `${e}_${ne.select(t)}`,
    i = C[w];
  return se(i[r] ?? i[`${e}_other`] ?? C.en[`${e}_other`] ?? e, { n: t, ...n });
}
function D(e) {
  if (!T)
    try {
      T = new Intl.NumberFormat(te[w], { maximumFractionDigits: 0 });
    } catch {
      T = new Intl.NumberFormat(`en`);
    }
  return T.format(e);
}
function le(e, t) {
  try {
    return new Intl.DateTimeFormat(te[w], t).format(e);
  } catch {
    return e.toDateString();
  }
}
function ue(e) {
  let t = Math.max(1, Math.ceil(e / 6e4)),
    n = Math.floor(t / 60),
    r = t % 60;
  return n > 0 ? E(`time.hm`, { h: n, m: r }) : E(`time.m`, { m: r });
}
var O = {
    startHints: 3,
    hintCostCoins: 30,
    coinsWin: 10,
    coinsPerfect: 5,
    coinsDaily: 20,
    coinsDailyLate: 10,
    coinsSky: 5,
    hintsFromLevel: 5,
  },
  de = `game.save`,
  fe = [1, 1.15, 1.3];
function pe(e) {
  return {
    sound: !0,
    calls: !0,
    music: !1,
    haptics: !0,
    thickLines: !1,
    highContrast: !1,
    reduceMotion: e.reduceMotion,
    largerTapArea: !1,
    theme: `paper`,
    lang: e.lang,
    langPicked: !1,
    textScale: 1,
    showTimer: !0,
    timerBeeps: !1,
    notifications: !0,
  };
}
function me(e) {
  return {
    v: 3,
    settings: pe(e),
    progress: { unlocked: 1, stars: [] },
    wallet: { coins: 0, hints: O.startHints },
    daily: { done: {}, best: 0 },
    zen: { index: 0, cleared: 0 },
    stats: {
      wins: 0,
      losses: 0,
      escapes: 0,
      mistakes: 0,
      hintsUsed: 0,
      installedAt: e.now,
    },
    tips: [],
    records: { levels: {}, daily: {} },
    birds: {
      unlocked: 1,
      stars: [],
      daily: { done: {}, best: 0 },
      sky: { index: 0, cleared: 0 },
      seen: [],
    },
  };
}
var k = {
  2: (e) => ({ ...e, v: 2, records: { levels: {}, daily: {} } }),
  3: (e) => ({ ...e, v: 3 }),
};
function A(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function j(e, t) {
  return typeof e == `boolean` ? e : t;
}
function M(e, t, n, r) {
  return typeof e != `number` || !Number.isFinite(e)
    ? t
    : Math.min(r, Math.max(n, Math.floor(e)));
}
var he = /^\d{4}-\d{2}-\d{2}$/,
  ge = 1e5,
  _e = 1e9,
  ve = 1e6,
  ye = 1e6,
  N = 1e5;
function be(e, t) {
  let n = A(e) ? e : {},
    r = j(n.langPicked, !1),
    i = fe.includes(n.textScale) ? n.textScale : t.textScale;
  return {
    sound: j(n.sound, t.sound),
    calls: j(n.calls, t.calls),
    music: j(n.music, t.music),
    haptics: j(n.haptics, t.haptics),
    thickLines: j(n.thickLines, t.thickLines),
    highContrast: j(n.highContrast, t.highContrast),
    reduceMotion: j(n.reduceMotion, t.reduceMotion),
    largerTapArea: j(n.largerTapArea, t.largerTapArea),
    theme: n.theme === `paper` || n.theme === `night` ? n.theme : t.theme,
    lang: r && ie(n.lang) ? n.lang : t.lang,
    langPicked: r && ie(n.lang),
    textScale: i,
    showTimer: j(n.showTimer, t.showTimer),
    timerBeeps: j(n.timerBeeps, t.timerBeeps),
    notifications: j(n.notifications, t.notifications),
  };
}
function P(e) {
  if (!Array.isArray(e)) return [];
  let t = e.slice(0, ge).map((e) => M(e, 0, 0, 3));
  for (; t.length > 0 && t[t.length - 1] === 0;) t.pop();
  return t;
}
function xe(e) {
  let t = A(e) ? e : {},
    n = {},
    r = 0;
  if (A(t.done))
    for (let [e, i] of Object.entries(t.done)) {
      if (!he.test(e) || !A(i)) continue;
      let t = typeof i.on == `string` && he.test(i.on) ? i.on : e;
      if (((n[e] = { stars: M(i.stars, 1, 1, 3), on: t }), ++r >= N)) break;
    }
  return { done: n, best: M(t.best, 0, 0, ge) };
}
var Se = 864e5;
function F(e, t) {
  let n = {};
  if (!A(e)) return n;
  let r = 0;
  for (let [i, a] of Object.entries(e)) {
    if (!t(i) || !A(a)) continue;
    let e = M(a.ms, -1, -1, Se);
    if (
      !(e < 0) &&
      ((n[i] = {
        ms: e,
        score: M(a.score, 0, 0, ye),
        at: M(a.at, 0, 0, 2 ** 53 - 1),
      }),
      ++r >= N)
    )
      break;
  }
  return n;
}
function Ce(e, t) {
  let n = me(t);
  if (!A(e)) return n;
  let r = e,
    i = M(r.v, 1, 0, 2 ** 53 - 1);
  for (; i < 3;) {
    let e = k[i + 1];
    (e && (r = e(r)), (i += 1));
  }
  let a = A(r.progress) ? r.progress : {},
    o = P(a.stars),
    s = Math.max(M(a.unlocked, 1, 1, ge), o.length + 1),
    c = A(r.wallet) ? r.wallet : {},
    l = A(r.zen) ? r.zen : {},
    u = A(r.stats) ? r.stats : {},
    d = 2 ** 53 - 1;
  return {
    v: 3,
    settings: be(r.settings, n.settings),
    progress: { unlocked: s, stars: o },
    wallet: {
      coins: M(c.coins, n.wallet.coins, 0, _e),
      hints: M(c.hints, n.wallet.hints, 0, ve),
    },
    daily: xe(r.daily),
    zen: { index: M(l.index, 0, 0, d), cleared: M(l.cleared, 0, 0, d) },
    stats: {
      wins: M(u.wins, 0, 0, d),
      losses: M(u.losses, 0, 0, d),
      escapes: M(u.escapes, 0, 0, d),
      mistakes: M(u.mistakes, 0, 0, d),
      hintsUsed: M(u.hintsUsed, 0, 0, d),
      installedAt: M(u.installedAt, t.now, 0, d),
    },
    tips: Array.isArray(r.tips)
      ? r.tips.filter((e) => typeof e == `string`).slice(0, 200)
      : [],
    records: {
      levels: F(A(r.records) ? r.records.levels : null, (e) =>
        /^[1-9]\d{0,5}$/.test(e),
      ),
      daily: F(A(r.records) ? r.records.daily : null, (e) => he.test(e)),
    },
    review: {
      count: M(A(r.review) ? r.review.count : 0, 0, 0, 100),
      lastAt: M(A(r.review) ? r.review.lastAt : 0, 0, 0, d),
    },
    loginStreak: {
      streak: M(A(r.loginStreak) ? r.loginStreak.streak : 0, 0, 0, 7),
      lastClaimDate:
        typeof (A(r.loginStreak) ? r.loginStreak.lastClaimDate : null) ==
          `string` && he.test(r.loginStreak.lastClaimDate)
          ? r.loginStreak.lastClaimDate
          : ``,
      totalClaims: M(A(r.loginStreak) ? r.loginStreak.totalClaims : 0, 0, 0, d),
    },
    dailyQuests: A(r.dailyQuests)
      ? {
          date:
            typeof r.dailyQuests.date == `string` && he.test(r.dailyQuests.date)
              ? r.dailyQuests.date
              : ``,
          progress: A(r.dailyQuests.progress)
            ? {
                wins: M(r.dailyQuests.progress.wins, 0, 0, 999),
                perfects: M(r.dailyQuests.progress.perfects, 0, 0, 999),
              }
            : { wins: 0, perfects: 0 },
          claimed: Array.isArray(r.dailyQuests.claimed)
            ? r.dailyQuests.claimed.filter((e) => typeof e == `string`).slice(0, 10)
            : [],
        }
      : { date: ``, progress: { wins: 0, perfects: 0 }, claimed: [] },
    referral: {
      myCode:
        typeof (A(r.referral) ? r.referral.myCode : null) == `string` &&
        /^BIRD-[A-Z0-9]{6}$/.test(r.referral.myCode)
          ? r.referral.myCode
          : ``,
      redeemedCode:
        typeof (A(r.referral) ? r.referral.redeemedCode : null) == `string` &&
        /^BIRD-[A-Z0-9]{6}$/.test(r.referral.redeemedCode)
          ? r.referral.redeemedCode
          : ``,
      shareCount: M(A(r.referral) ? r.referral.shareCount : 0, 0, 0, 100),
      lastShareDate:
        typeof (A(r.referral) ? r.referral.lastShareDate : null) == `string` &&
        he.test(r.referral.lastShareDate)
          ? r.referral.lastShareDate
          : ``,
    },
    birds: we(r.birds),
  };
}
function we(e) {
  let t = A(e) ? e : {},
    n = P(t.stars).slice(0, 120);
  for (; n.length > 0 && n[n.length - 1] === 0;) n.pop();
  let r = A(t.sky) ? t.sky : {},
    i = Array.isArray(t.seen)
      ? [
          ...new Set(
            t.seen.filter((e) => Number.isInteger(e) && e >= 1 && e <= 10),
          ),
        ].sort((e, t) => e - t)
      : [];
  return {
    unlocked: Math.min(120, Math.max(M(t.unlocked, 1, 1, 120), n.length + 1)),
    stars: n,
    daily: xe(t.daily),
    sky: { index: M(r.index, 0, 0, 1e9), cleared: M(r.cleared, 0, 0, 1e9) },
    seen: i,
  };
}
function Te(e) {
  return e <= 0 ? 3 : e === 1 ? 2 : 1;
}
function Ee(e, t) {
  let n = (t) => e[t] !== void 0 && e[t].on === t,
    r = n(t) ? t : ke(t, -1),
    i = 0;
  for (; n(r);) ((i += 1), (r = ke(r, -1)));
  return i;
}
function De(e) {
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
}
function Oe(e) {
  let [t, n, r] = e.split(`-`).map(Number);
  return new Date(t, (n ?? 1) - 1, r ?? 1, 12, 0, 0, 0);
}
function ke(e, t) {
  let n = Oe(e);
  return (n.setDate(n.getDate() + t), De(n));
}
function Ae(e, t) {
  let n = [];
  for (let r = t - 1; r >= 0; r--) n.push(ke(e, -r));
  return n;
}
function I(e) {
  return (
    new Date(
      e.getFullYear(),
      e.getMonth(),
      e.getDate() + 1,
      0,
      0,
      0,
      0,
    ).getTime() - e.getTime()
  );
}
function L(e) {
  "@babel/helpers - typeof";
  return (
    (L =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    L(e)
  );
}
function je(e, t) {
  if (L(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (L(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Me(e) {
  var t = je(e, `string`);
  return L(t) == `symbol` ? t : t + ``;
}
function R(e, t, n) {
  return (
    (t = Me(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
var Ne = {
    bok: { at: 0.05, len: 0.45, rate: 1, lp: 3200, gain: 0.85 },
    bulbul: { at: 0.45, len: 0.7, rate: 1, lp: 3800, gain: 0.8 },
    kak: { at: 0.05, len: 0.38, rate: 1.04, lp: 2400, gain: 1 },
    kokil: { at: 0.05, len: 0.6, rate: 1, lp: 3200, gain: 0.85 },
    machranga: { at: 0.05, len: 0.35, rate: 0.86, lp: 2600, gain: 1 },
    pecha: { at: 0.05, len: 0.25, rate: 0.86, lp: 2600, gain: 1 },
    shalik: { at: 0.05, len: 0.3, rate: 0.92, lp: 2800, gain: 1 },
    tia: { at: 0.35, len: 0.3, rate: 0.8, lp: 2400, gain: 1 },
  },
  Pe = { full: 0.5, fly: 0.42, soft: 0.18 },
  Fe = 1200,
  Ie = class {
    constructor() {
      (R(this, `ctx`, null),
        R(this, `master`, null),
        R(this, `sfx`, null),
        R(this, `callBus`, null),
        R(this, `musicBus`, null),
        R(this, `noise`, null),
        R(this, `soundOn`, !0),
        R(this, `callsOn`, !0),
        R(this, `musicOn`, !1),
        R(this, `suspended`, !1),
        R(this, `lastWhoosh`, 0),
        R(this, `combo`, 0),
        R(this, `musicTimer`, null),
        R(this, `musicNextAt`, 0),
        R(this, `musicStep`, 0),
        R(this, `callUrls`, {}),
        R(this, `callData`, new Map()),
        R(this, `callBufs`, new Map()),
        R(this, `lastCall`, new Map()),
        R(this, `voices`, 0));
    }
    unlock() {
      try {
        if (!this.ctx) {
          let e = globalThis.AudioContext ?? globalThis.webkitAudioContext;
          if (!e) return;
          let t = new e({ latencyHint: `interactive` });
          this.ctx = t;
          let n = t.createDynamicsCompressor();
          ((n.threshold.value = -14),
            (n.knee.value = 12),
            (n.ratio.value = 4),
            (n.attack.value = 0.004),
            (n.release.value = 0.18),
            n.connect(t.destination),
            (this.master = t.createGain()),
            (this.master.gain.value = 0.72),
            this.master.connect(n),
            (this.sfx = t.createGain()),
            (this.sfx.gain.value = +!!this.soundOn),
            this.sfx.connect(this.master),
            (this.callBus = t.createGain()),
            (this.callBus.gain.value = +!!this.callsOn),
            this.callBus.connect(this.master),
            (this.musicBus = t.createGain()),
            (this.musicBus.gain.value = 0),
            this.musicBus.connect(this.master),
            (this.noise = this.makeNoise(t)),
            this.musicOn && this.startMusic());
          for (let e of this.callData.keys()) this.callBuffer(e);
        }
        this.ctx.state === `suspended` &&
          !this.suspended &&
          this.ctx.resume().catch(() => void 0);
      } catch {
        this.ctx = null;
      }
    }
    setSound(e) {
      ((this.soundOn = e),
        this.sfx &&
          this.ctx &&
          this.sfx.gain.setTargetAtTime(+!!e, this.ctx.currentTime, 0.02));
    }
    setBirdCalls(e) {
      ((this.callsOn = e),
        this.callBus &&
          this.ctx &&
          this.callBus.gain.setTargetAtTime(+!!e, this.ctx.currentTime, 0.02));
    }
    setMusic(e) {
      ((this.musicOn = e),
        this.ctx && (e ? this.startMusic() : this.stopMusic()));
    }
    suspend() {
      ((this.suspended = !0),
        this.ctx &&
          this.ctx.state === `running` &&
          this.ctx.suspend().catch(() => void 0));
    }
    resume() {
      ((this.suspended = !1),
        this.ctx &&
          this.ctx.state === `suspended` &&
          this.ctx.resume().catch(() => void 0));
    }
    ready() {
      return !this.ctx ||
        !this.sfx ||
        !this.soundOn ||
        this.suspended ||
        this.ctx.state !== `running`
        ? null
        : this.ctx;
    }
    callsReady() {
      return !this.ctx ||
        !this.callBus ||
        !this.callsOn ||
        this.suspended ||
        this.ctx.state !== `running`
        ? null
        : this.ctx;
    }
    makeNoise(e) {
      let t = Math.floor(e.sampleRate * 1),
        n = e.createBuffer(1, t, e.sampleRate),
        r = n.getChannelData(0),
        i = 1234567;
      for (let e = 0; e < t; e++)
        ((i = (i * 1103515245 + 12345) & 2147483647),
          (r[e] = (i / 2147483647) * 2 - 1));
      return n;
    }
    env(e, t, n, r, i) {
      (e.gain.setValueAtTime(1e-4, t),
        e.gain.exponentialRampToValueAtTime(Math.max(2e-4, n), t + r),
        e.gain.exponentialRampToValueAtTime(1e-4, t + r + i));
    }
    tone(e, t, n, r, i, a, o = 0.005, s) {
      let c = this.ctx;
      if (!c || !this.sfx) return;
      let l = c.createOscillator();
      ((l.type = e),
        l.frequency.setValueAtTime(t, r),
        n !== t &&
          l.frequency.exponentialRampToValueAtTime(Math.max(20, n), r + i));
      let u = c.createGain();
      (this.env(u, r, a, o, i),
        l.connect(u),
        u.connect(s ?? this.sfx),
        l.start(r),
        l.stop(r + o + i + 0.05));
    }
    whoosh() {
      let e = this.ready();
      if (!e || !this.noise || !this.sfx) return;
      let t = performance.now();
      ((this.combo =
        t - this.lastWhoosh < Fe ? Math.min(this.combo + 1, 9) : 0),
        (this.lastWhoosh = t));
      let n = 2 ** ((this.combo * 1.5) / 12),
        r = e.currentTime + 0.001,
        i = 0.24,
        a = e.createBufferSource();
      ((a.buffer = this.noise),
        (a.playbackRate.value = 0.9 + Math.random() * 0.2));
      let o = e.createBiquadFilter();
      ((o.type = `bandpass`),
        (o.Q.value = 1.1),
        o.frequency.setValueAtTime(320 * n, r),
        o.frequency.exponentialRampToValueAtTime(1700 * n, r + i * 0.7));
      let s = e.createBiquadFilter();
      ((s.type = `highpass`), (s.frequency.value = 180));
      let c = e.createGain();
      (c.gain.setValueAtTime(1e-4, r),
        c.gain.exponentialRampToValueAtTime(0.3, r + 0.04),
        c.gain.exponentialRampToValueAtTime(1e-4, r + i),
        a.connect(o),
        o.connect(s),
        s.connect(c),
        c.connect(this.sfx),
        a.start(r, Math.random() * 0.5),
        a.stop(r + i + 0.05),
        this.tone(`sine`, 300 * n, 820 * n, r, 0.16, 0.05, 0.015));
    }
    setCalls(e) {
      this.callUrls = e;
    }
    preloadCalls(e) {
      for (let t of e) this.callBuffer(t);
    }
    async callBuffer(e) {
      if (this.callBufs.has(e)) return this.callBufs.get(e) ?? null;
      let t = this.callUrls[e];
      if (!t || typeof fetch != `function`) return null;
      let n = this.callData.get(e);
      n ||
        ((n = fetch(t)
          .then((e) => (e.ok ? e.arrayBuffer() : null))
          .catch(() => null)),
        this.callData.set(e, n));
      let r = await n,
        i = this.ctx;
      if (!r || !i) return null;
      if (this.callBufs.has(e)) return this.callBufs.get(e) ?? null;
      try {
        let t = await i.decodeAudioData(r.slice(0));
        return (this.callBufs.set(e, t), t);
      } catch {
        return (this.callBufs.set(e, null), null);
      }
    }
    panned(e, t, n = `sfx`) {
      let r = n === `calls` ? this.callBus : this.sfx;
      if (!r) return null;
      if (typeof e.createStereoPanner != `function`) return r;
      let i = e.createStereoPanner();
      return ((i.pan.value = Math.max(-1, Math.min(1, t))), i.connect(r), i);
    }
    call(e, t = {}) {
      let n = t.style ?? `full`,
        r = this.callsReady();
      if (!r) {
        this.callBuffer(e);
        return;
      }
      let i = r.currentTime;
      if (this.voices >= 2 || i - (this.lastCall.get(e) ?? -9) < 0.35) return;
      this.lastCall.set(e, i);
      let a = this.panned(r, (t.pan ?? 0) * 0.6, `calls`);
      if (!a) return;
      if (e === `doyel`) {
        this.doyelSong(r, a, n);
        return;
      }
      let o = this.callBufs.get(e);
      if (!o) {
        (this.callBuffer(e), this.chirp(r, a, n));
        return;
      }
      let s = Ne[e] ?? { at: 0, len: 0.4, rate: 1, lp: 3e3, gain: 0.8 },
        c = n === `full`,
        l = c ? 0 : Math.min(s.at, Math.max(0, o.duration - 0.1)),
        u = c
          ? o.duration
          : Math.min(
              n === `soft` ? Math.min(s.len, 0.25) : s.len,
              o.duration - l,
            ),
        d = (c ? 1 : s.rate) * (0.97 + Math.random() * 0.06),
        f = u / d,
        p = Pe[n] * (c ? 1 : s.gain),
        m = r.createBufferSource();
      ((m.buffer = o), (m.playbackRate.value = d));
      let h = r.createBiquadFilter();
      ((h.type = `lowpass`),
        (h.Q.value = 0.5),
        (h.frequency.value = c
          ? 6500
          : n === `soft`
            ? Math.min(s.lp, 1600)
            : s.lp));
      let g = r.createBiquadFilter();
      ((g.type = `highshelf`),
        (g.frequency.value = 2e3),
        (g.gain.value = c ? -2 : -5));
      let _ = r.createGain(),
        v = i + 0.005,
        y = c ? 0.02 : 0.03,
        b = Math.min(c ? 0.18 : 0.12, f / 2);
      (_.gain.setValueAtTime(0, v),
        _.gain.linearRampToValueAtTime(p, v + y),
        _.gain.setValueAtTime(p, v + Math.max(y, f - b)),
        _.gain.linearRampToValueAtTime(0, v + f),
        m.connect(h),
        h.connect(g),
        g.connect(_),
        _.connect(a),
        this.voices++,
        (m.onended = () => {
          this.voices = Math.max(0, this.voices - 1);
        }),
        m.start(v, l),
        m.stop(v + f + 0.02));
    }
    doyelSong(e, t, n) {
      let r = e.currentTime + 0.01,
        i = Math.floor(Math.random() * Le.length);
      if (n === `soft`) {
        ze(e, t, r, 1500, 1250, 0.14, 0.1);
        return;
      }
      this.voices++;
      let a =
        n === `fly`
          ? Re(e, t, r, i, { notes: 3, pitch: 0.72, peak: 0.1 })
          : Re(e, t, r, i, { pitch: 0.85, peak: 0.22 });
      setTimeout(
        () => (this.voices = Math.max(0, this.voices - 1)),
        (a - r) * 1e3,
      );
    }
    chirp(e, t, n) {
      let r = e.currentTime + 0.005,
        i = n === `soft` ? 0.08 : 0.14;
      (ze(e, t, r, 1700, 2300, 0.08, i),
        ze(e, t, r + 0.11, 2e3, 1600, 0.09, i));
    }
    flap(e = 0) {
      let t = this.ready();
      if (!t || !this.noise) return;
      let n = this.panned(t, e * 0.7);
      if (!n) return;
      let r = t.currentTime + 0.005;
      [0, 0.085, 0.155].forEach((e, i) => {
        let a = r + e,
          o = t.createBufferSource();
        ((o.buffer = this.noise), (o.playbackRate.value = 0.7));
        let s = t.createBiquadFilter();
        ((s.type = `lowpass`), s.frequency.setValueAtTime(900 + i * 250, a));
        let c = t.createGain();
        (this.env(c, a, 0.3 - i * 0.06, 0.014, 0.06),
          o.connect(s),
          s.connect(c),
          c.connect(n),
          o.start(a, Math.random() * 0.6),
          o.stop(a + 0.1));
      });
    }
    thud() {
      let e = this.ready();
      if (!e || !this.noise || !this.sfx) return;
      let t = e.currentTime + 0.001;
      (this.tone(`sine`, 150, 60, t, 0.18, 0.45, 0.006),
        this.tone(`triangle`, 95, 62, t, 0.1, 0.14, 0.004));
      let n = e.createBufferSource();
      n.buffer = this.noise;
      let r = e.createBiquadFilter();
      ((r.type = `lowpass`), (r.frequency.value = 700));
      let i = e.createGain();
      (this.env(i, t, 0.18, 0.004, 0.06),
        n.connect(r),
        r.connect(i),
        i.connect(this.sfx),
        n.start(t),
        n.stop(t + 0.12));
    }
    oops() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.06;
      (this.tone(`sine`, 659.25, 659.25, t, 0.11, 0.11, 0.02),
        this.tone(`sine`, 523.25, 493.88, t + 0.14, 0.2, 0.11, 0.02));
    }
    pop(e = 1) {
      let t = this.ready();
      if (!t) return;
      let n = t.currentTime + 0.001;
      (this.tone(`triangle`, 420 * e, 880 * e, n, 0.07, 0.32, 0.003),
        this.tone(`sine`, 900 * e, 1300 * e, n + 0.012, 0.05, 0.08, 0.002));
    }
    tick() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.001;
      this.tone(`triangle`, 1400, 1100, t, 0.025, 0.06, 0.002);
    }
    win() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.02;
      ([523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((e, n) => {
        (this.tone(`triangle`, e, e, t + n * 0.075, 0.32, 0.22, 0.008),
          this.tone(`sine`, e * 2, e * 2, t + n * 0.075, 0.18, 0.025, 0.006));
      }),
        [1046.5, 1318.5, 1567.98].forEach((e) =>
          this.tone(`sine`, e, e * 1.003, t + 0.42, 0.7, 0.06, 0.03),
        ));
    }
    lose() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.02;
      [392, 311.13, 261.63].forEach((e, n) =>
        this.tone(`sine`, e, e * 0.98, t + n * 0.16, 0.36, 0.2, 0.01),
      );
    }
    coin() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.001;
      (this.tone(`triangle`, 987.77, 987.77, t, 0.06, 0.1, 0.004),
        this.tone(`triangle`, 1318.5, 1318.5, t + 0.065, 0.22, 0.1, 0.004));
    }
    star(e) {
      this.pop(1 + e * 0.22);
    }
    heart() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.001;
      (this.tone(`sine`, 523.25, 523.25, t, 0.12, 0.18, 0.005),
        this.tone(`sine`, 783.99, 783.99, t + 0.09, 0.25, 0.18, 0.005));
    }
    timerWarn() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.001;
      (this.tone(`triangle`, 1568, 1568, t, 0.045, 0.045, 0.002),
        this.tone(`triangle`, 1568, 1568, t + 0.09, 0.045, 0.045, 0.002));
    }
    timerPar() {
      let e = this.ready();
      if (!e) return;
      let t = e.currentTime + 0.001;
      (this.tone(`triangle`, 1046.5, 1046.5, t, 0.16, 0.06, 0.004),
        this.tone(`sine`, 1568, 1318.5, t + 0.02, 0.22, 0.03, 0.006));
    }
    startMusic() {
      let e = this.ctx;
      e &&
        this.musicBus &&
        (this.musicBus.gain.setTargetAtTime(0.11, e.currentTime, 0.8),
        this.musicTimer ||
          ((this.musicNextAt = e.currentTime + 0.1),
          (this.musicTimer = setInterval(() => this.scheduleMusic(), 200))));
    }
    stopMusic() {
      let e = this.ctx;
      (e &&
        this.musicBus &&
        this.musicBus.gain.setTargetAtTime(0, e.currentTime, 0.3),
        this.musicTimer && clearInterval(this.musicTimer),
        (this.musicTimer = null));
    }
    scheduleMusic() {
      let e = this.ctx;
      if (!e || !this.musicBus || this.suspended || e.state !== `running`)
        return;
      let t = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25],
        n = [130.81, 110, 146.83, 98];
      for (; this.musicNextAt < e.currentTime + 0.6;) {
        let r = this.musicNextAt;
        if (this.musicStep % 8 == 0) {
          let t = n[(this.musicStep / 8) % n.length];
          for (let n of [1, 1.5, 2]) {
            let i = e.createOscillator();
            ((i.type = `sine`),
              (i.frequency.value = t * n),
              (i.detune.value = (Math.random() - 0.5) * 8));
            let a = e.createGain();
            (a.gain.setValueAtTime(1e-4, r),
              a.gain.exponentialRampToValueAtTime(0.09 / n, r + 1.2),
              a.gain.exponentialRampToValueAtTime(1e-4, r + 4.6),
              i.connect(a),
              a.connect(this.musicBus),
              i.start(r),
              i.stop(r + 4.8));
          }
        }
        if (Math.random() < 0.62) {
          let n = t[Math.floor(Math.random() * t.length)],
            i = e.createOscillator();
          ((i.type = `triangle`), (i.frequency.value = n));
          let a = e.createBiquadFilter();
          ((a.type = `lowpass`), (a.frequency.value = 1600));
          let o = e.createGain();
          (o.gain.setValueAtTime(1e-4, r),
            o.gain.exponentialRampToValueAtTime(0.12, r + 0.06),
            o.gain.exponentialRampToValueAtTime(1e-4, r + 1.4),
            i.connect(a),
            a.connect(o),
            o.connect(this.musicBus),
            i.start(r),
            i.stop(r + 1.5));
        }
        ((this.musicStep += 1), (this.musicNextAt += 0.5));
      }
    }
  },
  Le = [
    [
      [2400, 3600, 0.12],
      [3600, 2200, 0.1],
      [1900, 1900, 0.16],
      [3e3, 4300, 0.08],
      [4300, 3300, 0.09],
      [2600, 2900, 0.2],
    ],
    [
      [1800, 2800, 0.14],
      [3800, 3800, 0.06],
      [3800, 3800, 0.06],
      [3800, 3800, 0.06],
      [2300, 1700, 0.18],
      [2900, 3700, 0.12],
    ],
    [
      [3300, 2400, 0.1],
      [2500, 3500, 0.12],
      [2100, 2100, 0.2],
      [4e3, 3e3, 0.07],
      [3100, 4100, 0.08],
      [2200, 2700, 0.22],
    ],
  ];
function Re(e, t, n, r, i = {}) {
  let a = Le[r % Le.length].slice(0, i.notes ?? 99),
    o = i.pitch ?? 1;
  for (let [r, s, c] of a)
    (ze(e, t, n, r * o, s * o, c, i.peak), (n += c + 0.04));
  return n;
}
function ze(e, t, n, r, i, a, o = 0.32) {
  let s = e.createOscillator();
  ((s.type = `sine`),
    s.frequency.setValueAtTime(r, n),
    s.frequency.exponentialRampToValueAtTime(i, n + a));
  let c = e.createOscillator();
  c.frequency.value = 28;
  let l = e.createGain();
  ((l.gain.value = r * 0.01), c.connect(l), l.connect(s.frequency));
  let u = e.createOscillator();
  ((u.type = `sine`),
    u.frequency.setValueAtTime(r * 2, n),
    u.frequency.exponentialRampToValueAtTime(i * 2, n + a));
  let d = e.createGain();
  (d.gain.setValueAtTime(1e-4, n),
    d.gain.exponentialRampToValueAtTime(o, n + Math.min(0.03, a * 0.3)),
    d.gain.setValueAtTime(o, n + a * 0.65),
    d.gain.exponentialRampToValueAtTime(1e-4, n + a));
  let f = e.createGain();
  ((f.gain.value = 0.04),
    s.connect(d),
    u.connect(f),
    f.connect(d),
    d.connect(t));
  for (let e of [s, c, u]) (e.start(n), e.stop(n + a + 0.02));
}
var z = new Ie();
function Be() {
  try {
    return i.isNativePlatform();
  } catch {
    return !1;
  }
}
async function Ve(e, t, n) {
  let r;
  try {
    return await Promise.race([
      e.catch(() => n),
      new Promise((e) => {
        r = setTimeout(() => e(n), t);
      }),
    ]);
  } finally {
    r && clearTimeout(r);
  }
}
var He = (function () {
    let e = typeof document < `u` && document.createElement(`link`).relList;
    return e && e.supports && e.supports(`modulepreload`)
      ? `modulepreload`
      : `preload`;
  })(),
  Ue = function (e, t) {
    return new URL(e, t).href;
  },
  We = {},
  Ge = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Ke = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw ((e[t] = void 0), n);
      },
    );
    return ((e[t] = i), i);
  },
  B = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = Ue(t, n);
            let r = s(t),
              i = Ge(r);
            return Ke(We, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              if ((i ? e.styles : e.all).has(r.href)) return;
              let t = document.createElement(`link`);
              if (
                ((t.rel = i ? `stylesheet` : He),
                i || (t.as = `script`),
                (t.crossOrigin = ``),
                (t.href = r.href),
                a && t.setAttribute(`nonce`, a),
                document.head.appendChild(t),
                i)
              )
                return new Promise((e, n) => {
                  let i = (a) => {
                    (t.removeEventListener(`load`, i),
                      t.removeEventListener(`error`, i),
                      a.type === `error`
                        ? n(Error(`Unable to preload CSS for ${r}`))
                        : e(a));
                  };
                  (t.addEventListener(`load`, i),
                    t.addEventListener(`error`, i));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  qe = class {
    constructor() {
      (R(this, `on`, !0), R(this, `mod`, null));
    }
    load() {
      return (
        this.mod ??
          (this.mod = B(
            () => import(`./esm-Bi6tRXD4.js`),
            [],
            import.meta.url,
          ).catch(() => null)),
        this.mod
      );
    }
    setEnabled(e) {
      this.on = e;
    }
    run(e) {
      this.on &&
        this.load()
          .then((t) => (t ? e(t) : void 0))
          .catch(() => void 0);
    }
    light() {
      this.run((e) => e.Haptics.impact({ style: e.ImpactStyle.Light }));
    }
    medium() {
      this.run((e) => e.Haptics.impact({ style: e.ImpactStyle.Medium }));
    }
    success() {
      this.run((e) =>
        e.Haptics.notification({ type: e.NotificationType.Success }),
      );
    }
    warning() {
      this.run((e) =>
        e.Haptics.notification({ type: e.NotificationType.Warning }),
      );
    }
    selection() {
      this.run(async (e) => {
        (await e.Haptics.selectionStart(),
          await e.Haptics.selectionChanged(),
          await e.Haptics.selectionEnd());
      });
    }
  },
  Je = class {
    setEnabled() {}
    light() {}
    medium() {}
    success() {}
    warning() {}
    selection() {}
  },
  V = Be() ? new qe() : new Je(),
  Ye = {
    night: {
      background: `#00161C`,
      tray: `#011F27`,
      trayShadow: `rgba(0,0,0,0.3)`,
      trayEdge: `#304B53`,
      dot: `#304B53`,
      wall: `#1D3941`,
      wallHatch: `#79959F`,
      wallEdge: `#304B53`,
      highlight: `rgba(255,255,255,0.22)`,
      outline: null,
      shadow: `rgba(0,0,0,0.5)`,
      shadowSoft: `rgba(0,0,0,0.25)`,
      hint: `#6FDD83`,
      flash: `#FFFFFF`,
      cheer: `#6FDD83`,
      bannerTop: `#EDC157`,
      bannerBottom: `#6FDD83`,
      bannerStroke: `rgba(0,0,0,0.45)`,
      heartStroke: `rgba(255,255,255,0.85)`,
      heartCrack: `#00161C`,
      hoverLift: 0.18,
      pressedDim: 0.12,
      additive: !0,
      arrowTop: [
        `#FFE4C5`,
        `#88B0FF`,
        `#AEF4FF`,
        `#FF8DB5`,
        `#FFE96F`,
        `#C0A0FF`,
        `#95FFAD`,
        `#FA82FF`,
      ],
      arrowEdge: [
        `#B87902`,
        `#0052AD`,
        `#0094A3`,
        `#A1185A`,
        `#998600`,
        `#633EAB`,
        `#2C9953`,
        `#92109F`,
      ],
      specular: `rgba(255,255,255,0.55)`,
      bevel: 0.5,
      ribbonLift: 0.07,
      trayTop: `#0C2A31`,
      traySide: `#001116`,
      trayLift: 0.16,
      trayRim: `rgba(255,255,255,0.14)`,
      trayInner: `rgba(0,0,0,0.4)`,
      socket: `#001B22`,
      socketLip: null,
    },
    paper: {
      background: `#FEF9EA`,
      tray: `#F8F3E4`,
      trayShadow: `rgba(0,0,0,0.1)`,
      trayEdge: `#CBC6B8`,
      dot: `#CBC6B8`,
      wall: `#E7E2D4`,
      wallHatch: `#7A776B`,
      wallEdge: `#CBC6B8`,
      highlight: `rgba(255,255,255,0.34)`,
      outline: null,
      shadow: `rgba(0,0,0,0.22)`,
      shadowSoft: `rgba(0,0,0,0.1)`,
      hint: `#006E2C`,
      flash: `#FFFFFF`,
      cheer: `#006E2C`,
      bannerTop: `#967207`,
      bannerBottom: `#006E2C`,
      bannerStroke: `rgba(0,0,0,0.28)`,
      heartStroke: `rgba(255,255,255,1)`,
      heartCrack: `#FEF9EA`,
      hoverLift: 0.22,
      pressedDim: 0.12,
      additive: !1,
      arrowTop: [
        `#D79326`,
        `#1D6AD2`,
        `#04B1C2`,
        `#C23573`,
        `#B6A100`,
        `#7C58C5`,
        `#4BB46B`,
        `#AF35BA`,
      ],
      arrowEdge: [
        `#704800`,
        `#002250`,
        `#005962`,
        `#4D0027`,
        `#5C5000`,
        `#2F006E`,
        `#005D2B`,
        `#44004B`,
      ],
      specular: `rgba(255,255,255,0.5)`,
      bevel: 0.5,
      ribbonLift: 0.06,
      trayTop: `#FFFBFF`,
      traySide: `#D6D1C3`,
      trayLift: 0.14,
      trayRim: `rgba(255,255,255,0.8)`,
      trayInner: `rgba(0,0,0,0.1)`,
      socket: `#F2EDDE`,
      socketLip: `rgba(255,255,255,0.8)`,
    },
    contrast: {
      background: `#00161C`,
      tray: `#05232B`,
      trayShadow: null,
      trayEdge: `#ABC7D1`,
      dot: `#ABC7D1`,
      wall: `#304B53`,
      wallHatch: `#D8F5FF`,
      wallEdge: `#ABC7D1`,
      highlight: null,
      outline: `#000000`,
      shadow: `rgba(0,0,0,0)`,
      shadowSoft: `rgba(0,0,0,0)`,
      hint: `#C2FFC5`,
      flash: `#FFFFFF`,
      cheer: `#C2FFC5`,
      bannerTop: `#FFDF9B`,
      bannerBottom: `#C2FFC5`,
      bannerStroke: `rgba(0,0,0,0.9)`,
      heartStroke: `rgba(255,255,255,0.85)`,
      heartCrack: `#00161C`,
      hoverLift: 0.18,
      pressedDim: 0.12,
      additive: !0,
      arrowTop: [
        `#FFF1E5`,
        `#9ABBFF`,
        `#D9F9FF`,
        `#FF9FBF`,
        `#FFF4C6`,
        `#C9AEFF`,
        `#D2FFD6`,
        `#FD96FF`,
      ],
      arrowEdge: [
        `#D18D20`,
        `#1265CD`,
        `#00ABBC`,
        `#BC306E`,
        `#B09B00`,
        `#7752C0`,
        `#45AF66`,
        `#AA2FB4`,
      ],
      specular: null,
      bevel: 0.42,
      ribbonLift: 0.05,
      trayTop: `#05232B`,
      traySide: `#00161C`,
      trayLift: 0.1,
      trayRim: null,
      trayInner: null,
      socket: `#001B22`,
      socketLip: null,
    },
  },
  Xe = {
    night: {
      name: `night`,
      bgTop: `#00161C`,
      bgBottom: `#00161C`,
      gridDot: `#304B53`,
      surface: `#05232B`,
      surfaceRaised: `#112E35`,
      text: `#CAE7F2`,
      textMuted: `#AECBD5`,
      accent: `#6FDD83`,
      accentText: `#003914`,
      danger: `#FFB3B5`,
      success: `#4BDF9C`,
      heart: `#F85775`,
      star: `#EDC157`,
      arrows: [
        `#FFB955`,
        `#4F8FF9`,
        `#51D8EA`,
        `#F05A97`,
        `#DFC733`,
        `#A17CEC`,
        `#73DC8E`,
        `#D95DE1`,
      ],
      arrowShadow: `rgba(0,0,0,0.5)`,
    },
    paper: {
      name: `paper`,
      bgTop: `#FEF9EA`,
      bgBottom: `#FEF9EA`,
      gridDot: `#CBC6B8`,
      surface: `#F3EEDF`,
      surfaceRaised: `#EDE8D9`,
      text: `#1D1C13`,
      textMuted: `#49473C`,
      accent: `#006E2C`,
      accentText: `#FFFFFF`,
      danger: `#B4233A`,
      success: `#008858`,
      heart: `#910030`,
      star: `#967207`,
      arrows: [
        `#A46B00`,
        `#004492`,
        `#008491`,
        `#8E004C`,
        `#887700`,
        `#552E9B`,
        `#138945`,
        `#7E008A`,
      ],
      arrowShadow: `rgba(0,0,0,0.22)`,
    },
    contrast: {
      name: `contrast`,
      bgTop: `#00161C`,
      bgBottom: `#00161C`,
      gridDot: `#ABC7D1`,
      surface: `#18343C`,
      surfaceRaised: `#243F47`,
      text: `#FFFFFF`,
      textMuted: `#FFFFFF`,
      accent: `#C2FFC5`,
      accentText: `#000000`,
      danger: `#FFECEB`,
      success: `#6CFCB6`,
      heart: `#FF8797`,
      star: `#FFDF9B`,
      arrows: [
        `#FFDDB4`,
        `#7FABFF`,
        `#94F1FF`,
        `#FF83B0`,
        `#FCE34E`,
        `#BB9AFF`,
        `#8FF9A8`,
        `#F879FE`,
      ],
      arrowShadow: `rgba(0,0,0,0)`,
    },
  },
  Ze = {
    skyTop: `#5DBBF5`,
    skyHorizon: `#E4F5FF`,
    fog: `#D6EEFC`,
    sunLight: `#FFF3DC`,
    hemiSky: `#D4EEFF`,
    hemiGround: `#8AA865`,
    grass: `#7DCB5C`,
    grassDark: `#5AAE45`,
    soil: `#A0703F`,
    soilDark: `#7B5330`,
    bark: `#8A5A36`,
    stumpTop: `#E9C892`,
    stumpRing: `#C99A62`,
    bush: `#3E9B4C`,
    bushLight: `#66BF58`,
    doyelBlack: `#1E2124`,
    doyelGloss: `#3A4856`,
    doyelWhite: `#F7F7F2`,
    beak: `#2A2F35`,
    eye: `#111417`,
    leg: `#6B6F76`,
    marker: `#FFFFFF`,
    bump: `#FF5C6C`,
    pathHint: `#FFF4C2`,
    treeLeaf: `#4FB257`,
    treeLeafLight: `#7ED36A`,
    trunk: `#7B5330`,
    flowerPink: `#FF8FB1`,
    flowerYellow: `#FFD45C`,
    flowerWhite: `#FFFFFF`,
    cloud: `#FFFFFF`,
    chevron: `#FF9F1C`,
    water: `#4FB3E8`,
    waterLight: `#A9DEF7`,
    waterRim: `#3D8FC4`,
    windPad: `#EAF6FF`,
    windArrow: `#5AA9E6`,
    badge: `#FFFFFF`,
    badgeText: `#1E2124`,
    bokWhite: `#F4F4EE`,
    bokGrey: `#C9CDD2`,
    bokBeak: `#E8B830`,
    shalikBrown: `#6B4A2F`,
    shalikDark: `#2B2420`,
    shalikBeak: `#F2B705`,
    kakBlack: `#25272B`,
    kakGrey: `#6A6E74`,
    kakBeak: `#1A1C1F`,
    pechaBrown: `#8A6A4A`,
    pechaDark: `#6E5236`,
    pechaCream: `#EADBC1`,
    pechaBeak: `#C9B48A`,
    kingBlue: `#1F86D1`,
    kingDeep: `#1563A0`,
    kingChestnut: `#8E4A22`,
    kingBeak: `#E0362C`,
    tiaGreen: `#4DBA5A`,
    tiaDeep: `#2E8B3C`,
    tiaLight: `#B5E3A8`,
    tiaBeak: `#E2382F`,
    kokilBlack: `#191B1E`,
    kokilGloss: `#2C3540`,
    kokilBeak: `#B9C46A`,
    bulbulBrown: `#4D3E33`,
    bulbulDark: `#2E241D`,
    bulbulPale: `#D9D0C4`,
    bulbulBeak: `#1E2124`,
    nest: `#A07A45`,
    nestDark: `#7A5A2E`,
    group1: `#E69F00`,
    group2: `#56B4E9`,
    group3: `#009E73`,
    group4: `#F0E442`,
    group5: `#0072B2`,
    group6: `#CC79A7`,
    bokLeg: `#3A3A36`,
    bokFoot: `#E8C23A`,
    bokEye: `#F2D24B`,
    shalikHead: `#1F1A17`,
    shalikPatch: `#F5C518`,
    shalikVent: `#F4F1EA`,
    pechaIris: `#F6C431`,
    pechaDisc: `#EFE2C8`,
    pechaSpot: `#FBF6EC`,
    kingTeal: `#1FB0D6`,
    kingThroat: `#FBFAF6`,
    kingHead: `#7A3C1E`,
    tiaRing: `#1C1D1F`,
    tiaRingPink: `#F29AB8`,
    tiaTail: `#3AA59E`,
    kokilEye: `#D7262E`,
    bulbulVent: `#E0303A`,
    bulbulRump: `#F2EFE8`,
    bulbulHead: `#1B1613`,
    legPink: `#C98B7A`,
    skyLow: `#BFE4FB`,
    noonSkyTop: `#2F9EEB`,
    noonHorizon: `#D2EEFF`,
    noonLow: `#9ED6F7`,
    noonFog: `#C6E6FA`,
    noonSun: `#FFFFFF`,
    noonHemiSky: `#E6F5FF`,
    noonHemiGround: `#98BE6E`,
    rainSkyTop: `#6E7F90`,
    rainHorizon: `#B4BFC9`,
    rainLow: `#8E9BA8`,
    rainFog: `#9FABB6`,
    rainSun: `#DCE5EE`,
    rainHemiSky: `#C3CFDA`,
    rainHemiGround: `#66785C`,
    rainCloud: `#A3ADB8`,
    rainDrop: `#D6E8F7`,
    duskSkyTop: `#5F5AA8`,
    duskHorizon: `#FFC08E`,
    duskLow: `#F4C2A6`,
    duskFog: `#F4C7AC`,
    duskSun: `#FFB066`,
    duskHemiSky: `#FFE2CC`,
    duskHemiGround: `#6F6B52`,
    duskCloud: `#FFC6B6`,
    nightSkyTop: `#0B1636`,
    nightHorizon: `#243A6B`,
    nightLow: `#15244A`,
    nightFog: `#1A2A50`,
    nightMoon: `#CBD9FF`,
    nightHemiSky: `#7488C4`,
    nightHemiGround: `#2C3B33`,
    nightCloud: `#33436B`,
    star: `#FFF6D8`,
    firefly: `#D9FF6B`,
    moon: `#FFF4D6`,
    mangoFruit: `#F5B700`,
    mangoBlush: `#F28C28`,
    jackGrass: `#6DBB50`,
    jackGrassDark: `#559E3C`,
    jackFruit: `#9DBE3E`,
    jackFruitDark: `#76962E`,
    jackLeaf: `#2F8A3E`,
    road: `#DCC7A0`,
    roadDark: `#C2A87C`,
    pebble: `#B9AE9C`,
    pole: `#9A9DA2`,
    poleDark: `#70747A`,
    wire: `#2B2D30`,
    insulator: `#E9EEF2`,
    transformer: `#7D8A96`,
    warnStripe: `#F2C230`,
    bambooDeck: `#DDBB70`,
    bambooDeckDark: `#B8934A`,
    bamboo: `#A3C65E`,
    bambooDark: `#6E9A3A`,
    bambooNode: `#E3D78E`,
    rope: `#C9A56A`,
    deck: `#BF8550`,
    deckDark: `#8E5A2F`,
    hullRed: `#C8412E`,
    hullBlue: `#2C6FB2`,
    hullYellow: `#F2C14E`,
    sail: `#F1E3C4`,
    sailPatch: `#E07A5F`,
    mast: `#7A4E2A`,
    basket: `#C9A060`,
    basketDark: `#9F7A40`,
    pondWater: `#4DA6D9`,
    pondLight: `#8CCDF0`,
    lilyPad: `#4CAF50`,
    lilyPadDark: `#3A8E3E`,
    lotusPink: `#F48FB1`,
    reed: `#7BA05B`,
    reedTop: `#8B5A2B`,
    tin: `#A9B6C1`,
    tinDark: `#8494A1`,
    tinRust: `#B8673A`,
    houseWall: `#E7C9A0`,
    houseWallDark: `#C9A77C`,
    tank: `#3A4046`,
    pot: `#C66B3D`,
    potDark: `#A2532C`,
    antenna: `#5C6066`,
    pumpkin: `#F2A33A`,
    paddyMud: `#93AE57`,
    paddyRow: `#5FAE3C`,
    paddyDark: `#4E8F30`,
    hay: `#E2B95A`,
    hayDark: `#C39A3E`,
    cloth: `#D9534F`,
    palm: `#3F8F3A`,
    shaplaWater: `#3FA0B8`,
    shaplaLight: `#7CC7D8`,
    shaplaLeaf: `#3E9E4F`,
    shaplaLeafDark: `#2F7F3D`,
    shaplaPink: `#F7A1C4`,
    shaplaWhite: `#FFF2F7`,
    shaplaCore: `#F7D154`,
    mapGreen: `#3DA35D`,
    mapGreenDark: `#2E8A4B`,
    mapRiver: `#5BB8E8`,
    flagRed: `#E0362C`,
    flagGreen: `#006A4E`,
    hutWall: `#E8D3A8`,
    hutRoof: `#B5533C`,
    rkBase: `#FFD23F`,
    rkPink: `#FF5D8F`,
    rkBlue: `#2F80ED`,
    rkGreen: `#27AE60`,
    rkRed: `#EB3B3B`,
    rkWhite: `#FFFFFF`,
    rkChrome: `#C8D0D8`,
    quilt: `#F6EBD4`,
    quiltDark: `#E3CFA6`,
    quiltRose: `#E9A8A0`,
    quiltBlue: `#9DB8D9`,
    stitchRed: `#C8372D`,
    stitchBlue: `#2F5DA8`,
    stitchGreen: `#3E8E4F`,
    stitchYellow: `#E8B12C`,
    spool: `#C9A46C`,
    brick: `#B5533C`,
  };
function Qe(e) {
  let t = Xe[e];
  return { ...t, name: e, arrows: [...t.arrows], board: Ye[e] };
}
var $e = Qe(`night`),
  et = Qe(`paper`),
  tt = Qe(`contrast`),
  nt = { night: $e, paper: et, contrast: tt };
function rt(e, t) {
  return t ? tt : nt[e];
}
function it(e) {
  return e.name === `paper`;
}
var H = new (class {
  constructor() {
    (R(this, `save`, void 0),
      R(this, `storage`, void 0),
      R(this, `env`, void 0),
      R(this, `router`, void 0),
      R(this, `demo`, null),
      R(this, `timer`, void 0),
      R(this, `themeCache`, null));
  }
  theme() {
    let e = this.save.settings,
      t = `${e.theme}|${e.highContrast}`;
    return (
      this.themeCache?.key !== t &&
        (this.themeCache = { key: t, theme: rt(e.theme, e.highContrast) }),
      this.themeCache.theme
    );
  }
  persist() {
    (clearTimeout(this.timer),
      (this.timer = setTimeout(() => void this.flush(), 250)));
  }
  async flush() {
    clearTimeout(this.timer);
    try {
      await this.storage.setJSON(de, this.save);
    } catch {}
  }
  todayISO() {
    return this.demo?.today ?? De(new Date());
  }
  reduceMotion() {
    return this.save.settings.reduceMotion;
  }
  applyScale() {
    let e =
      Math.min(globalThis.innerWidth || 0, globalThis.innerHeight || 0) >= 700
        ? 1.125
        : 1;
    document.documentElement.style.fontSize = `${16 * this.save.settings.textScale * e}px`;
  }
  applySettings() {
    let e = this.save.settings;
    oe() !== e.lang && ae(e.lang);
    let t = document.documentElement;
    ((t.lang = e.lang),
      this.applyScale(),
      t.classList.toggle(`reduce-motion`, e.reduceMotion),
      t.classList.toggle(`lang-bn`, e.lang === `bn`),
      t.classList.toggle(`lang-hi`, e.lang === `hi`),
      at(this.theme()),
      z.setSound(e.sound),
      z.setBirdCalls(e.calls),
      z.setMusic(e.music),
      V.setEnabled(e.haptics));
  }
})();
function at(e) {
  let t = document.documentElement,
    n = it(e);
  ((t.dataset.theme = e.name),
    (t.style.colorScheme = n ? `light` : `dark`),
    document
      .querySelector(`meta[name="theme-color"]`)
      ?.setAttribute(`content`, e.bgTop),
    Be() && v.setStyle({ style: n ? h.Light : h.Dark }).catch(() => void 0));
}
function U(e, t = null, ...n) {
  let r = document.createElement(e);
  if (t) {
    if (
      (t.class && (r.className = t.class),
      t.text !== void 0 && (r.textContent = t.text),
      t.html !== void 0 && (r.innerHTML = t.html),
      t.attrs)
    )
      for (let [e, n] of Object.entries(t.attrs))
        n !== void 0 &&
          n !== !1 &&
          r.setAttribute(e, n === !0 ? `` : String(n));
    if ((t.style && Object.assign(r.style, t.style), t.on))
      for (let [e, n] of Object.entries(t.on)) n && r.addEventListener(e, n);
  }
  for (let e of n)
    e != null && e !== !1 && r.append(typeof e == `number` ? String(e) : e);
  return r;
}
function ot(e, t) {
  (e.classList.remove(t), e.offsetWidth, e.classList.add(t));
}
function st(e, t = document.documentElement) {
  return parseFloat(getComputedStyle(t).getPropertyValue(e)) || 0;
}
var W = (e, t = ``) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${t}>${e}</svg>`,
  G = (e, t = 2.4) =>
    `<path d="${e}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`;
function ct(e = 8, t = 10.2, n = 7.6, r = 3.3) {
  let i = [],
    a = (Math.PI * 2) / e;
  for (let r = 0; r < e; r++) {
    let e = r * a - Math.PI / 2,
      o = a * 0.22,
      s = [
        [e - a / 2 + o * 0.6, n],
        [e - o, t],
        [e + o, t],
        [e + a / 2 - o * 0.6, n],
      ];
    for (let [e, t] of s)
      i.push(
        `${(12 + Math.cos(e) * t).toFixed(2)} ${(12 + Math.sin(e) * t).toFixed(2)}`,
      );
  }
  return `<path d="${`M${i.join(`L`)}Z`}${`M${12 + r} 12a${r} ${r} 0 1 0 ${-r * 2} 0a${r} ${r} 0 1 0 ${r * 2} 0Z`}" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`;
}
var lt = `M12 20.6s-7.6-4.5-9.5-9.2C1.2 8.2 3 4.9 6.5 4.9c2.1 0 3.6 1.1 4.6 2.6.4.5.9.5 1.3 0 1-1.5 2.5-2.6 4.6-2.6 3.5 0 5.3 3.3 4 6.5-1.9 4.7-9 9.2-9 9.2z`,
  ut = `M12 2.9l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2l-5.6 2.9 1.1-6.2L3 9.5l6.2-.9z`,
  dt = {
    back: W(G(`M14.5 5.5L8 12l6.5 6.5`, 2.8)),
    close: W(G(`M6.5 6.5l11 11M17.5 6.5l-11 11`, 2.8)),
    chevronRight: W(G(`M9.5 5.5L16 12l-6.5 6.5`, 2.8)),
    chevronLeft: W(G(`M14.5 5.5L8 12l6.5 6.5`, 2.8)),
    gear: W(ct()),
    share: W(
      `<circle cx="18" cy="5.5" r="2.6" fill="currentColor"/><circle cx="6" cy="12" r="2.6" fill="currentColor"/><circle cx="18" cy="18.5" r="2.6" fill="currentColor"/>` +
        G(`M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1`, 2.1),
    ),
    trash: W(
      `<path d="M4.5 7h15M9.5 4h5a1 1 0 0 1 1 1v2h-7V5a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6.8 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h5a1.8 1.8 0 0 0 1.8-1.6l.9-12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
    ),
    copy: W(
      `<rect x="8.5" y="8.5" width="11" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H6.2A2.2 2.2 0 0 0 4 6.2v9.6A2.2 2.2 0 0 0 6.2 18h2.3" fill="none" stroke="currentColor" stroke-width="2"/>`,
    ),
    gift: W(
      `<rect x="3.5" y="8" width="17" height="4" rx="1.4" fill="currentColor"/><path d="M5 12h14v7.2a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 19.2V12z" fill="currentColor" opacity=".88"/><path d="M12 8v13" stroke="var(--7,#fff)" stroke-width="2"/><path d="M12 8c-1.8-3.4-5.2-3.4-5.2-1.2C6.8 8 9.2 8 12 8zm0 0c1.8-3.4 5.2-3.4 5.2-1.2C17.2 8 14.8 8 12 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
    ),
    bell: W(
      `<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v3.3l-1.5 2.4c-.3.5 0 1.2.6 1.2h12.8c.6 0 .9-.7.6-1.2L17.5 11.8V8.5A5.5 5.5 0 0 0 12 3z" fill="currentColor"/><path d="M9.8 17.6a2.3 2.3 0 0 0 4.4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    ),
    heart: W(
      `<path d="${lt}" fill="currentColor"/><path class="ic-shade-fill ic-depth" d="M20.5 9.6c.1 1 0 1.9-.4 2.9-1.9 4.7-8.1 8.1-8.1 8.1s3.6-3.3 5.9-6.6c1.2-1.7 2.1-3.1 2.6-4.4z"/><path class="ic-hi-fill" d="M5.2 8.9c-.3-1.5.8-2.6 2-2.5.8 0 1.2.6.8 1.1-.7.7-1.4 1.3-1.7 2.1-.3.6-.9.3-1.1-.7z"/>`,
    ),
    heartEmpty: W(
      `<path d="${lt}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`,
    ),
    star: W(
      `<path d="${ut}" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path class="ic-shade-fill ic-depth" d="M12 17.2l5.6 2.9-1.1-6.2 4.5-4.4-6.5 3.9z"/><path class="ic-hi-fill" d="M12 5.2l1.6 3.4-3.4.7z"/>`,
    ),
    starEmpty: W(
      `<path d="${ut}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,
    ),
    coin: W(
      `<circle class="coin-rim" cx="12" cy="12" r="10"/><circle class="coin-face" cx="12" cy="11.2" r="9.2"/><circle class="coin-ring" cx="12" cy="11.2" r="6.6" fill="none" stroke-width="1.6"/><path class="coin-mark" d="M9.2 11.4h4.2M11.8 8.8l2.6 2.6-2.6 2.6" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="coin-shine" d="M6.3 7.6a7 7 0 0 1 3.4-2.6" fill="none" stroke-width="1.4" stroke-linecap="round"/>`,
    ),
    bulb: W(
      `<path d="M12 2.8a6.6 6.6 0 0 0-4 11.9c.8.6 1.2 1.4 1.2 2.3h5.6c0-.9.4-1.7 1.2-2.3A6.6 6.6 0 0 0 12 2.8z" fill="currentColor"/>` +
        G(`M9.6 19.4h4.8M10.6 21.6h2.8`, 2.2) +
        `<path class="ic-hi-stroke" d="M9.4 8.4a3.2 3.2 0 0 1 2.4-2.1" fill="none" stroke-width="1.6" stroke-linecap="round"/>`,
    ),
    restart: W(G(`M4.8 12.2a7.3 7.3 0 1 0 2.3-5.4`) + G(`M4.2 4.2v4.6h4.6`)),
    pause: W(
      `<rect x="6.2" y="5" width="4" height="14" rx="1.6" fill="currentColor"/><rect x="13.8" y="5" width="4" height="14" rx="1.6" fill="currentColor"/>`,
    ),
    play: W(
      `<path d="M8 5.6v12.8a1.2 1.2 0 0 0 1.8 1l10-6.4a1.2 1.2 0 0 0 0-2L9.8 4.6A1.2 1.2 0 0 0 8 5.6z" fill="currentColor"/>`,
    ),
    video: W(
      `<rect x="2.5" y="5" width="14" height="14" rx="2.8" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M16.5 9.8l5-3v10.4l-5-3z" fill="currentColor"/><path d="M8 9.2v5.6l4.4-2.8z" fill="currentColor"/>`,
    ),
    calendar: W(
      `<rect x="3.5" y="5" width="17" height="15.5" rx="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/>` +
        G(`M3.8 10h16.4M8 3v4M16 3v4`, 2.2) +
        `<rect x="7" y="13" width="3.4" height="3.2" rx="0.9" fill="currentColor"/>`,
    ),
    zen: W(
      G(
        `M12 12c-2-3.4-3.8-5-6-5a5 5 0 0 0 0 10c2.2 0 4-1.6 6-5zm0 0c2 3.4 3.8 5 6 5a5 5 0 0 0 0-10c-2.2 0-4 1.6-6 5z`,
        2.3,
      ),
    ),
    grid: W(
      `<rect x="3.5" y="3.5" width="7.4" height="7.4" rx="2" fill="currentColor"/><rect x="13.1" y="3.5" width="7.4" height="7.4" rx="2" fill="currentColor"/><rect x="3.5" y="13.1" width="7.4" height="7.4" rx="2" fill="currentColor"/><rect x="13.1" y="13.1" width="7.4" height="7.4" rx="2" fill="currentColor" opacity=".55"/>`,
    ),
    lock: W(
      `<rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor"/>` +
        G(`M8.3 10.5V8a3.7 3.7 0 0 1 7.4 0v2.5`, 2.4),
    ),
    check: W(G(`M5.2 12.6l4.4 4.4 9.2-9.6`, 3)),
    flame: W(
      `<path d="M12.2 2.4c.9 3.6 5.6 5.8 5.6 11.2a5.8 5.8 0 0 1-11.6 0c0-3.1 1.8-4.7 2.9-6.3.5 1.9 1.5 3 2.7 3.2-.7-2.6-.6-5.6.4-8.1z" fill="currentColor"/><path d="M12 21.2a3 3 0 0 1-3-3c0-1.6 1.1-2.4 1.8-3.4.3 1 .9 1.6 1.6 1.7-.3-1.2 0-2.4.6-3.3.9 1.9 2 2.8 2 5a3 3 0 0 1-3 3z" class="ic-hi-fill"/>`,
    ),
    sound: W(
      `<path d="M4 9.2h3.4L12 5v14l-4.6-4.2H4z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>` +
        G(`M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2`, 2.1),
    ),
    bird: W(
      `<path d="M3.5 13.2c2.6.4 4.6-.2 6.2-1.9 1.2-3.3 3.6-5.3 6.6-5.3a3.3 3.3 0 0 1 3.2 2.4l1.9 1-2 .8c-.6 4.6-4.2 8-9 8.3-3.1.2-5.6-1.4-6.9-5.3z" fill="currentColor"/><circle cx="16.4" cy="8.6" r="1" class="ic-hi-fill"/>`,
    ),
    music: W(
      G(`M9 17.5V5.8l10-2v11.4`, 2.2) +
        `<circle cx="6.6" cy="17.6" r="2.8" fill="currentColor"/><circle cx="16.6" cy="15.4" r="2.8" fill="currentColor"/>`,
    ),
    vibrate: W(
      `<rect x="7.5" y="3.5" width="9" height="17" rx="2.4" fill="none" stroke="currentColor" stroke-width="2.1"/>` +
        G(`M3.6 8.5v7M20.4 8.5v7`, 2.1),
    ),
    contrast: W(
      `<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 3.4a8.6 8.6 0 0 1 0 17.2z" fill="currentColor"/>`,
    ),
    lines: W(
      `<path d="M4 6h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4 12h16" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M4 18.2h16" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>`,
    ),
    motion: W(
      `<circle cx="15" cy="12" r="5" fill="currentColor"/>` +
        G(`M3 9h4.4M2.4 12h5M3 15h4.4`, 2.1),
    ),
    tap: W(
      `<circle cx="12" cy="12" r="3.4" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>`,
    ),
    text: W(
      `<text x="9" y="18" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="system-ui,sans-serif">A</text><text x="18" y="18" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" font-family="system-ui,sans-serif">A</text>`,
    ),
    globe: W(
      `<circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="2.1"/>` +
        G(
          `M3.4 12h17.2M12 3.2c2.6 2.6 3.6 5.4 3.6 8.8s-1 6.2-3.6 8.8c-2.6-2.6-3.6-5.4-3.6-8.8s1-6.2 3.6-8.8z`,
          2,
        ),
    ),
    moon: W(
      `<path d="M19.6 14.6A8.4 8.4 0 0 1 9.4 4.4a8.4 8.4 0 1 0 10.2 10.2z" fill="currentColor"/>`,
    ),
    shield: W(
      `<path d="M12 2.8l7.6 3v5.6c0 4.6-3.2 8.3-7.6 9.8-4.4-1.5-7.6-5.2-7.6-9.8V5.8z" fill="currentColor"/><path d="M8.6 12l2.4 2.4 4.4-4.6" fill="none" class="ic-shade-stroke" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    ),
    info: W(
      `<circle cx="12" cy="12" r="9" fill="currentColor"/><path class="ic-shade-stroke" d="M12 10.8v6" stroke-width="2.4" stroke-linecap="round"/><circle class="ic-shade-fill" cx="12" cy="7.6" r="1.5"/>`,
    ),
    restore: W(G(`M19.2 12a7.2 7.2 0 1 1-2.1-5.1`) + G(`M19.6 4.4v4.4h-4.4`)),
    fit: W(G(`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`, 2.4)),
    home: W(
      `<path d="M3.6 11.2L12 4l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10.4V19a1.4 1.4 0 0 0 1.4 1.4h3.2v-5.2h2.8v5.2h3.2A1.4 1.4 0 0 0 18 19v-8.6" fill="currentColor"/>`,
    ),
    bolt: W(
      `<path d="M13.4 2.6L5.4 13.4h5.2l-1.2 8 8-10.8h-5.2z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`,
    ),
    clock: W(
      G(`M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z`, 2.2) +
        G(`M12 9v4.4l2.6 1.6`, 2.2) +
        G(`M10 2.6h4M18.6 6.2l1.4-1.4`, 2.2),
    ),
    trophy: W(
      `<path d="M7 3.8h10v5.4a5 5 0 0 1-10 0z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>` +
        G(
          `M7 5.6H4.4v1.6A3.4 3.4 0 0 0 7.6 10.6M17 5.6h2.6v1.6a3.4 3.4 0 0 1-3.2 3.4`,
          1.8,
        ) +
        G(`M12 14.2v3.2`, 2.2) +
        `<path d="M8 20.6h8v-1.2a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2z" fill="currentColor"/><path class="ic-hi-fill" d="M9.2 5.6h1.6v3.6a2.4 2.4 0 0 0 .6 1.6c-1.3-.2-2.2-1.3-2.2-2.6z"/>`,
    ),
    route: W(
      G(`M6 4.5c6 0 9 2 9 5s-6 3-6 6 3 4 9 4`, 2.6) +
        `<circle cx="6" cy="4.5" r="2.4" fill="currentColor"/><circle cx="18" cy="19.5" r="2.4" fill="currentColor"/>`,
    ),
    book: W(
      G(
        `M12 6.4C10 4.8 7 4.4 3.4 4.8v13.6c3.6-.4 6.6 0 8.6 1.6 2-1.6 5-2 8.6-1.6V4.8C17 4.4 14 4.8 12 6.4zM12 6.4V20`,
        2.1,
      ) +
        `<path d="M5.8 8.4h3.6v4.8H5.8zM14.6 8.4h3.6v4.8h-3.6z" fill="currentColor"/>`,
    ),
    cloud: W(
      `<path d="M7 19.4a4.4 4.4 0 0 1-.6-8.8 5.8 5.8 0 0 1 11.2 1.2 3.8 3.8 0 0 1-.4 7.6z" fill="currentColor"/>` +
        G(`M14.4 4.4l1.6 1.4 1.6-1.4M18.4 7l1.2 1 1.2-1`, 1.6),
    ),
  };
function K(e, t = ``) {
  let n = document.createElement(`span`);
  return ((n.className = `ic ${t}`.trim()), (n.innerHTML = dt[e]), n);
}
var ft = [];
function pt() {
  return document.getElementById(`overlay`) ?? document.body;
}
function mt(e, t = {}) {
  let n = t.dismissible ?? !0,
    r = t.variant === `sheet`,
    i = U(`div`, {
      class: `dlg ${r ? `m-sheet ` : ``}${t.className ?? ``}`.trim(),
      attrs: {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": t.label,
        "data-testid": t.testId,
      },
    }),
    a = U(`div`, { class: `dlg-scrim` }),
    o = U(`div`, { class: `dlg-layer${r ? ` m-layer--sheet` : ``}` }, a, i),
    s = !1,
    c = {
      el: i,
      get closed() {
        return s;
      },
      close() {
        if (s) return;
        s = !0;
        let e = ft.findIndex((e) => e.handle === c);
        (e >= 0 && ft.splice(e, 1),
          (o.inert = !0),
          (o.style.pointerEvents = `none`),
          o.classList.add(`out`),
          setTimeout(() => o.remove(), 200),
          t.onClose?.());
      },
    };
  return (
    t.closeButton &&
      i.append(
        U(
          `button`,
          {
            class: `m-icon-btn icon-btn m-icon-btn--touch m-state dlg-x`,
            attrs: {
              type: `button`,
              "aria-label": E(`a11y.close`),
              "data-testid": `dialog-close`,
            },
            on: { click: () => c.close() },
          },
          K(`close`),
        ),
      ),
    i.append(e),
    n && a.addEventListener(`click`, () => c.close()),
    pt().append(o),
    ft.push({ handle: c, opts: { ...t, dismissible: n } }),
    document.documentElement.classList.contains(`kbd`) &&
      requestAnimationFrame(() => {
        i.querySelector(`.m-btn--filled, button`)?.focus({ preventScroll: !0 });
      }),
    c
  );
}
function ht() {
  let e = ft[ft.length - 1];
  return e ? (e.opts.dismissible && e.handle.close(), !0) : !1;
}
function gt() {
  for (let e of [...ft]) e.handle.close();
}
var _t = null,
  vt;
function yt(e, t = `info`, n = 2200, r = `top`) {
  _t?.remove();
  let i = U(
    `div`,
    {
      class: `m-snackbar toast md-typescale-body-medium toast-${t} toast-${r}`,
      attrs: {
        role: `status`,
        "aria-live": `polite`,
        "data-testid": `snackbar`,
      },
    },
    t === `good` ? K(`check`) : t === `bad` ? K(`info`) : null,
    U(`span`, null, e),
  );
  (pt().append(i),
    (_t = i),
    clearTimeout(vt),
    (vt = setTimeout(() => {
      (i.classList.add(`out`), setTimeout(() => i.remove(), 250));
    }, n)));
}
function bt(e) {
  let t = (t, n) => t + Math.floor(e() * (n - t + 1)),
    n = t(6, 9),
    r = t(3, 9),
    i = n * r,
    a = new Set([i]),
    o = [i + n, i - r, i + 10, i - 1, i + r, i - n, i - 10, i + 1],
    s = t(0, o.length - 1);
  for (let e = 0; a.size < 4 && e < o.length; e++) {
    let t = o[(s + e) % o.length];
    t > 0 && a.add(t);
  }
  let c = [...a];
  for (let e = c.length - 1; e > 0; e--) {
    let n = t(0, e);
    [c[e], c[n]] = [c[n], c[e]];
  }
  return { a: n, b: r, options: c };
}
function xt(e, t = Math.random) {
  let n = bt(t),
    r = U(`div`, { class: `gate-answers` }),
    i = mt(
      U(
        `div`,
        { class: `dlg-body gate` },
        U(`div`, { class: `dlg-hero tertiary` }, K(`shield`)),
        U(
          `h2`,
          { class: `md-typescale-headline-small-emphasized` },
          E(`gate.title`),
        ),
        U(
          `p`,
          { class: `md-typescale-body-medium` },
          E(`gate.body`, { a: n.a, b: n.b }),
        ),
        r,
      ),
      { closeButton: !0, label: E(`gate.title`), testId: `dialog-gate` },
    );
  n.options.forEach((t, a) => {
    r.append(
      U(
        `button`,
        {
          class: `m-btn m-btn--m m-btn--tonal btn-secondary m-state md-typescale-title-medium-emphasized`,
          attrs: {
            type: `button`,
            "data-testid": `gate-${a}`,
            "data-right": t === n.a * n.b ? `1` : void 0,
          },
          on: {
            click: () => {
              (z.tick(),
                i.close(),
                t === n.a * n.b
                  ? e()
                  : yt(E(`gate.wrong`), `info`, 2600, `bottom`));
            },
          },
        },
        D(t),
      ),
    );
  });
}
var q = {
    U: { dx: 0, dy: -1 },
    D: { dx: 0, dy: 1 },
    L: { dx: -1, dy: 0 },
    R: { dx: 1, dy: 0 },
  },
  J = [`U`, `R`, `D`, `L`];
function St(e) {
  let t = new Uint8Array(e.w * e.h),
    n = (n, r, i) => {
      n >= 0 && r >= 0 && n < e.w && r < e.h && (t[r * e.w + n] = i);
    };
  for (let t of e.water ?? []) n(t.x, t.y, 1);
  for (let t of e.wind ?? []) {
    let e = J.indexOf(t.dir);
    e >= 0 && n(t.x, t.y, 2 + e);
  }
  return t;
}
function Ct(e, t) {
  return J[(J.indexOf(e) + (t === `R` ? 1 : 3)) % 4];
}
function wt(e, t, n, r, i) {
  let { w: a, h: o } = e,
    s = [],
    c = new Set(),
    l = n.x,
    u = n.y,
    d = r;
  for (;;) {
    if (((l += q[d].dx), (u += q[d].dy), l < 0 || u < 0 || l >= a || u >= o))
      return { steps: s, exit: d, loops: !1 };
    let e = t[u * a + l];
    e >= 2 ? (d = J[e - 2]) : e === 1 && i && (d = Ct(d, i));
    let n = (u * a + l) * 4 + J.indexOf(d);
    if (c.has(n)) return { steps: s, exit: d, loops: !0 };
    (c.add(n), s.push({ x: l, y: u, dir: d }));
  }
}
var Tt = [
  `doyel`,
  `bok`,
  `shalik`,
  `kak`,
  `pecha`,
  `machranga`,
  `tia`,
  `kokil`,
  `bulbul`,
];
function Et(e, t, n) {
  return t >= 0 && n >= 0 && t < e.w && n < e.h;
}
function Dt(e) {
  return e.cells[0];
}
function Ot(e, t, n = St(e)) {
  return wt(e, n, Dt(t), t.dir, t.kind === `machranga` ? t.turn : void 0);
}
var kt = (e) => `${e.x},${e.y}`;
function At(e) {
  let t = [];
  if (
    (e.v !== 1 && t.push(`unknown version ${String(e.v)}`),
    !(e.w >= 1 && e.h >= 1 && Number.isInteger(e.w) && Number.isInteger(e.h)))
  )
    return (t.push(`bad size`), t);
  let n = new Map(),
    r = (r, i) => {
      Et(e, r.x, r.y) || t.push(`${i} is outside the board at ${r.x},${r.y}`);
      let a = kt(r),
        o = n.get(a);
      (o && t.push(`${i} overlaps ${o} at ${a}`), n.set(a, i));
    },
    i = new Set(),
    a = new Map();
  for (let n of e.birds) {
    let o = `${n.kind} ${n.id}`;
    if (
      (i.has(n.id) && t.push(`duplicate bird id ${n.id}`),
      i.add(n.id),
      Tt.includes(n.kind) ||
        t.push(`bird ${n.id} has an unknown kind ${String(n.kind)}`),
      q[n.dir] || t.push(`bird ${n.id} has no direction`),
      n.cells.length < 1 && t.push(`bird ${n.id} has no cells`),
      n.kind === `bok`)
    ) {
      let e = q[n.dir],
        r =
          e &&
          n.cells.every(
            (t, r) =>
              t.x === n.cells[0].x - e.dx * r &&
              t.y === n.cells[0].y - e.dy * r,
          );
      (n.cells.length < 2 || n.cells.length > 3 || !r) &&
        t.push(`${o} must be 2-3 cells in a straight line behind its head`);
    } else n.cells.length !== 1 && t.push(`${o} must have one cell`);
    for (let e of n.cells) r(e, `bird ${n.id}`);
    let s = n.kind === `shalik` || n.kind === `tia`;
    if (
      (s && n.group === void 0 && t.push(`${o} needs a group`),
      !s && n.group !== void 0 && t.push(`${o} cannot be in a group`),
      s && n.group !== void 0 && a.set(n.group, [...(a.get(n.group) ?? []), n]),
      n.kind === `kak`)
    ) {
      let r = n.count;
      r === void 0 || !Number.isInteger(r) || r < 1 || r > 9
        ? t.push(`${o} needs a count from 1 to 9`)
        : r > e.birds.length - 1 &&
          t.push(
            `${o} waits for ${r} birds but the board has only ${e.birds.length - 1} others`,
          );
    } else n.count !== void 0 && t.push(`${o} cannot have a count`);
    n.kind === `machranga`
      ? n.turn !== `L` &&
        n.turn !== `R` &&
        t.push(`${o} needs a turn side (L or R)`)
      : n.turn !== void 0 && t.push(`${o} cannot have a turn side`);
  }
  for (let [e, n] of a) {
    let r = new Set(n.map((e) => e.kind));
    if (r.size > 1) t.push(`group ${e} mixes ${[...r].join(` and `)}`);
    else if (n[0].kind === `shalik`)
      ((n.length < 2 || n.length > 4) &&
        t.push(`flock ${e} must have 2-4 shaliks`),
        new Set(n.map((e) => e.dir)).size > 1 &&
          t.push(`flock ${e} must face one way`),
        jt(n.map((e) => e.cells[0])) ||
          t.push(`flock ${e} must sit side by side`));
    else if (n.length !== 2) t.push(`pair ${e} must have exactly 2 tias`);
    else {
      let [r, i] = [n[0].cells[0], n[1].cells[0]];
      Math.abs(r.x - i.x) + Math.abs(r.y - i.y) < 2 &&
        t.push(`pair ${e} must sit apart`);
    }
  }
  for (let t of e.bushes ?? []) r(t, `bush`);
  for (let t of e.voids ?? []) r(t, `void`);
  for (let t of e.water ?? []) r(t, `water`);
  for (let n of e.wind ?? [])
    (J.includes(n.dir) || t.push(`wind at ${n.x},${n.y} has no direction`),
      r(n, `wind`));
  if ((e.birds.length === 0 && t.push(`no birds`), t.length === 0)) {
    let n = St(e);
    for (let r of e.birds)
      r.kind !== `kak` &&
        Ot(e, r, n).loops &&
        t.push(`bird ${r.id} never leaves: its path loops`);
  }
  return t;
}
function jt(e) {
  if (e.length === 0) return !1;
  let t = new Set(e.map(kt)),
    n = new Set([kt(e[0])]),
    r = [e[0]];
  for (; r.length;) {
    let e = r.pop();
    for (let i of J) {
      let a = { x: e.x + q[i].dx, y: e.y + q[i].dy },
        o = kt(a);
      t.has(o) && !n.has(o) && (n.add(o), r.push(a));
    }
  }
  return n.size === t.size;
}
function Mt(e) {
  let t = new Int32Array(e.w * e.h).fill(-1),
    n = new Map(),
    r = new Set(),
    i = new Set(),
    a = new Set(),
    o = new Map(),
    s = St(e),
    c = new Map(),
    l = new Map();
  for (let n of e.bushes ?? []) t[n.y * e.w + n.x] = -2;
  let u = [...e.birds].sort((e, t) => e.id - t.id);
  for (let d of u) {
    (n.set(d.id, d), r.add(d.id));
    for (let n of d.cells) t[n.y * e.w + n.x] = d.id;
    (c.set(d.id, Ot(e, d, s)),
      d.kind === `pecha` && i.add(d.id),
      d.kind === `kokil` && a.add(d.id),
      d.kind === `kak` && o.set(d.id, d.count ?? 1),
      d.group !== void 0 && l.set(d.group, [...(l.get(d.group) ?? []), d.id]));
  }
  let d = e.hearts ?? 3;
  return {
    level: e,
    occ: t,
    alive: r,
    byId: n,
    hearts: d,
    maxHearts: d,
    taps: 0,
    bumps: 0,
    asleep: i,
    hidden: a,
    waits: o,
    tiles: s,
    paths: c,
    groups: l,
  };
}
function Nt(e) {
  return {
    ...e,
    occ: e.occ.slice(),
    alive: new Set(e.alive),
    asleep: new Set(e.asleep),
    hidden: new Set(e.hidden),
    waits: new Map(e.waits),
  };
}
function Pt(e, t, n) {
  if (!Et(e.level, t, n)) return null;
  let r = e.occ[n * e.level.w + t];
  return r >= 0 ? r : null;
}
function Ft(e, t) {
  let n = e.byId.get(t);
  return !n || n.group === void 0
    ? [t]
    : (e.groups.get(n.group) ?? [t]).filter((t) => e.alive.has(t));
}
function It(e, t) {
  let n = e.byId.get(t),
    r = e.paths.get(t);
  if (!n || !r) return null;
  let i = n.group === void 0 ? null : new Set(Ft(e, t)),
    a = e.level.w;
  for (let n of r.steps) {
    let r = e.occ[n.y * a + n.x];
    if (r === -2) return { kind: `bush`, cell: { x: n.x, y: n.y } };
    if (r >= 0 && r !== t && !i?.has(r))
      return { kind: `bird`, id: r, cell: { x: n.x, y: n.y } };
  }
  if (r.loops) {
    let e = r.steps[r.steps.length - 1] ?? Dt(n);
    return { kind: `loop`, cell: { x: e.x, y: e.y } };
  }
  return null;
}
function Lt(e, t) {
  return !e.alive.has(t) || e.hidden.has(t) || e.byId.get(t).kind === `kak`
    ? !1
    : Ft(e, t).every((t) => It(e, t) === null);
}
function Rt(e) {
  let t = [],
    n = new Set();
  for (let r of [...e.alive].sort((e, t) => e - t)) {
    if (n.has(r)) continue;
    let i = Ft(e, r);
    for (let e of i) n.add(e);
    Lt(e, r) && t.push(i[0]);
  }
  return t;
}
function zt(e) {
  return e.alive.size === 0;
}
function Bt(e) {
  return e.hearts <= 0 && e.alive.size > 0;
}
function Vt(e, t) {
  let n = e.byId.get(t);
  for (let t of n.cells) e.occ[t.y * e.level.w + t.x] = -1;
  (e.alive.delete(t),
    e.asleep.delete(t),
    e.hidden.delete(t),
    e.waits.delete(t));
}
function Ht(e, t) {
  let n = [],
    r = [];
  for (let r of t) {
    Vt(e, r);
    let t = e.paths.get(r);
    n.push({ id: r, how: `fly`, steps: t.steps, exit: t.exit });
  }
  for (let t = 0; t < n.length; t++) {
    let i = e.byId.get(n[t].id);
    for (let t of i.cells)
      for (let n of J) {
        let i = Pt(e, t.x + q[n].dx, t.y + q[n].dy);
        i !== null && e.hidden.delete(i) && r.push(i);
      }
    for (let [t, r] of [...e.waits].sort((e, t) => e[0] - t[0]))
      e.alive.has(t) &&
        (r > 1
          ? e.waits.set(t, r - 1)
          : (Vt(e, t), n.push({ id: t, how: `lift` })));
  }
  return { left: n, revealed: r };
}
function Ut(e, t) {
  if (!e.alive.has(t) || zt(e) || Bt(e)) return { kind: `ignored` };
  let n = e.byId.get(t);
  if ((e.taps++, n.kind === `kak`))
    return { kind: `stubborn`, id: t, wait: e.waits.get(t) ?? 0 };
  if (e.hidden.has(t)) return { kind: `hidden`, id: t };
  if (e.asleep.delete(t)) return { kind: `woke`, id: t };
  let r = Ft(e, t),
    i = [t, ...r.filter((e) => e !== t)];
  for (let n of i) {
    let r = It(e, n);
    if (!r) continue;
    ((e.hearts = Math.max(0, e.hearts - 1)), e.bumps++);
    let i = e.paths.get(n).steps,
      a =
        r.kind === `loop`
          ? i.length
          : i.findIndex((e) => e.x === r.cell.x && e.y === r.cell.y);
    return {
      kind: `bumped`,
      id: t,
      by: n,
      obstacle: r,
      lane: i.slice(0, a).map(({ x: e, y: t }) => ({ x: e, y: t })),
      hearts: e.hearts,
    };
  }
  let a = e.paths.get(t).steps.map(({ x: e, y: t }) => ({ x: e, y: t })),
    { left: o, revealed: s } = Ht(e, r);
  return { kind: `flew`, id: t, lane: a, left: o, revealed: s };
}
function Wt(e, t) {
  e.hearts += t;
}
function Gt(e) {
  let t = Nt(e);
  t.hearts = Math.max(t.hearts, 1);
  let n = [],
    r = [];
  for (;;) {
    let e = Rt(t);
    if (e.length === 0) break;
    r.push(e.length);
    for (let r of e) {
      if (!t.alive.has(r)) continue;
      t.asleep.has(r) && (Ut(t, r), n.push(r));
      let e = Ut(t, r);
      if (e.kind !== `flew`)
        throw Error(`solver: bird ${r} was ready but did not fly (${e.kind})`);
      n.push(r);
    }
  }
  let i = zt(t);
  return {
    solvable: i,
    order: n,
    depth: r.length,
    freeAtStart: r[0] ?? 0,
    freePerRound: r,
    minTaps: i ? n.length : 0,
    stuck: [...t.alive].sort((e, t) => e - t),
  };
}
function Kt(e) {
  return Gt(Mt(e));
}
function qt(e) {
  let t = Rt(e),
    n = null,
    r = -1;
  for (let i of t) {
    let t = Nt(e);
    ((t.hearts = Math.max(t.hearts, 1)), t.asleep.has(i) && Ut(t, i), Ut(t, i));
    let a = zt(t) ? 2 ** 53 - 1 : Rt(t).length;
    a > r && ((n = i), (r = a));
  }
  return n;
}
var Jt = new (class {
  constructor(e) {
    (R(this, `verbose`, void 0), (this.verbose = e));
  }
  track(e, t) {
    if (this.verbose)
      try {
        console.info(`[analytics] ${e}`, t ?? {});
      } catch {}
  }
})(!1);
function Yt(e) {
  let t = new Map(Object.entries(e ?? {}));
  return {
    async get(e) {
      return t.has(e) ? t.get(e) : null;
    },
    async set(e, n) {
      t.set(e, n);
    },
    async remove(e) {
      t.delete(e);
    },
    dump() {
      return Object.fromEntries(t);
    },
  };
}
function Xt() {
  let e = null,
    t = () =>
      e ?? (e = B(() => import(`./esm-ziLHEAnR.js`), [], import.meta.url));
  return {
    async get(e) {
      let { Preferences: n } = await t();
      return (await n.get({ key: e })).value ?? null;
    },
    async set(e, n) {
      let { Preferences: r } = await t();
      await r.set({ key: e, value: n });
    },
    async remove(e) {
      let { Preferences: n } = await t();
      await n.remove({ key: e });
    },
  };
}
function Zt(e) {
  let t = Yt(),
    n = !0;
  async function r(r) {
    if (n)
      try {
        let t = await e.get(r);
        if (t !== null) return t;
      } catch {
        n = !1;
      }
    return t.get(r);
  }
  return {
    async getJSON(e) {
      let t = await r(e);
      if (t == null) return null;
      try {
        return JSON.parse(t);
      } catch {
        return null;
      }
    },
    async setJSON(r, i) {
      let a;
      try {
        a = JSON.stringify(i);
      } catch {
        return;
      }
      if ((await t.set(r, a), n))
        try {
          await e.set(r, a);
        } catch {
          n = !1;
        }
    },
    async remove(n) {
      await t.remove(n);
      try {
        await e.remove(n);
      } catch {}
    },
  };
}
var Qt = `U+0980-09FF, U+200C-200D, U+25CC`,
  $t = [
    { family: `Baloo 2`, file: `Baloo2-600SemiBold.woff2`, weight: `600` },
    { family: `Baloo 2`, file: `Baloo2-800ExtraBold.woff2`, weight: `800` },
    {
      family: `Baloo Da 2`,
      file: `BalooDa2-600SemiBold.woff2`,
      weight: `600`,
      range: Qt,
    },
    {
      family: `Baloo Da 2`,
      file: `BalooDa2-800ExtraBold.woff2`,
      weight: `800`,
      range: Qt,
    },
  ],
  en = new Map();
function tn() {
  if (typeof FontFace < `u` && document.fonts) {
    for (let e of $t)
      if (!en.has(e.file))
        try {
          let t =
              globalThis.__pakhiFonts?.[e.file] ??
              new URL(`fonts/${e.file}`, document.baseURI).href,
            n = new FontFace(e.family, `url("${t}") format("woff2")`, {
              weight: e.weight,
              style: `normal`,
              display: `swap`,
              ...(e.range ? { unicodeRange: e.range } : {}),
            });
          (document.fonts.add(n), en.set(e.file, n));
        } catch {}
  }
}
async function nn(e) {
  tn();
  let t = $t.filter((t) => t.family === `Baloo 2` || e === `bn`);
  await Promise.all(
    t.map((e) =>
      en
        .get(e.file)
        ?.load()
        .catch(() => void 0),
    ),
  );
}
var rn = class {
    constructor(e, t) {
      (R(this, `root`, void 0),
        R(this, `animate`, void 0),
        R(this, `factories`, new Map()),
        R(this, `stack`, []),
        R(this, `inst`, null),
        R(this, `listeners`, new Set()),
        (this.root = e),
        (this.animate = t));
    }
    register(e, t) {
      this.factories.set(e, t);
    }
    get current() {
      return this.stack.length ? this.stack[this.stack.length - 1].name : null;
    }
    get depth() {
      return this.stack.length;
    }
    onChange(e) {
      return (this.listeners.add(e), () => this.listeners.delete(e));
    }
    go(e, t = {}, n = {}) {
      (n.reset ? (this.stack = []) : n.replace && this.stack.pop(),
        this.stack.push({ name: e, params: t }),
        this.show(`forward`));
    }
    back() {
      return this.inst?.onBack?.()
        ? !0
        : this.stack.length <= 1
          ? !1
          : (this.stack.pop(), this.show(`back`), !0);
    }
    refresh() {
      this.show(`none`);
    }
    show(e) {
      let t = this.stack[this.stack.length - 1],
        n = this.factories.get(t.name);
      if (!n) throw Error(`no screen ${t.name}`);
      let r = this.inst,
        i = n(t.params);
      ((this.inst = i),
        i.el.classList.add(`screen`),
        (i.el.dataset.testid = `screen-${t.name}`));
      let a = this.animate() && e !== `none`;
      (a && i.el.classList.add(e === `back` ? `enter-back` : `enter`),
        this.root.append(i.el),
        r &&
          (r.destroy(),
          a
            ? (r.el.classList.add(`leave`),
              r.el.setAttribute(`aria-hidden`, `true`),
              (r.el.style.pointerEvents = `none`),
              setTimeout(() => r.el.remove(), 260))
            : r.el.remove()),
        requestAnimationFrame(() => i.mounted?.()));
      for (let e of this.listeners) e(t.name);
    }
  },
  an = new URL(`bok-B4i9rh3r.mp3`, import.meta.url).href,
  on = new URL(`bulbul-DLScbwaI.mp3`, import.meta.url).href,
  sn = {
    note: "Bird calls in this folder: cut from xeno-canto recordings (CC BY, CC BY-SA or CC0 only, never NC). Each clip is a cut of the original: start and length in seconds, high-pass filtered, faded and loudness-normalised; the clip keeps the original licence (share-alike). Rebuild with `npx tsx tools/audio/calls.ts` (needs xeno-canto.org reachable). The Doyel has no file: every Oriental Magpie-Robin recording on xeno-canto is restricted (a cage-bird trade species), so its song is synthesised in code (src/services/audio.ts, doyelSong).",
    calls: [
      {
        kind: `bok`,
        file: `bok.mp3`,
        species: `Egretta garzetta`,
        name: `Little Egret`,
        xc: 432219,
        url: `https://xeno-canto.org/432219`,
        recordist: `Joost van Bruggen`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `Spain`,
        type: `flight call`,
        start: 5.5,
        length: 1.6,
        highpass: 300,
      },
      {
        kind: `shalik`,
        file: `shalik.mp3`,
        species: `Acridotheres tristis`,
        name: `Common Myna`,
        xc: 1003188,
        url: `https://xeno-canto.org/1003188`,
        recordist: `Ujjal Kishor De`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `India`,
        type: `call, song`,
        start: 2.6,
        length: 2.2,
        highpass: 500,
      },
      {
        kind: `kak`,
        file: `kak.mp3`,
        species: `Corvus splendens`,
        name: `House Crow`,
        xc: 662882,
        url: `https://xeno-canto.org/662882`,
        recordist: `Vihansith Kulatunga`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `Sri Lanka`,
        type: `alarm call, call`,
        start: 1.45,
        length: 1.6,
        highpass: 300,
      },
      {
        kind: `pecha`,
        file: `pecha.mp3`,
        species: `Athene brama`,
        name: `Spotted Owlet`,
        xc: 1025796,
        url: `https://xeno-canto.org/1025796`,
        recordist: `Ujjal Kishor De`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `India`,
        type: `call`,
        start: 6.3,
        length: 2,
        highpass: 500,
      },
      {
        kind: `machranga`,
        file: `machranga.mp3`,
        species: `Halcyon smyrnensis`,
        name: `White-throated Kingfisher`,
        xc: 676929,
        url: `https://xeno-canto.org/676929`,
        recordist: `Manoj Karingamadathil`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `India`,
        type: `flight call`,
        start: 1,
        length: 2,
        highpass: 500,
      },
      {
        kind: `tia`,
        file: `tia.mp3`,
        species: `Psittacula krameri`,
        name: `Rose-ringed Parakeet`,
        xc: 474519,
        url: `https://xeno-canto.org/474519`,
        recordist: `Marie-Lan Taÿ Pamart`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `France`,
        type: `call`,
        start: 13.25,
        length: 1.6,
        highpass: 500,
      },
      {
        kind: `kokil`,
        file: `kokil.mp3`,
        species: `Eudynamys scolopaceus`,
        name: `Asian Koel`,
        xc: 787963,
        url: `https://xeno-canto.org/787963`,
        recordist: `Sudipto Roy`,
        license: `CC BY-SA 4.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/4.0/`,
        country: `India`,
        type: `song`,
        start: 17.05,
        length: 2.2,
        highpass: 350,
      },
      {
        kind: `bulbul`,
        file: `bulbul.mp3`,
        species: `Pycnonotus cafer`,
        name: `Red-vented Bulbul`,
        xc: 129368,
        url: `https://xeno-canto.org/129368`,
        recordist: `Sudipto Roy`,
        license: `CC BY-SA 3.0`,
        licenseUrl: `https://creativecommons.org/licenses/by-sa/3.0/`,
        country: `India`,
        type: `song`,
        start: 69.7,
        length: 1.8,
        highpass: 500,
      },
    ],
  },
  cn = new URL(`kak-y8PSYV4I.mp3`, import.meta.url).href,
  ln = new URL(`kokil-BvyfJL-m.mp3`, import.meta.url).href,
  un = new URL(`machranga-URjjTbw_.mp3`, import.meta.url).href,
  dn = new URL(`pecha-DAu9z8Hf.mp3`, import.meta.url).href,
  fn = {
    bok: an,
    shalik: new URL(`shalik-3JGlXROC.mp3`, import.meta.url).href,
    kak: cn,
    pecha: dn,
    machranga: un,
    tia: new URL(`tia-Cj4uZc11.mp3`, import.meta.url).href,
    kokil: ln,
    bulbul: on,
  },
  pn = sn.calls,
  Y = {
    name: `Bird Escape Puzzle`,
    storeTitle: `Bird Escape: Brain Puzzle Game`,
    studio: `Cynora`,
    privacyUrl: `https://cynorra.github.io/bird-bulmaca/privacy/`,
    privacyUrlTr: `https://cynorra.github.io/bird-bulmaca/privacy/#tr`,
    privacyUrlBn: ``,
    privacyUrlHi: ``,
  };
function mn(e) {
  return Y.privacyUrl
    ? (e === `tr`
        ? Y.privacyUrlTr
        : e === `bn`
          ? Y.privacyUrlBn
          : e === `hi`
            ? Y.privacyUrlHi
            : ``) || Y.privacyUrl
    : ``;
}
var hn = new Map();
function gn(e, t) {
  let n = hn.get(e);
  return (n || hn.set(e, (n = new Set())), n.add(t), () => n.delete(t));
}
function _n(e) {
  for (let t of hn.get(e) ?? [])
    try {
      t();
    } catch {}
}
function vn(e) {
  return U(
    `button`,
    {
      class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state back`,
      attrs: {
        type: `button`,
        "aria-label": E(`common.back`),
        "data-testid": `back`,
      },
      on: {
        click: () => {
          (z.tick(),
            e
              ? e()
              : H.router.back() || H.router.go(`home`, {}, { reset: !0 }));
        },
      },
    },
    K(`back`),
  );
}
function yn(e, t) {
  return U(
    `header`,
    { class: `m-top-app-bar topbar` },
    vn(),
    U(`h1`, { class: `md-typescale-title-large-emphasized` }, e),
    U(`div`, null, t ?? null),
  );
}
function __openShopDlg() {
  let __bal = U(
      `p`,
      { class: `balance md-typescale-body-medium` },
      E(`shop.balance`, {
        c: D(H.save.wallet.coins),
        h: D(H.save.wallet.hints),
      }),
    ),
    __refresh = () => {
      __bal.textContent = E(`shop.balance`, {
        c: D(H.save.wallet.coins),
        h: D(H.save.wallet.hints),
      });
      __b1.disabled = H.save.wallet.coins < 30;
      __b5.disabled = H.save.wallet.coins < 120;
    },
    __buy = (cost, hints) => {
      if (H.save.wallet.coins < cost) return;
      wn(-cost);
      H.save.wallet.hints = Math.min(1e5, (H.save.wallet.hints || 0) + hints);
      H.persist();
      _n(`wallet`);
      z.coin();
      V.success();
      __refresh();
      yt(E(`daily_login.toast_hints`, { n: hints }), `good`, 2000, `bottom`);
    },
    __b1 = U(
      `button`,
      {
        class: `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
        attrs: { type: `button`, disabled: H.save.wallet.coins < 30 },
        on: { click: () => __buy(30, 1) },
      },
      K(`bulb`),
      E(`shop.buy_1`),
    ),
    __b5 = U(
      `button`,
      {
        class: `m-btn m-btn--m m-btn--tonal btn-secondary m-btn--wide m-state`,
        attrs: { type: `button`, disabled: H.save.wallet.coins < 120 },
        on: { click: () => __buy(120, 5) },
      },
      K(`bulb`),
      E(`shop.buy_5`),
    ),
    __adC = __isAdsSupported()
      ? U(
          `button`,
          {
            class: `m-btn m-btn--m m-btn--tonal btn-secondary btn-ad m-btn--wide m-state`,
            attrs: { type: `button` },
          },
          K(`video`),
          E(`shop.ad_coins`),
        )
      : null,
    __adH = __isAdsSupported()
      ? U(
          `button`,
          {
            class: `m-btn m-btn--m m-btn--tonal btn-secondary btn-ad m-btn--wide m-state`,
            attrs: { type: `button` },
          },
          K(`video`),
          E(`shop.ad_hint`),
        )
      : null,
    __dlg = mt(
      U(
        `div`,
        { class: `dlg-body` },
        U(`div`, { class: `dlg-hero` }, K(`coin`, `ic-coin`)),
        U(
          `h2`,
          { class: `md-typescale-headline-small-emphasized` },
          E(`shop.title`),
        ),
        __bal,
        U(`div`, { class: `dlg-actions` }, __b1, __b5, __adC, __adH),
      ),
      { closeButton: !0, label: E(`shop.title`), testId: `dialog-shop` },
    ),
    __bindAd = (btn, labelKey, onReward) => {
      btn &&
        btn.addEventListener(`click`, async () => {
          if (__dlg.closed || btn.disabled) return;
          btn.disabled = !0;
          btn.textContent = E(`ad.loading`);
          let res = await __showRewardedAd({
            onPause: () => z.suspend(),
            onResume: () => z.resume(),
          });
          if (res.status === `rewarded`) {
            onReward();
            z.coin();
            V.success();
            if (!__dlg.closed) __refresh();
          } else if (!__dlg.closed) {
            yt(
              E(
                res.status === `cancelled`
                  ? `ad.reward_cancelled`
                  : `ad.not_ready`,
              ),
              `info`,
              2200,
              `bottom`,
            );
          }
          if (!__dlg.closed) {
            btn.disabled = !1;
            btn.textContent = ``;
            btn.append(K(`video`), E(labelKey));
          }
        });
    };
  __bindAd(__adC, `shop.ad_coins`, () => {
    wn(20);
    yt(E(`shop.coins_ok`), `good`, 2200, `bottom`);
  });
  __bindAd(__adH, `shop.ad_hint`, () => {
    H.save.wallet.hints = Math.min(1e5, (H.save.wallet.hints || 0) + 1);
    H.persist();
    _n(`wallet`);
    yt(E(`ad.reward_hint_ok`), `good`, 2200, `bottom`);
  });
}
function bn() {
  let e = U(`b`, null, D(H.save.wallet.coins)),
    t = U(
      `button`,
      {
        class: `m-chip coin-pill md-typescale-label-large-emphasized m-state`,
        attrs: {
          type: `button`,
          "aria-label": E(`a11y.coins`, { n: H.save.wallet.coins }),
          "data-testid": `coin-balance`,
        },
        on: {
          click: () => {
            (z.tick(), __openShopDlg());
          },
        },
      },
      K(`coin`, `ic-coin`),
      e,
    ),
    n = H.save.wallet.coins,
    r = gn(`wallet`, () => {
      let i = H.save.wallet.coins;
      if (!t.isConnected) {
        r();
        return;
      }
      if (i === n) return;
      let a = n;
      n = i;
      let o = performance.now(),
        s = () => {
          let t = Math.min(1, (performance.now() - o) / 600);
          ((e.textContent = D(Math.round(a + (i - a) * t))),
            t < 1 && requestAnimationFrame(s));
        };
      (requestAnimationFrame(s),
        t.classList.remove(`bump`),
        t.offsetWidth,
        t.classList.add(`bump`),
        t.setAttribute(`aria-label`, E(`a11y.coins`, { n: i })));
    });
  return t;
}
function xn(e, t, n) {
  let r = U(
    `button`,
    {
      class: `m-switch switch m-target${e ? ` on` : ``}`,
      attrs: {
        type: `button`,
        role: `switch`,
        "aria-checked": String(e),
        "aria-label": t,
      },
    },
    U(`i`),
  );
  return (
    r.addEventListener(`click`, () => {
      let e = !r.classList.contains(`on`);
      (r.classList.toggle(`on`, e),
        r.setAttribute(`aria-checked`, String(e)),
        z.tick(),
        n(e));
    }),
    r
  );
}
function Sn(e, t, n, r) {
  let i = U(`div`, {
      class: `m-seg seg`,
      attrs: { role: `radiogroup`, "aria-label": r },
    }),
    a = (e, t) => {
      (e.classList.toggle(`on`, t),
        e.setAttribute(`aria-checked`, String(t)),
        e.querySelector(`.ic`)?.remove(),
        t && e.prepend(K(`check`)));
    };
  for (let r of e) {
    let e = U(
      `button`,
      {
        class: `m-seg-btn seg-btn m-state m-target md-typescale-label-large`,
        attrs: { type: `button`, role: `radio` },
      },
      r.label,
    );
    (a(e, r.value === t),
      e.addEventListener(`click`, () => {
        for (let t of i.children) a(t, t === e);
        (z.tick(), n(r.value));
      }),
      i.append(e));
  }
  return i;
}
function Cn(e, t) {
  return U(`span`, { class: `row-ic c${t}` }, K(e));
}
function __breakAdHooks() {
  const coins = 15;
  const text = __adIntroText(w);
  return {
    onPause: () => z.suspend(),
    onResume: () => z.resume(),
    confirm: () =>
      new Promise((resolve) => {
        let accepted = !1;
        const button = (cls, testId, label, ok) =>
          U(
            `button`,
            {
              class: `m-btn m-btn--m ${cls} m-btn--wide m-state`,
              attrs: { type: `button`, "data-testid": testId },
              on: {
                click: () => {
                  ((accepted = ok), dlg.close());
                },
              },
            },
            ok ? K(`video`) : null,
            label,
          );
        const dlg = mt(
          U(
            `div`,
            { class: `dlg-body` },
            U(`div`, { class: `dlg-hero` }, K(`coin`, `ic-coin`)),
            U(`h2`, { class: `md-typescale-headline-small-emphasized` }, text.title),
            U(`p`, { class: `md-typescale-body-medium` }, se(text.body, { n: coins })),
            button(`m-btn--filled btn-primary`, `break-ad-watch`, text.watch, !0),
            button(`m-btn--text btn-ghost`, `break-ad-skip`, text.skip, !1),
          ),
          { label: text.title, testId: `dialog-break-ad`, onClose: () => resolve(accepted) },
        );
      }),
    onReward: () => {
      wn(coins);
      z.coin();
      yt(E(`daily_login.toast_coins`, { n: coins }), `good`, 2400, `bottom`);
    },
  };
}
function wn(e) {
  ((H.save.wallet.coins = Math.min(_e, Math.max(0, H.save.wallet.coins + e))),
    H.persist(),
    _n(`wallet`));
}
var Tn = `1.1.4`;
function En() {
  return Tn;
}
function Dn() {
  let e = H.save.settings,
    t = (t, n, r = !1) => {
      ((e[t] = n),
        H.applySettings(),
        H.persist(),
        Jt.track(`settings_change`, { key: String(t), value: String(n) }),
        r && H.router.refresh());
    },
    n = (e, t) =>
      U(
        `span`,
        { class: `row-label md-typescale-body-large` },
        e,
        t ? U(`small`, { class: `md-typescale-body-medium` }, t) : null,
      ),
    r = (r, i, a, o, s = !1) =>
      U(
        `label`,
        { class: `row`, attrs: { "data-testid": `setting-${o}` } },
        Cn(r, i),
        n(a),
        xn(!!e[o], a, (e) => {
          ((o === `music` || o === `sound` || o === `calls`) && z.unlock(),
            t(o, e, s));
        }),
      ),
    i = (e, t, r, i, a, o) => {
      let s = U(
        `button`,
        {
          class: `row row-link m-state`,
          attrs: { type: `button`, "data-testid": o },
        },
        Cn(e, t),
        n(r, a),
        K(`chevronRight`, `row-go`),
      );
      return (
        s.addEventListener(`click`, () => {
          (z.tick(), i());
        }),
        s
      );
    },
    a = (e, ...t) => [
      U(`h2`, { class: `list-header md-typescale-title-small-emphasized` }, e),
      U(`div`, { class: `m-list` }, ...t),
    ],
    o = Sn(
      [
        { value: `night`, label: E(`settings.theme_night`) },
        { value: `paper`, label: E(`settings.theme_paper`) },
      ],
      e.theme,
      (e) => t(`theme`, e, !0),
      E(`settings.theme`),
    ),
    s = Sn(
      [
        { value: 1, label: `A` },
        { value: 1.15, label: `A+` },
        { value: 1.3, label: `A++` },
      ],
      e.textScale,
      (e) => t(`textScale`, e, !0),
      E(`settings.text_size`),
    ),
    c = Sn(
      ee.map((e) => ({ value: e, label: S[e] })),
      e.lang,
      (n) => {
        ((e.langPicked = !0),
          t(`lang`, n, !0),
          __syncNotifs(!!e.notifications, n, !1).catch(() => {}));
      },
      E(`settings.language`),
    );
  return {
    el: U(
      `section`,
      { class: `settings` },
      U(
        `div`,
        { class: `page scroll` },
        yn(E(`settings.title`)),
        ...a(
          E(`settings.section_audio`),
          r(`bird`, 3, E(`settings.calls`), `calls`),
          r(`sound`, 1, E(`settings.sound`), `sound`),
          r(`clock`, 2, E(`settings.timer_beeps`), `timerBeeps`),
          r(`music`, 4, E(`settings.music`), `music`),
          r(`vibrate`, 5, E(`settings.haptics`), `haptics`),
          U(
            `label`,
            { class: `row`, attrs: { "data-testid": `setting-notifications` } },
            Cn(`bell`, 6),
            n(E(`settings.notifications`)),
            xn(!!e.notifications, E(`settings.notifications`), (val) => {
              (t(`notifications`, val),
                __syncNotifs(val, e.lang, val).catch(() => {}));
            }),
          ),
        ),
        ...a(
          E(`settings.section_display`),
          U(`div`, { class: `row` }, Cn(`moon`, 2), n(E(`settings.theme`)), o),
          r(`contrast`, 7, E(`settings.high_contrast`), `highContrast`, !0),
          r(`lines`, 0, E(`settings.thick_lines`), `thickLines`),
          r(`motion`, 3, E(`settings.reduce_motion`), `reduceMotion`, !0),
          r(`tap`, 6, E(`settings.larger_tap`), `largerTapArea`),
          r(`clock`, 4, E(`settings.show_timer`), `showTimer`),
          U(
            `div`,
            { class: `row` },
            Cn(`text`, 1),
            n(E(`settings.text_size`)),
            s,
          ),
        ),
        ...a(
          E(`settings.language`),
          U(
            `div`,
            { class: `row row-wrap` },
            Cn(`globe`, 5),
            n(E(`settings.language`)),
            c,
          ),
        ),
        ...a(
          E(`settings.section_more`),
          i(
            `star`,
            3,
            E(`settings.rate`),
            () => {
              __maybeReview(H.save, () => H.persist(), { force: !0 }).catch(
                () => {},
              );
            },
            void 0,
            `setting-rate`,
          ),
          i(
            `info`,
            0,
            E(`settings.about`),
            () => H.router.go(`about`),
            void 0,
            `setting-about`,
          ),
          __isPrivacyOptsReq()
            ? i(
                `lock`,
                6,
                E(`settings.ad_privacy`),
                () => __showAdPrivacy(),
                void 0,
                `setting-ad-privacy`,
              )
            : null,
          i(
            `trash`,
            7,
            E(`settings.delete_data`),
            () => {
              let __delBtn = U(
                  `button`,
                  {
                    class: `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
                    style: { background: `var(--16)`, color: `#fff` },
                    attrs: { type: `button`, "data-testid": `confirm-delete-data` },
                  },
                  K(`trash`),
                  E(`delete.confirm`),
                ),
                __cancelBtn = U(
                  `button`,
                  {
                    class: `m-btn m-btn--text btn-ghost m-target m-state`,
                    attrs: { type: `button` },
                  },
                  E(`common.cancel`),
                ),
                __dlg = mt(
                  U(
                    `div`,
                    { class: `dlg-body` },
                    U(`div`, { class: `dlg-hero` }, K(`trash`)),
                    U(
                      `h2`,
                      { class: `md-typescale-headline-small-emphasized` },
                      E(`delete.title`),
                    ),
                    U(
                      `p`,
                      { class: `md-typescale-body-medium` },
                      E(`delete.body`),
                    ),
                    U(`div`, { class: `dlg-actions` }, __delBtn, __cancelBtn),
                  ),
                  {
                    closeButton: !0,
                    label: E(`delete.title`),
                    testId: `dialog-delete-data`,
                  },
                );
              __cancelBtn.addEventListener(`click`, () => __dlg.close());
              __delBtn.addEventListener(`click`, async () => {
                if (__dlg.closed || __delBtn.disabled) return;
                __delBtn.disabled = !0;
                try {
                  localStorage.clear();
                } catch {}
                try {
                  let { Preferences: __P } = await import(`./esm-ziLHEAnR.js`);
                  await __P.clear();
                } catch {}
                try {
                  await __cancelNotifs();
                } catch {}
                H.save = me(H.env);
                ae(H.save.settings.lang);
                H.applySettings();
                H.persist();
                _n(`wallet`);
                __dlg.close();
                yt(E(`delete.done`), `good`, 2600, `bottom`);
                H.router.go(`home`, {}, { reset: !0 });
              });
            },
            void 0,
            `setting-delete-data`,
          ),
        ),
        U(
          `p`,
          { class: `version md-typescale-body-small` },
          E(`settings.version`, { v: Tn }),
        ),
      ),
    ),
    destroy() {},
  };
}
var On = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`,
  kn = (e) => async () => {
    try {
      let t = await fetch(new URL(`fonts/${e}`, document.baseURI).href);
      if (t.ok) return (await t.text()).replace(/^﻿/, ``);
    } catch {}
    return `SIL Open Font License, Version 1.1`;
  },
  An = [
    {
      name: `Baloo 2`,
      detail: `Copyright 2019 The Baloo 2 Project Authors (github.com/EkType/Baloo2)`,
      license: `SIL Open Font License 1.1`,
      text: kn(`OFL-Baloo2.txt`),
    },
    {
      name: `Baloo Da 2`,
      detail: `Copyright 2019 The Baloo 2 Project Authors (github.com/EkType/Baloo2)`,
      license: `SIL Open Font License 1.1`,
      text: kn(`OFL-BalooDa2.txt`),
    },
  ],
  jn = (e) => async () => `MIT License\n\n${e}\n\n${On}`,
  Mn = [
    {
      name: `three.js`,
      detail: `Copyright © 2010-2026 three.js authors`,
      license: `MIT`,
      text: jn(`Copyright © 2010-2026 three.js authors`),
    },
    {
      name: `Capacitor core`,
      detail: `Copyright (c) 2017-present Drifty Co.`,
      license: `MIT`,
      text: jn(`Copyright (c) 2017-present Drifty Co.`),
    },
    {
      name: `Capacitor App, Haptics, Local Notifications, Preferences, Share, Status Bar, Splash Screen`,
      detail: `Copyright 2020-present Ionic`,
      license: `MIT`,
      text: jn(`Copyright 2020-present Ionic`),
    },
    {
      name: `Capacitor Community AdMob & In-App Review`,
      detail: `Copyright (c) Capacitor Community`,
      license: `MIT`,
      text: jn(`Copyright (c) Capacitor Community`),
    },
  ];
function Nn() {
  let __spMap = {
    bok: `album.species.2`,
    shalik: `album.species.3`,
    kak: `album.species.4`,
    pecha: `album.species.5`,
    machranga: `album.species.6`,
    tia: `album.species.7`,
    kokil: `album.species.8`,
    bulbul: `album.species.9`,
  };
  return [
    ...pn.map((e) => ({
      name: `${__spMap[e.kind] ? E(__spMap[e.kind]) : e.name} (${e.species})`,
      detail: `${e.recordist} · XC${e.xc} · ${e.country}`,
      license: e.license,
      text: async () =>
        E(`about.call_license_text`, {
          license: e.license,
          licenseUrl: e.licenseUrl,
          recordist: e.recordist,
          url: e.url,
        }),
    })),
    {
      name: `${E(`album.species.1`)} (Copsychus saularis)`,
      detail: E(`about.doyel_synth`),
      license: ``,
    },
  ];
}
function Pn(e) {
  let t = U(
    `pre`,
    { class: `license-text md-typescale-body-small` },
    E(`common.loading`),
  );
  (mt(
    U(
      `div`,
      { class: `dlg-body license` },
      U(`h2`, { class: `md-typescale-headline-small-emphasized` }, e.name),
      U(`p`, { class: `md-typescale-label-large` }, e.license),
      t,
    ),
    {
      closeButton: !0,
      className: `dlg-license`,
      label: E(`about.license_title`),
      testId: `dialog-license`,
    },
  ),
    e.text?.().then((e) => {
      t.textContent = e;
    }));
}
var Fn = 0;
function In(e) {
  let t = U(
    `div`,
    { class: `row` },
    U(
      `div`,
      { class: `row-label` },
      U(`b`, { class: `md-typescale-title-small-emphasized` }, e.name),
      e.detail
        ? U(`small`, { class: `md-typescale-body-small` }, e.detail)
        : null,
      e.license
        ? U(`small`, { class: `lic-name md-typescale-label-small` }, e.license)
        : null,
    ),
  );
  return (
    e.text &&
      t.append(
        U(
          `button`,
          {
            class: `m-btn m-btn--text btn-ghost m-target m-state`,
            attrs: { type: `button`, "data-testid": `about-license-${Fn++}` },
            on: { click: () => Pn(e) },
          },
          E(`about.view_license`),
        ),
      ),
    t
  );
}
var Ln = (e, t) => [
  U(`h2`, { class: `list-header md-typescale-title-small-emphasized` }, e),
  U(`div`, { class: `m-list` }, ...t),
];
function Rn() {
  return (
    (Fn = 0),
    {
      el: U(
        `section`,
        { class: `about` },
        U(
          `div`,
          { class: `page scroll` },
          yn(E(`about.title`)),
          U(
            `div`,
            { class: `about-hero` },
            U(`img`, {
              class: `about-icon`,
              attrs: {
                src: `icons/icon-192.png`,
                alt: ``,
                width: 96,
                height: 96,
                draggable: `false`,
              },
            }),
            U(
              `h2`,
              {
                class: `md-typescale-headline-small-emphasized`,
                attrs: { lang: `en` },
              },
              Y.name,
            ),
            U(
              `p`,
              { class: `descriptor md-typescale-label-medium-emphasized` },
              E(`app.descriptor`),
            ),
            U(
              `p`,
              {
                class: `about-studio md-typescale-title-small-emphasized`,
                attrs: { lang: `en` },
              },
              Y.studio,
            ),
            U(
              `p`,
              { class: `muted md-typescale-body-small` },
              E(`settings.version`, { v: En() }),
            ),
            U(
              `p`,
              { class: `muted md-typescale-body-medium` },
              E(`about.body`),
            ),
            U(
              `p`,
              { class: `muted md-typescale-body-small` },
              E(`about.data_note`),
            ),
            Y.privacyUrl
              ? U(
                  `a`,
                  {
                    class: `m-btn m-btn--text btn-ghost m-state`,
                    attrs: {
                      href: mn(oe()),
                      target: `_blank`,
                      rel: `noopener`,
                      "data-testid": `about-privacy`,
                    },
                    on: {
                      click: (e) => {
                        e.preventDefault();
                        let t = mn(oe());
                        t && xt(() => window.open(t, `_blank`, `noopener`));
                      },
                    },
                  },
                  E(`about.privacy_policy`),
                )
              : null,
          ),
          ...Ln(E(`about.calls`), [
            U(
              `p`,
              { class: `muted md-typescale-body-small about-note` },
              E(`about.calls_note`),
            ),
            ...Nn().map(In),
          ]),
          ...Ln(E(`about.fonts`), An.map(In)),
          ...Ln(E(`about.libraries`), Mn.map(In)),
        ),
      ),
      destroy() {},
    }
  );
}
var zn = (e) => Math.floor((Math.max(1, e) - 1) / 12) + 1,
  Bn = (e) => e * 12;
function Vn(e) {
  return zn(e.birds.unlocked);
}
var Hn = (e) => (e.birds.stars[2] ?? 0) > 0 || e.birds.unlocked > 3,
  Un = (e) => (e.birds.stars[11] ?? 0) > 0 || e.birds.unlocked > 12;
function Wn(e, t) {
  return (e.birds.stars[Bn(t) - 1] ?? 0) > 0;
}
function Gn(e) {
  let t = 0;
  for (let n = 1; n <= 10; n++) Wn(e, n) && t++;
  return t;
}
function Kn(e) {
  let t = [];
  for (let n = 1; n <= 10; n++)
    Wn(e, n) && !e.birds.seen.includes(n) && t.push(n);
  return t;
}
function qn(e, t) {
  e.birds.seen.includes(t) ||
    (e.birds.seen.push(t), e.birds.seen.sort((e, t) => e - t));
}
function Jn(e, t) {
  let n = 0;
  for (let r = Bn(t) - 12; r < Bn(t); r++) n += e.birds.stars[r] ?? 0;
  return n;
}
function Yn(e) {
  return e.birds.stars.reduce((e, t) => e + t, 0);
}
function Xn(e, t) {
  return ((e.wallet.coins = Math.min(_e, e.wallet.coins + t)), t);
}
function Zn(e, t, n) {
  let r = Math.max(1, Math.min(120, Math.floor(t))),
    i = Te(n),
    a = e.birds.stars,
    o = a[r - 1] ?? 0;
  for (; a.length < r;) a.push(0);
  ((a[r - 1] = Math.max(o, i)),
    (e.birds.unlocked = Math.min(120, Math.max(e.birds.unlocked, r + 1))),
    (e.stats.wins += 1));
  let s = zn(r),
    c = o === 0 && r === Bn(s) ? s : null,
    l = 0;
  return (
    o === 0
      ? (l = O.coinsWin + (i === 3 ? O.coinsPerfect : 0))
      : i === 3 && o < 3 && (l = O.coinsPerfect),
    Xn(e, l),
    __recordQuest(e, H.todayISO(), { wins: 1, perfects: i === 3 ? 1 : 0 }),
    { stars: i, coins: l, firstClear: o === 0, improved: i > o, card: c }
  );
}
function Qn(e, t) {
  return Ee(e.birds.daily.done, t);
}
function $n(e, t, n, r) {
  let i = Te(r),
    a = e.birds.daily,
    o = a.done[t];
  o ? i > o.stars && (o.stars = i) : (a.done[t] = { stars: i, on: n });
  let s = !o && t === n;
  s && (e.wallet.hints = Math.min(ve, e.wallet.hints + 1));
  let c = o
    ? 0
    : Xn(
        e,
        (t === n ? O.coinsDaily : O.coinsDailyLate) +
          (i === 3 ? O.coinsPerfect : 0),
      );
  e.stats.wins += 1;
  __recordQuest(e, H.todayISO(), { wins: 1, perfects: i === 3 ? 1 : 0 });
  let l = Qn(e, n);
  return (
    (a.best = Math.max(a.best, l)),
    { stars: i, coins: c, firstClear: !o, streak: l, hint: s }
  );
}
function er(e, t) {
  let n = e.birds.sky;
  if (t !== n.index) return { cleared: n.cleared, hint: !1, coins: 0 };
  ((n.index += 1), (n.cleared += 1));
  let r = n.cleared % 5 == 0;
  return (
    r && (e.wallet.hints = Math.min(ve, e.wallet.hints + 1)),
    (e.stats.wins += 1),
    __recordQuest(e, H.todayISO(), { wins: 1 }),
    { cleared: n.cleared, hint: r, coins: Xn(e, O.coinsSky) }
  );
}
function tr(e) {
  let [t, n, r] = e.split(`-`).map(Number),
    i = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4],
    a = n < 3 ? t - 1 : t;
  return (
    (a +
      Math.floor(a / 4) -
      Math.floor(a / 100) +
      Math.floor(a / 400) +
      i[n - 1] +
      r) %
    7
  );
}
function nr(e) {
  return tr(e) === 5;
}
function rr() {
  let e = H.save,
    t = H.todayISO(),
    n = e.birds.daily.done,
    r = Qn(e, t),
    i = Math.max(e.birds.daily.best, r),
    a = Ae(t, 30),
    o = n[t] !== void 0,
    s = (e) => {
      (z.tick(), H.router.go(`flight`, { daily: e }));
    },
    c = U(
      `div`,
      {
        class: `streak-card m-card${r > 0 ? ` hot` : ``}`,
        attrs: { "data-testid": `daily-streak` },
      },
      U(`div`, { class: `dlg-hero` }, K(`flame`)),
      U(
        `div`,
        { class: `streak-text` },
        U(
          `small`,
          { class: `md-typescale-label-medium muted` },
          E(`daily.streak`),
        ),
        U(
          `b`,
          { class: `md-typescale-headline-small-emphasized` },
          ce(`streak.days`, r),
        ),
        U(
          `span`,
          { class: `md-typescale-body-small muted` },
          E(`daily.best`, { s: ce(`streak.days`, i) }),
        ),
      ),
    ),
    l = Oe(a[0]),
    u = U(`div`, { class: `cal-week md-typescale-label-small` }),
    d = new Date(2023, 0, 1, 12);
  for (let e = 0; e < 7; e++) {
    let t = new Date(d);
    (t.setDate(d.getDate() + e),
      u.append(U(`span`, null, le(t, { weekday: `narrow` }))));
  }
  let f = U(`div`, { class: `cal-grid` });
  for (let e = 0; e < l.getDay(); e++)
    f.append(U(`span`, { class: `day blank` }));
  for (let e of a) {
    let r = n[e],
      i = e === t,
      a = r ? (r.on === e ? `done` : `late`) : i ? `open` : `missed`,
      o = Oe(e),
      c = nr(e);
    f.append(
      U(
        `button`,
        {
          class: `day m-state m-target md-typescale-label-large ${a}${i ? ` today` : ``}${c ? ` expert` : ``}`,
          attrs: {
            type: `button`,
            "aria-label": `${le(o, { day: `numeric`, month: `long` })}${c ? `, ${E(`daily.expert`)}` : ``}`,
            "data-testid": `day-${e}`,
          },
          on: { click: () => s(e) },
        },
        D(o.getDate()),
        r ? K(`check`, `day-check`) : c ? K(`bolt`, `day-bolt`) : null,
      ),
    );
  }
  let p = U(
      `div`,
      { class: `cal-legend md-typescale-label-medium` },
      U(`span`, null, U(`i`, { class: `day done` }), E(`daily.legend_done`)),
      U(`span`, null, U(`i`, { class: `day late` }), E(`daily.legend_late`)),
      U(
        `span`,
        null,
        U(`i`, { class: `day missed` }),
        E(`daily.legend_missed`),
      ),
      U(`span`, null, K(`bolt`, `legend-bolt`), E(`daily.expert`)),
    ),
    m = U(
      `div`,
      { class: `cal-card m-card` },
      U(
        `div`,
        { class: `cal-head` },
        U(
          `b`,
          { class: `md-typescale-title-small-emphasized` },
          E(`daily.calendar`),
        ),
        U(
          `span`,
          { class: `md-typescale-label-medium muted` },
          le(Oe(t), { month: `long`, year: `numeric` }),
        ),
      ),
      u,
      f,
      p,
    ),
    h = U(`span`, { class: `md-typescale-body-medium` }),
    g = () => {
      h.textContent = E(`daily.next_in`, { time: ue(I(new Date())) });
    };
  g();
  let _ = setInterval(g, 3e4),
    v = nr(t)
      ? U(
          `div`,
          {
            class: `daily-expert m-card md-typescale-body-medium`,
            attrs: { "data-testid": `daily-expert` },
          },
          K(`bolt`),
          U(
            `span`,
            null,
            U(`b`, null, E(`daily.expert`)),
            ` `,
            E(`daily.expert_body`),
          ),
        )
      : null,
    y = o
      ? U(
          `div`,
          { class: `daily-done m-card` },
          U(
            `b`,
            { class: `md-typescale-title-medium-emphasized` },
            K(`check`),
            E(`daily.done_today`),
          ),
          h,
          U(
            `button`,
            {
              class: `m-btn m-btn--text btn-ghost m-target m-state`,
              attrs: { type: `button`, "data-testid": `daily-replay` },
              on: { click: () => s(t) },
            },
            K(`restart`),
            E(`daily.replay`),
          ),
        )
      : U(
          `div`,
          { class: `daily-go` },
          U(
            `small`,
            { class: `md-typescale-label-medium muted` },
            K(`bulb`),
            E(`daily.reward`),
          ),
          U(
            `button`,
            {
              class: `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
              attrs: { type: `button`, "data-testid": `daily-play` },
              on: { click: () => s(t) },
            },
            K(`play`),
            E(`daily.play_today`),
          ),
        );
  return {
    el: U(
      `section`,
      { class: `daily` },
      U(
        `div`,
        { class: `page scroll` },
        yn(E(`daily.title`)),
        c,
        v,
        m,
        U(`div`, { class: `daily-cta` }, y),
      ),
    ),
    destroy() {
      clearInterval(_);
    },
  };
}
var ir = Object.fromEntries(
    Object.entries({
      doyel: `d`,
      bok: `b`,
      shalik: `s`,
      kak: `k`,
      pecha: `p`,
      machranga: `m`,
      tia: `t`,
      kokil: `o`,
      bulbul: `u`,
    }).map(([e, t]) => [t, e]),
  ),
  ar = /^([dbskpmtou])(\d+)\.(\d+)([UDLR])?([LR])?([23])?(?::(\d+))?$/,
  or = /^([x~w])(\d+)\.(\d+)([UDLR])?$/,
  sr = {
    U: { x: 0, y: -1 },
    D: { x: 0, y: 1 },
    L: { x: -1, y: 0 },
    R: { x: 1, y: 0 },
  };
function cr(e) {
  let t = [];
  (e.b.trim() ? e.b.trim().split(/\s+/) : []).forEach((n, r) => {
    let i = ar.exec(n);
    if (!i) throw Error(`${e.id}: bad bird token "${n}"`);
    let a = ir[i[1]],
      o = Number(i[2]),
      s = Number(i[3]),
      c = i[4] ?? `U`,
      l = { id: r + 1, kind: a, cells: [{ x: o, y: s }], dir: c };
    if ((a === `machranga` && (l.turn = i[5] ?? `L`), a === `bok`)) {
      let e = Number(i[6] ?? 2),
        t = sr[c];
      l.cells = Array.from({ length: e }, (e, n) => ({
        x: o - t.x * n,
        y: s - t.y * n,
      }));
    }
    (i[7] !== void 0 &&
      (a === `kak` ? (l.count = Number(i[7])) : (l.group = Number(i[7]))),
      t.push(l));
  });
  let n = { v: 1, id: e.id, w: e.w, h: e.h, birds: t };
  if (e.m) {
    let t = e.m.split(`/`),
      r = [];
    for (let n = 0; n < e.h; n++)
      for (let i = 0; i < e.w; i++) t[n]?.[i] === `.` && r.push({ x: i, y: n });
    r.length && (n.voids = r);
  }
  for (let t of e.t ? e.t.trim().split(/\s+/) : []) {
    let r = or.exec(t);
    if (!r) throw Error(`${e.id}: bad tile token "${t}"`);
    let i = { x: Number(r[2]), y: Number(r[3]) };
    r[1] === `x`
      ? (n.bushes ?? (n.bushes = [])).push(i)
      : r[1] === `~`
        ? (n.water ?? (n.water = [])).push(i)
        : (n.wind ?? (n.wind = [])).push({ ...i, dir: r[4] ?? `U` });
  }
  return (
    e.hearts !== void 0 && (n.hearts = e.hearts),
    e.tip !== void 0 && (n.tipKey = e.tip),
    e.c !== void 0 && (n.chapter = e.c),
    e.s !== void 0 && (n.slot = e.s),
    e.tag !== void 0 && (n.tag = e.tag),
    e.shape !== void 0 && (n.shape = e.shape),
    e.scene !== void 0 && (n.scene = e.scene),
    e.time !== void 0 && (n.time = e.time),
    e.diff !== void 0 && (n.diff = e.diff),
    n
  );
}
function lr(e) {
  if (e.v !== 1) throw Error(`unknown bird pack version ${e.v}`);
  return e.levels.map(cr);
}
var ur = null,
  dr = null;
function fr() {
  return ur
    ? Promise.resolve(ur)
    : (dr ??
        (dr = B(
          () =>
            import(`./birds-001-BSAzwPOM.js`).then(
              (e) => ((ur = lr(e.default ?? e)), ur),
            ),
          [],
          import.meta.url,
        )),
      dr);
}
function pr(e) {
  return ur?.[e - 1] ?? null;
}
var mr = [
    { chapter: 1, kinds: [`doyel`], latin: `Copsychus saularis` },
    { chapter: 2, kinds: [`bok`], latin: `Egretta garzetta` },
    { chapter: 3, kinds: [`shalik`], latin: `Acridotheres tristis` },
    { chapter: 4, kinds: [`kak`], latin: `Corvus splendens` },
    { chapter: 5, kinds: [`pecha`], latin: `Athene brama` },
    { chapter: 6, kinds: [`machranga`], latin: `Halcyon smyrnensis` },
    { chapter: 7, kinds: [`tia`], latin: `Psittacula krameri` },
    { chapter: 8, kinds: [`kokil`], latin: `Eudynamys scolopaceus` },
    { chapter: 9, kinds: [`bulbul`], latin: `Pycnonotus cafer` },
    {
      chapter: 10,
      kinds: [
        `doyel`,
        `bok`,
        `shalik`,
        `kak`,
        `pecha`,
        `machranga`,
        `tia`,
        `kokil`,
        `bulbul`,
      ],
      latin: null,
    },
  ],
  X = Ze,
  hr = {
    doyel: {
      body: X.doyelBlack,
      head: X.doyelBlack,
      belly: X.doyelWhite,
      wing: X.doyelWhite,
      beak: X.beak,
      mark: X.doyelGloss,
      eye: X.eye,
    },
    bok: {
      body: X.bokWhite,
      head: X.bokWhite,
      belly: X.bokWhite,
      wing: X.bokGrey,
      beak: X.bokLeg,
      mark: X.bokFoot,
      eye: X.bokEye,
    },
    shalik: {
      body: X.shalikBrown,
      head: X.shalikHead,
      belly: X.shalikBrown,
      wing: X.shalikDark,
      beak: X.shalikBeak,
      mark: X.shalikPatch,
      eye: X.eye,
    },
    kak: {
      body: X.kakBlack,
      head: X.kakBlack,
      belly: X.kakGrey,
      wing: X.kakBlack,
      beak: X.kakBeak,
      mark: X.kakGrey,
      eye: X.eye,
    },
    pecha: {
      body: X.pechaBrown,
      head: X.pechaBrown,
      belly: X.pechaCream,
      wing: X.pechaDark,
      beak: X.pechaBeak,
      mark: X.pechaSpot,
      eye: X.pechaIris,
    },
    machranga: {
      body: X.kingBlue,
      head: X.kingHead,
      belly: X.kingChestnut,
      wing: X.kingTeal,
      beak: X.kingBeak,
      mark: X.kingThroat,
      eye: X.eye,
    },
    tia: {
      body: X.tiaGreen,
      head: X.tiaGreen,
      belly: X.tiaLight,
      wing: X.tiaDeep,
      beak: X.tiaBeak,
      mark: X.tiaRingPink,
      eye: X.eye,
    },
    kokil: {
      body: X.kokilBlack,
      head: X.kokilBlack,
      belly: X.kokilGloss,
      wing: X.kokilGloss,
      beak: X.kokilBeak,
      mark: X.kokilGloss,
      eye: X.kokilEye,
    },
    bulbul: {
      body: X.bulbulBrown,
      head: X.bulbulHead,
      belly: X.bulbulPale,
      wing: X.bulbulDark,
      beak: X.bulbulBeak,
      mark: X.bulbulVent,
      eye: X.eye,
    },
  };
function gr(e) {
  return mr[Math.max(1, Math.min(mr.length, e)) - 1];
}
function _r(e) {
  return e.kinds.length === 1 ? e.kinds[0] : `doyel`;
}
var vr = {
    v: 1,
    id: `p1-first-flight`,
    w: 5,
    h: 6,
    birds: [
      { id: 1, kind: `doyel`, cells: [{ x: 2, y: 0 }], dir: `U` },
      { id: 2, kind: `doyel`, cells: [{ x: 2, y: 2 }], dir: `U` },
      { id: 3, kind: `doyel`, cells: [{ x: 0, y: 3 }], dir: `R` },
      { id: 4, kind: `doyel`, cells: [{ x: 3, y: 3 }], dir: `D` },
      { id: 5, kind: `doyel`, cells: [{ x: 4, y: 1 }], dir: `R` },
      { id: 6, kind: `doyel`, cells: [{ x: 1, y: 5 }], dir: `U` },
      { id: 7, kind: `doyel`, cells: [{ x: 1, y: 2 }], dir: `L` },
      { id: 8, kind: `doyel`, cells: [{ x: 4, y: 5 }], dir: `L` },
    ],
    bushes: [
      { x: 0, y: 0 },
      { x: 4, y: 2 },
    ],
    hearts: 3,
    tipKey: `flight.tip`,
  },
  Z = (e, t, n, r, i, a = {}) => ({
    id: t,
    kind: e,
    cells: [{ x: n, y: r }],
    dir: i,
    ...a,
  }),
  Q = (e, t, n, r) => Z(`doyel`, e, t, n, r),
  $ = (e, t, n, r) => Z(`bulbul`, e, t, n, r),
  yr = (e, t, n, r, i) => {
    let a = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] }[r];
    return {
      id: e,
      kind: `bok`,
      dir: r,
      cells: Array.from({ length: i }, (e, r) => ({
        x: t - a[0] * r,
        y: n - a[1] * r,
      })),
    };
  },
  br = [
    vr,
    {
      v: 1,
      id: `lab-bok`,
      w: 5,
      h: 6,
      birds: [
        yr(1, 1, 1, `U`, 3),
        Q(2, 0, 2, `R`),
        yr(3, 3, 3, `R`, 2),
        Q(4, 2, 5, `U`),
        Q(5, 4, 1, `L`),
        Q(6, 3, 5, `U`),
        yr(7, 0, 5, `L`, 2),
        Q(8, 4, 2, `U`),
      ],
      tipKey: `lab.tip.bok`,
    },
    {
      v: 1,
      id: `lab-flock`,
      w: 5,
      h: 6,
      birds: [
        Z(`shalik`, 1, 1, 4, `U`, { group: 1 }),
        Z(`shalik`, 2, 2, 4, `U`, { group: 1 }),
        Z(`shalik`, 3, 3, 4, `U`, { group: 1 }),
        Q(4, 2, 1, `L`),
        Q(5, 3, 2, `R`),
        Z(`shalik`, 6, 0, 5, `R`, { group: 2 }),
        Z(`shalik`, 7, 1, 5, `R`, { group: 2 }),
        Q(8, 4, 5, `U`),
        Q(9, 1, 3, `R`),
        Q(10, 4, 3, `U`),
      ],
      tipKey: `lab.tip.flock`,
    },
    {
      v: 1,
      id: `lab-crow`,
      w: 5,
      h: 6,
      birds: [
        Z(`kak`, 1, 2, 2, `U`, { count: 3 }),
        Z(`kak`, 2, 3, 2, `U`, { count: 5 }),
        Q(3, 2, 5, `U`),
        Q(4, 0, 2, `R`),
        Q(5, 0, 0, `U`),
        Q(6, 4, 0, `R`),
        Q(7, 4, 4, `D`),
        Q(8, 1, 4, `R`),
      ],
      tipKey: `lab.tip.crow`,
    },
    {
      v: 1,
      id: `lab-owl`,
      w: 5,
      h: 6,
      birds: [
        Z(`pecha`, 1, 2, 1, `U`),
        Q(2, 2, 4, `U`),
        Z(`pecha`, 3, 0, 3, `R`),
        Q(4, 4, 3, `U`),
        Q(5, 2, 5, `U`),
        Z(`pecha`, 6, 4, 5, `L`),
      ],
      tipKey: `lab.tip.owl`,
    },
    {
      v: 1,
      id: `lab-dive`,
      w: 5,
      h: 6,
      birds: [
        Z(`machranga`, 1, 0, 2, `R`, { turn: `L` }),
        Q(2, 4, 2, `L`),
        Q(3, 2, 0, `R`),
        Z(`machranga`, 4, 2, 5, `U`, { turn: `R` }),
        Q(5, 2, 3, `L`),
        Q(6, 4, 4, `D`),
        Q(7, 1, 4, `R`),
        Q(8, 4, 5, `D`),
      ],
      water: [
        { x: 2, y: 2 },
        { x: 2, y: 4 },
      ],
      tipKey: `lab.tip.dive`,
    },
    {
      v: 1,
      id: `lab-pair`,
      w: 5,
      h: 6,
      birds: [
        Z(`tia`, 1, 0, 1, `U`, { group: 1 }),
        Z(`tia`, 2, 3, 4, `R`, { group: 1 }),
        Q(3, 4, 4, `D`),
        Q(4, 0, 3, `U`),
        Z(`tia`, 5, 2, 5, `U`, { group: 2 }),
        Z(`tia`, 6, 2, 0, `L`, { group: 2 }),
        Q(7, 2, 2, `R`),
        Q(8, 4, 2, `U`),
        Q(9, 0, 5, `R`),
      ],
      tipKey: `lab.tip.pair`,
    },
    {
      v: 1,
      id: `lab-hidden`,
      w: 5,
      h: 6,
      birds: [
        Z(`kokil`, 1, 2, 2, `L`),
        Q(2, 2, 1, `U`),
        Z(`kokil`, 3, 3, 4, `U`),
        Q(4, 4, 4, `R`),
        Q(5, 3, 1, `R`),
        Q(6, 2, 5, `U`),
        Z(`kokil`, 7, 0, 4, `R`),
        Q(8, 0, 5, `D`),
      ],
      tipKey: `lab.tip.hidden`,
    },
    {
      v: 1,
      id: `lab-wind`,
      w: 5,
      h: 6,
      birds: [
        $(1, 0, 2, `R`),
        $(2, 2, 0, `R`),
        $(3, 4, 2, `L`),
        $(4, 3, 4, `L`),
        $(5, 1, 5, `L`),
        $(6, 1, 3, `D`),
        $(7, 3, 5, `U`),
        $(8, 4, 3, `U`),
      ],
      wind: [
        { x: 2, y: 2, dir: `U` },
        { x: 1, y: 4, dir: `D` },
        { x: 4, y: 1, dir: `L` },
      ],
      tipKey: `lab.tip.wind`,
    },
    {
      v: 1,
      id: `lab-finale`,
      w: 6,
      h: 7,
      birds: [
        Z(`kak`, 1, 2, 3, `U`, { count: 4 }),
        yr(2, 0, 1, `U`, 2),
        Q(3, 1, 0, `R`),
        Z(`shalik`, 4, 3, 6, `U`, { group: 1 }),
        Z(`shalik`, 5, 4, 6, `U`, { group: 1 }),
        Z(`pecha`, 6, 4, 2, `R`),
        Z(`machranga`, 7, 0, 4, `R`, { turn: `L` }),
        Z(`tia`, 8, 5, 5, `D`, { group: 2 }),
        Z(`tia`, 9, 1, 6, `U`, { group: 2 }),
        Z(`kokil`, 10, 5, 3, `L`),
        Q(11, 5, 4, `D`),
        Q(12, 5, 1, `L`),
      ],
      water: [{ x: 2, y: 4 }],
      wind: [{ x: 3, y: 1, dir: `L` }],
      tipKey: `lab.tip.finale`,
    },
  ],
  xr = {
    bok: { legs: !0, long: !0 },
    shalik: { patch: !0 },
    pecha: { spots: !0 },
    machranga: { long: !0 },
    tia: { ring: !0, hook: !0 },
    bulbul: { crest: !0, vent: !0 },
    doyel: {},
  };
function Sr(e, t = !1) {
  let n = hr[e],
    r = xr[e] ?? {},
    i = (e) => (t ? `currentColor` : e),
    a = [];
  (a.push(
    `<path d="M18 50 L4 ${e === `doyel` ? 30 : 44} L8 58 Z" fill="${i(n.body)}"/>`,
  ),
    r.legs
      ? a.push(
          `<path d="M38 66 v14 M46 66 v14" stroke="${i(n.beak)}" stroke-width="3" stroke-linecap="round"/><path d="M33 80h8M41 80h8" stroke="${i(n.mark)}" stroke-width="3" stroke-linecap="round"/>`,
        )
      : a.push(
          `<path d="M38 66 v6 M46 66 v6" stroke="${i(n.beak)}" stroke-width="3" stroke-linecap="round"/>`,
        ),
    a.push(`<ellipse cx="40" cy="50" rx="24" ry="19" fill="${i(n.body)}"/>`),
    a.push(`<ellipse cx="45" cy="56" rx="15" ry="11" fill="${i(n.belly)}"/>`),
    a.push(
      `<path d="M22 46 q12 -8 24 2 q-10 10 -24 6 z" fill="${i(n.wing)}"/>`,
    ),
    r.vent &&
      a.push(`<ellipse cx="30" cy="64" rx="6" ry="3.5" fill="${i(n.mark)}"/>`));
  let o = r.long ? 26 : 30;
  (r.long &&
    a.push(
      `<path d="M52 44 q4 -10 4 -16 l8 0 q0 8 -4 18 z" fill="${i(n.head)}"/>`,
    ),
    r.crest &&
      a.push(`<path d="M50 ${o - 13} l4 -9 l4 9 z" fill="${i(n.head)}"/>`),
    a.push(`<circle cx="58" cy="${o}" r="13" fill="${i(n.head)}"/>`),
    r.ring &&
      a.push(
        `<path d="M47 ${o + 9} q11 8 22 0" fill="none" stroke="${i(n.mark)}" stroke-width="3"/>`,
      ));
  let s = r.hook
    ? `<path d="M69 ${o - 2} q10 0 8 9 q-4 -4 -8 -3 z" fill="${i(n.beak)}"/>`
    : `<path d="M69 ${o - 3} L${r.long ? 86 : 80} ${o + 1} L69 ${o + 4} Z" fill="${i(n.beak)}"/>`;
  return (
    a.push(s),
    r.patch &&
      a.push(`<circle cx="62" cy="${o - 2}" r="5" fill="${i(n.mark)}"/>`),
    r.spots &&
      a.push(
        `<g fill="${i(n.mark)}"><circle cx="34" cy="44" r="2"/><circle cx="42" cy="40" r="2"/><circle cx="50" cy="44" r="2"/><circle cx="54" cy="${o - 8}" r="1.6"/><circle cx="60" cy="${o - 10}" r="1.6"/></g>`,
      ),
    t ||
      (a.push(
        `<circle cx="62" cy="${o - 2}" r="${e === `pecha` ? 4.2 : 3}" fill="${n.eye}"/>`,
      ),
      a.push(
        `<circle cx="${e === `pecha` ? 63.2 : 62.8}" cy="${o - 3}" r="1.1" fill="${hr.doyel.belly}"/>`,
      )),
    `<svg viewBox="0 0 90 84" aria-hidden="true" focusable="false">${a.join(``)}</svg>`
  );
}
function Cr(e = !1) {
  let t = (t, n, r, i) =>
    `<g transform="translate(${n} ${r}) scale(${i})">${Sr(t, e).replace(/^<svg[^>]*>|<\/svg>$/g, ``)}</g>`;
  return `<svg viewBox="0 0 90 84" aria-hidden="true" focusable="false">${t(`tia`, 0, 6, 0.5)}${t(`machranga`, 44, 4, 0.5)}${t(`doyel`, 22, 38, 0.55)}</svg>`;
}
function wr(e, t) {
  let n = U(`span`, { class: `album-art` });
  return ((n.innerHTML = e.chapter === 10 ? Cr(t) : Sr(e.kinds[0], t)), n);
}
function Tr(e) {
  let t = H.save;
  (qn(t, e.chapter), H.persist());
  let n = e.chapter,
    r = U(`canvas`, { class: `album-3d`, attrs: { "aria-hidden": `true` } }),
    i = _r(e);
  (z.setCalls(fn), z.preloadCalls([i]));
  let a = U(
    `button`,
    {
      class: `m-btn m-btn--m m-btn--tonal btn-secondary m-btn--wide m-state`,
      attrs: { type: `button`, "data-testid": `album-listen` },
    },
    K(`sound`),
    E(`album.listen`),
  );
  a.addEventListener(`click`, () => {
    (z.call(i), V.light());
  });
  let o = U(`ul`, { class: `album-facts md-typescale-body-medium` });
  for (let e = 1; e <= 3; e++)
    o.append(U(`li`, null, E(`album.fact.${n}.${e}`)));
  let s = U(
      `div`,
      {
        class: `dlg-body album-sheet`,
        attrs: { "data-testid": `album-sheet-${n}` },
      },
      U(`div`, { class: `album-stage` }, r),
      U(
        `h2`,
        { class: `md-typescale-headline-small-emphasized` },
        E(`chapter.bird.${n}`),
      ),
      U(`p`, { class: `md-typescale-title-small` }, E(`album.species.${n}`)),
      e.latin
        ? U(
            `p`,
            {
              class: `album-latin md-typescale-body-small`,
              attrs: { lang: `la` },
            },
            e.latin,
          )
        : null,
      U(
        `b`,
        { class: `md-typescale-title-small-emphasized album-facts-title` },
        E(`album.facts`),
      ),
      o,
      U(
        `small`,
        { class: `md-typescale-label-medium muted` },
        K(`route`),
        E(`album.from`, {
          river: E(`route.river.${n}`),
          place: E(`route.place.${n}`),
        }),
      ),
      U(`div`, { class: `dlg-actions` }, a),
    ),
    c = null,
    l = !1;
  (mt(s, {
    closeButton: !0,
    label: E(`chapter.bird.${n}`),
    variant: `sheet`,
    testId: `dialog-album`,
    onClose: () => {
      ((l = !0), c?.dispose());
    },
  }),
    requestAnimationFrame(() => {
      B(
        async () => {
          let { mountHero: e } = await import(`./scene-C_k36VDg.js`);
          return { mountHero: e };
        },
        [],
        import.meta.url,
      )
        .then(({ mountHero: t }) => {
          if (l) return;
          let n = t(r, H.reduceMotion(), e.kinds);
          (n.onTap(() => z.call(i, { style: `fly` })), (c = n));
        })
        .catch(() => r.remove());
    }));
}
function Er(e) {
  let t = H.save,
    n = Gn(t),
    r = U(`div`, { class: `album-grid` });
  function i() {
    r.textContent = ``;
    for (let e of mr) {
      let n = e.chapter,
        a = Wn(t, n),
        o = a && !t.birds.seen.includes(n),
        s = U(
          `button`,
          {
            class: `album-card m-card m-state${a ? `` : ` locked`}`,
            attrs: {
              type: `button`,
              "data-testid": `album-card-${n}`,
              "aria-label": a
                ? `${E(`chapter.bird.${n}`)}, ${E(`album.species.${n}`)}`
                : `${E(`album.mystery`)}, ${E(`album.locked`, { n: Bn(n) })}`,
            },
            on: {
              click: () => {
                (z.tick(), a && (Tr(e), i()));
              },
            },
          },
          o
            ? U(
                `span`,
                {
                  class: `m-badge album-new md-typescale-label-small-emphasized`,
                },
                E(`album.new`),
              )
            : null,
          wr(e, !a),
          U(
            `b`,
            { class: `md-typescale-title-small-emphasized` },
            E(a ? `chapter.bird.${n}` : `album.mystery`),
          ),
          U(
            `small`,
            { class: `md-typescale-label-small` },
            a ? E(`album.species.${n}`) : E(`album.locked`, { n: D(Bn(n)) }),
          ),
        );
      (a || s.prepend(U(`span`, { class: `album-lock` }, K(`lock`))),
        r.append(s));
    }
  }
  i();
  let a = U(
      `div`,
      {
        class: `m-chip md-typescale-label-large-emphasized`,
        attrs: { "data-testid": `album-count` },
      },
      K(`book`),
      `${D(n)}/${D(10)}`,
    ),
    o = U(
      `section`,
      { class: `album` },
      U(
        `div`,
        { class: `page scroll` },
        yn(E(`album.title`), a),
        U(
          `p`,
          { class: `md-typescale-body-medium muted album-intro` },
          E(`album.progress`, { n, total: 10 }),
        ),
        r,
      ),
    ),
    s = Number(e.open);
  return {
    el: o,
    mounted() {
      Number.isInteger(s) &&
        s >= 1 &&
        s <= 10 &&
        Wn(t, s) &&
        (Tr(mr[s - 1]), i());
    },
    destroy() {},
  };
}
function Dr(e) {
  return e.id.startsWith(`lab-`)
    ? E(`lab.name.${e.id.slice(4)}`)
    : E(`flight.level_name`);
}
var Or = (e) => Math.floor((e - 1) / 12) + 1;
function kr(e) {
  let t = e.lab,
    n =
      typeof t == `number` && Number.isInteger(t) && t >= 0 && t < br.length
        ? t
        : null,
    r = e.level,
    i =
      n === null &&
      typeof r == `number` &&
      Number.isInteger(r) &&
      r >= 1 &&
      r <= 120
        ? r
        : null,
    a =
      n === null &&
      i === null &&
      typeof e.daily == `string` &&
      /^\d{4}-\d{2}-\d{2}$/.test(e.daily)
        ? e.daily
        : null,
    o =
      n === null &&
      i === null &&
      a === null &&
      e.sky !== void 0 &&
      e.sky !== !1,
    s = o || (i !== null && i <= 12),
    c = i !== null || a !== null || o,
    l = H.save.birds.sky.index,
    u = n === null ? vr : br[n],
    d = E(c ? (o ? `sky.tip` : `flight.tip`) : (u.tipKey ?? `flight.tip`)),
    f = !c,
    p = H.reduceMotion(),
    m = Mt(u),
    h = null,
    g = null,
    _ = !1,
    v = !1,
    y = new Set(),
    b = (e, t) => {
      let n = setTimeout(() => {
        (y.delete(n), _ || t());
      }, e);
      y.add(n);
    },
    x = U(`canvas`, {
      class: `board stage3d`,
      attrs: { role: `img`, "aria-label": E(`flight.a11y_board`) },
    }),
    ee = U(
      `div`,
      {
        class: `stage-veil md-typescale-title-medium`,
        attrs: { role: `status` },
      },
      E(a ? `daily.making` : o ? `sky.making` : `flight.loading`),
    ),
    S = U(`div`, {
      class: `hearts`,
      attrs: { role: `status`, "data-testid": `flight-hearts` },
    });
  s && S.setAttribute(`hidden`, ``);
  let C = U(
      `button`,
      {
        class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state`,
        attrs: {
          type: `button`,
          "aria-label": E(`common.back`),
          "data-testid": `flight-back`,
        },
        on: {
          click: () => {
            (z.tick(), H.router.back());
          },
        },
      },
      K(`back`),
    ),
    te = U(`span`, {
      class: `hud-sub md-typescale-label-medium`,
      attrs: { "data-testid": `flight-left` },
    }),
    w = U(
      `header`,
      { class: `hud-top m-top-app-bar` },
      C,
      U(
        `div`,
        { class: `hud-title hud-pill` },
        U(
          `span`,
          {
            class: `hud-level md-typescale-title-large-emphasized`,
            attrs: { "data-testid": `flight-title` },
          },
          i === null
            ? a === null
              ? o
                ? E(`sky.board`, { n: D(l + 1) })
                : n === null
                  ? E(`flight.title`)
                  : E(`lab.title_n`, { n: D(n + 1), total: D(br.length) })
              : E(`daily.title`)
            : E(`common.level`, { n: D(i) }),
        ),
        U(
          `div`,
          { class: `hud-meta` },
          U(
            `span`,
            {
              class: `hud-sub md-typescale-label-medium`,
              attrs: { "data-testid": `flight-name` },
            },
            i === null
              ? a === null
                ? o
                  ? E(`sky.title`)
                  : Dr(u)
                : le(Oe(a), { day: `numeric`, month: `long` })
              : E(`chapter.bird.${Or(i)}`),
          ),
          te,
        ),
      ),
      S,
    ),
    T = U(
      `div`,
      {
        class: `tip-card md-typescale-body-medium`,
        attrs: { role: `note`, "data-testid": `flight-tip` },
      },
      d,
    ),
    ne = U(
      `button`,
      {
        class: `m-icon-btn icon-btn m-icon-btn--touch m-state tool tool-restart`,
        attrs: {
          type: `button`,
          "aria-label": E(`common.retry`),
          "data-testid": `flight-restart`,
        },
        on: {
          click: () => {
            (z.tick(), Ee());
          },
        },
      },
      K(`restart`),
    ),
    re = (e) => {
      (gt(), H.router.go(`flight`, { lab: e }, { replace: !0 }));
    },
    ie = (e) => {
      let t = (n ?? 0) + e,
        r = U(
          `button`,
          {
            class: `m-icon-btn icon-btn m-icon-btn--touch m-state tool`,
            attrs: {
              type: `button`,
              "aria-label": E(e < 0 ? `lab.prev` : `lab.next`),
              "data-testid": e < 0 ? `flight-lab-prev` : `flight-lab-next`,
            },
            on: {
              click: () => {
                (z.tick(), re(t));
              },
            },
          },
          K(e < 0 ? `chevronLeft` : `chevronRight`),
        );
      return ((t < 0 || t >= br.length) && r.setAttribute(`disabled`, ``), r);
    },
    ae = U(
      `button`,
      {
        class: `m-icon-btn icon-btn m-icon-btn--touch m-state tool`,
        attrs: {
          type: `button`,
          "aria-label": E(`game.fit`),
          "data-testid": `flight-fit`,
          hidden: ``,
        },
        on: {
          click: () => {
            (z.tick(), h?.resetView(), ye());
          },
        },
      },
      K(`fit`),
    ),
    oe = U(`span`, {
      class: `m-badge m-badge--inline tool-count md-typescale-label-large-emphasized`,
    }),
    se = U(
      `button`,
      {
        class: `m-icon-btn icon-btn m-icon-btn--touch m-state tool tool-hint`,
        attrs: {
          type: `button`,
          "aria-label": E(`game.hint`),
          "data-testid": `flight-hint`,
        },
        on: { click: () => _e() },
      },
      K(`bulb`),
      oe,
    ),
    ue = U(
      `button`,
      {
        class: `m-icon-btn icon-btn m-icon-btn--touch m-state tool`,
        attrs: {
          type: `button`,
          "aria-label": E(`flight.undo`),
          "data-testid": `flight-undo`,
          disabled: ``,
        },
        on: { click: () => ve() },
      },
      K(`restore`),
    ),
    de = U(
      `div`,
      { class: `hud-dock` },
      U(
        `div`,
        { class: `m-toolbar hud-bottom`, attrs: { role: `toolbar` } },
        ...(n === null ? [se, ue, ne, ae] : [ie(-1), se, ue, ne, ae, ie(1)]),
      ),
    ),
    fe = U(
      `div`,
      {
        class: `guide-hand`,
        attrs: {
          "aria-hidden": `true`,
          "data-testid": `flight-guide`,
          hidden: ``,
        },
      },
      K(`tap`),
    ),
    pe = U(`section`, { class: `game flight` }, x, ee, w, T, fe, de),
    me = 0,
    k = null,
    A = null,
    j = !1,
    __revives = 0;
  function M() {
    oe.textContent = D(H.save.wallet.hints);
  }
  function he() {
    A && !j && !zt(m) && !Bt(m)
      ? ue.removeAttribute(`disabled`)
      : ue.setAttribute(`disabled`, ``);
  }
  function ge() {
    ((k = qt(m)), N(), k !== null && F(E(`flight.hint_toast`)));
  }
  function _e() {
    if (!f || !h || (g && !g.closed) || zt(m) || Bt(m)) return;
    if ((z.tick(), k !== null && m.alive.has(k))) {
      F(E(`flight.hint_toast`));
      return;
    }
    if (H.save.wallet.hints > 0) {
      (--H.save.wallet.hints,
        (H.save.stats.hintsUsed += 1),
        H.persist(),
        M(),
        ge());
      return;
    }
    let e = O.hintCostCoins,
      t = H.save.wallet.coins >= e,
      n = U(
        `button`,
        {
          class: `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
          attrs: {
            type: `button`,
            "data-testid": `flight-hint-coins`,
            disabled: !t,
          },
        },
        K(`coin`, `ic-coin`),
        E(`hint.use_coins`, { n: e }),
      ),
      r = U(
        `p`,
        {
          class: `balance md-typescale-body-small`,
          attrs: { "data-testid": `flight-hint-balance` },
        },
        t
          ? E(`hint.balance`, { n: H.save.wallet.coins })
          : `${E(`hint.not_enough`)} · ${E(`hint.balance`, { n: H.save.wallet.coins })}`,
      ),
      __hintAdBtn = __isAdsSupported()
        ? U(
            `button`,
            {
              class: `m-btn m-btn--m m-btn--tonal btn-secondary btn-ad m-btn--wide m-state`,
              attrs: { type: `button`, "data-testid": `flight-hint-ad` },
            },
            K(`video`),
            E(`hint.watch_ad`),
          )
        : null,
      i = mt(
        U(
          `div`,
          { class: `dlg-body hint-offer` },
          U(`div`, { class: `dlg-hero` }, K(`bulb`)),
          U(
            `h2`,
            { class: `md-typescale-headline-small-emphasized` },
            E(`hint.title`),
          ),
          U(`p`, { class: `md-typescale-body-medium` }, E(`flight.hint_body`)),
          U(`div`, { class: `dlg-actions` }, n, __hintAdBtn),
          r,
        ),
        {
          closeButton: !0,
          label: E(`hint.title`),
          variant: `sheet`,
          testId: `dialog-hint`,
        },
      );
    ((g = i),
      n.addEventListener(`click`, () => {
        if (i.closed || n.disabled || H.save.wallet.coins < e) return;
        n.disabled = !0;
        (wn(-e), (H.save.stats.hintsUsed += 1), z.coin(), i.close(), ge());
      })),
      __hintAdBtn &&
        __hintAdBtn.addEventListener(`click`, async () => {
          if (i.closed || __hintAdBtn.disabled) return;
          __hintAdBtn.disabled = !0;
          __hintAdBtn.textContent = E(`ad.loading`);
          let __res = await __showRewardedAd({
            onPause: () => z.suspend(),
            onResume: () => z.resume(),
          });
          if (__res.status === `rewarded`) {
            z.coin();
            V.success();
            if (i.closed || _) {
              H.save.wallet.hints = Math.min(
                1e5,
                (H.save.wallet.hints || 0) + 1,
              );
              H.persist();
              M();
              yt(E(`ad.reward_hint_ok`), `good`, 2200, `bottom`);
            } else {
              yt(E(`ad.reward_hint_ok`), `good`, 2200, `bottom`);
              i.close();
              ge();
            }
            return;
          }
          if (i.closed || _) return;
          (__hintAdBtn.disabled = !1,
            (__hintAdBtn.textContent = ``),
            __hintAdBtn.append(K(`video`), E(`hint.watch_ad`)),
            yt(
              E(
                __res.status === `cancelled`
                  ? `ad.reward_cancelled`
                  : `ad.not_ready`,
              ),
              `info`,
              2200,
              `bottom`,
            ));
        });
  }
  function ve() {
    !A ||
      j ||
      !h ||
      (g && !g.closed) ||
      (z.tick(),
      (j = !0),
      (m = A),
      (A = null),
      (k = null),
      h.restore(u, m),
      be(),
      P(),
      he(),
      ye());
  }
  function ye() {
    ((h?.zoomLevel ?? 1) > 1.01
      ? ae.removeAttribute(`hidden`)
      : ae.setAttribute(`hidden`, ``),
      N());
  }
  function N() {
    k !== null && !m.alive.has(k) && (k = null);
    let e = !h || zt(m) ? null : (k ?? (me > 0 ? qt(m) : null)),
      t = e === null ? null : h?.screenOf(e);
    if (!t) {
      fe.setAttribute(`hidden`, ``);
      return;
    }
    let n = pe.getBoundingClientRect();
    ((fe.style.left = `${t.x - n.left}px`),
      (fe.style.top = `${t.y - n.top}px`),
      fe.removeAttribute(`hidden`));
  }
  function be() {
    S.textContent = ``;
    for (let e = 0; e < m.maxHearts; e++) {
      let t = e < m.hearts;
      S.append(
        U(
          `span`,
          { class: `heart${t ? `` : ` lost`}` },
          K(t ? `heart` : `heartEmpty`),
        ),
      );
    }
    S.setAttribute(`aria-label`, E(`a11y.hearts`, { n: m.hearts }));
  }
  function P() {
    te.textContent = E(`flight.left`, { n: D(m.alive.size) });
  }
  function xe() {
    let e = pe.getBoundingClientRect(),
      t = T.hidden ? w.getBoundingClientRect() : T.getBoundingClientRect(),
      n = de.getBoundingClientRect();
    return {
      top: Math.max(0, t.bottom - e.top),
      bottom: Math.max(0, e.bottom - n.top),
    };
  }
  let Se = 0;
  function F(e, t = 3500) {
    let n = ++Se;
    ((T.textContent = e),
      ot(T, `tip-again`),
      b(t, () => {
        n === Se && (T.textContent = d);
      }));
  }
  function Ce(e) {
    let t = h?.screenOf(e),
      n = globalThis.innerWidth || 1;
    return t ? Math.max(-1, Math.min(1, (t.x / n) * 2 - 1)) : 0;
  }
  let we = (e) => u.birds.find((t) => t.id === e)?.kind ?? `doyel`;
  function Te(e) {
    if (!f || (g && !g.closed)) return;
    let t = Nt(m),
      n = Ut(m, e);
    if (n.kind === `ignored`) return;
    if (
      (j || (A = t),
      k !== null && ((k = null), b(80, N)),
      he(),
      n.kind === `woke`)
    ) {
      (b(80, N),
        h?.woke(e),
        z.call(`pecha`, { pan: Ce(e), style: `fly` }),
        V.light(),
        F(E(`lab.say.woke`)));
      return;
    }
    if (n.kind === `stubborn`) {
      (h?.stubborn(e),
        z.call(`kak`, { pan: Ce(e), style: `soft` }),
        V.light(),
        F(ce(`lab.say.crow`, n.wait, { n: D(n.wait) })));
      return;
    }
    if (n.kind === `hidden`) {
      (h?.peek(e), z.pop(1.1), V.selection(), F(E(`lab.say.hidden`)));
      return;
    }
    if (n.kind === `flew`) {
      let t = Ce(e);
      for (let e of new Set(n.left.map((e) => we(e.id))))
        z.call(e, { pan: t, style: `fly` });
      (z.flap(t),
        h?.departed(n.left),
        h?.reveal(n.revealed),
        h?.setWaits(m.waits),
        z.whoosh(),
        V.light(),
        P(),
        me > 0 && me--,
        b(80, N),
        zt(m) &&
          (h?.celebrate(),
          b(p ? 650 : 1500, () => {
            (z.win(), V.success(), ke());
          })));
      return;
    }
    if (
      (h?.bumped(n.by, n.obstacle, n.lane.length),
      z.thud(),
      z.oops(),
      V.warning(),
      s)
    ) {
      (Wt(m, 1), F(E(o ? `sky.bump` : `flight.bump_free`), 2500));
      return;
    }
    let r = S.querySelectorAll(`.heart`)[m.hearts];
    (r &&
      (r.classList.add(`lost`),
      (r.textContent = ``),
      r.append(K(`heartEmpty`)),
      ot(r, `pop`)),
      ot(S, `shake`),
      v || ((v = !0), F(E(`flight.tip_blocked`), 4e3)),
      Bt(m) &&
        b(700, () => {
          (z.lose(), Ae());
        }));
  }
  function Ee() {
    (gt(),
      (g = null),
      Se++,
      (T.textContent = d),
      (m = Mt(u)),
      h?.load(u),
      (A = null),
      (j = !1),
      (k = null),
      (__revives = 0),
      be(),
      P(),
      he(),
      ye(),
      Jt.track(`level_start`, { level: u.id }));
  }
  let De = () => {
    (gt(), H.router.go(`home`, {}, { reset: !0 }));
  };
  function ke() {
    Jt.track(`level_complete`, { level: u.id, bumps: m.bumps });
    let e = H.save,
      t = null,
      r = null,
      s = null,
      c = 0;
    if (i !== null) {
      let n = Zn(e, i, m.bumps);
      ((t = n.stars), (r = n.card), (c = n.coins));
    } else if (a !== null) {
      let n = $n(e, a, H.todayISO(), m.bumps);
      ((t = n.stars),
        (c = n.coins),
        (s = U(`p`, {
          class: `win-sub md-typescale-body-medium`,
          attrs: { "data-testid": `flight-win-streak` },
        })),
        n.streak > 0 && a === H.todayISO()
          ? s.append(K(`flame`), E(`daily.streak_msg`, { n: n.streak }))
          : (s.textContent = E(`daily.win_body`)),
        n.hint &&
          b(900, () => yt(E(`toast.hint_added`), `good`, 2200, `bottom`)));
    } else if (o) {
      let t = er(e, l);
      ((c = t.coins),
        (s = U(
          `p`,
          {
            class: `win-sub md-typescale-body-medium`,
            attrs: { "data-testid": `flight-win-sky` },
          },
          ce(`sky.cleared`, t.cleared),
        )),
        t.hint
          ? b(900, () => yt(E(`toast.hint_added`), `good`, 2200, `bottom`))
          : s.append(` `, E(`sky.reward`)));
    }
    (H.persist(), _n(`wallet`), M());
    let __winNav = !1,
      d = (e) => {
        if (_ || __winNav) return;
        __winNav = !0;
        e();
      },
      f = (n !== null && n + 1 < br.length) || (i !== null && i < 120) || o,
      h = () => {
        (__maybeReview(H.save, () => H.persist(), { stars: t ?? 0 }).catch(
          () => {},
        ),
        n === null
          ? (gt(),
            H.router.go(`flight`, o ? { sky: 1 } : { level: (i ?? 0) + 1 }, {
              replace: !0,
            }))
          : re(n + 1));
      },
      v = f
        ? U(
            `button`,
            {
              class: `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
              attrs: { type: `button`, "data-testid": `flight-win-next` },
              on: {
              click: () =>
                d(() => {
                  __maybeShowInterstitial(H.save.stats.wins, __breakAdHooks()).finally(() => {
                    _ || h();
                  });
                }),
            },
            },
            K(`play`),
            E(n === null ? (o ? `sky.next` : `level.next`) : `lab.next`),
          )
        : null,
      y =
        r === null
          ? null
          : U(
              `button`,
              {
                class: `m-btn m-btn--m m-btn--tonal btn-secondary m-btn--wide m-state album-won`,
                attrs: { type: `button`, "data-testid": `flight-win-card` },
                on: { click: () => Tr(gr(r)) },
              },
              K(`book`),
              E(`album.open`),
            ),
      x = U(
        `button`,
        {
          class: f
            ? `m-btn m-btn--text btn-ghost m-target m-state`
            : `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
          attrs: { type: `button`, "data-testid": `flight-win-replay` },
          on: {
            click: () =>
              d(() => {
                __maybeShowInterstitial(H.save.stats.wins, __breakAdHooks()).finally(() => {
                  _ || Ee();
                });
              }),
          },
        },
        K(`restart`),
        E(`win.replay`),
      ),
      ee = U(
        `button`,
        {
          class: `m-btn m-btn--text btn-ghost m-target m-state`,
          attrs: { type: `button`, "data-testid": `flight-win-home` },
          on: { click: () => d(De) },
        },
        K(`home`),
        E(`common.home`),
      ),
      S = null;
    if (c > 0) {
      let e = U(`b`, null, `+0`);
      S = U(
        `div`,
        {
          class: `m-chip reward md-typescale-title-medium-emphasized`,
          attrs: { "data-testid": `flight-win-coins`, "data-coins": String(c) },
        },
        K(`coin`, `ic-coin`),
        e,
      );
      let t = (t, n) => {
        let r = performance.now(),
          i = () => {
            let a = Math.min(1, (performance.now() - r) / 600);
            ((e.textContent = `+${D(Math.round(t + (n - t) * a))}`),
              a < 1 && !_ && requestAnimationFrame(i));
          };
        requestAnimationFrame(i);
      };
      b(p ? 0 : 860, () => {
        (t(0, c), z.coin());
      });
    }
    let C =
      t === null
        ? null
        : U(`div`, {
            class: `win-stars`,
            attrs: {
              "aria-label": E(`a11y.stars`, { n: t }),
              "data-testid": `flight-win-stars`,
              "data-stars": String(t),
            },
          });
    if (C && t !== null)
      for (let e = 0; e < 3; e++) {
        let n = e < t;
        (C.append(
          U(
            `span`,
            {
              class: `big-star${n ? ` on` : ``}`,
              style: { animationDelay: `${180 + e * 210}ms` },
            },
            K(`star`),
          ),
        ),
          n && b(180 + e * 210, () => z.star(e)));
      }
    let te = E(
        r === null
          ? a === null
            ? t === 3
              ? `win.perfect`
              : `flight.win_title`
            : `win.daily_title`
          : `album.won_title`,
      ),
      w =
        r === null
          ? i === 120
            ? E(`level.all_done`)
            : i === null
              ? n === null && !o && a === null
                ? E(`flight.win_body`)
                : n === null
                  ? null
                  : E(`lab.win_body`)
              : E(t === 3 ? `win.no_mistakes` : `lab.win_body`)
          : E(`chapter.bird.${r}`);
    g = mt(
      U(
        `div`,
        { class: `dlg-body win` },
        C,
        U(
          `h2`,
          { class: `ribbon-title md-typescale-headline-small-emphasized` },
          te,
        ),
        w ? U(`p`, { class: `md-typescale-body-medium` }, w) : null,
        s,
        S,
        (() => {
          if (c <= 0 || !__isAdsSupported()) return null;
          let __doubled = !1,
            __dblBusy = !1,
            __dblBtn = U(
              `button`,
              {
                class: `m-btn m-btn--s m-btn--tonal btn-secondary m-state`,
                attrs: { type: `button`, "data-testid": `flight-win-double-coins` },
                on: {
                  click: async () => {
                    if (__doubled || __dblBusy) return;
                    __dblBusy = !0;
                    __dblBtn.disabled = !0;
                    let __res = await __showRewardedAd({
                      onPause: () => z.suspend(),
                      onResume: () => z.resume(),
                    });
                    if (__res.status === `rewarded`) {
                      __doubled = !0;
                      Xn(H.save, c);
                      H.persist();
                      _n(`wallet`);
                      let __bEl = S?.querySelector(`b`);
                      if (__bEl) __bEl.textContent = `+${D(c * 2)}`;
                      __dblBtn.remove();
                      z.coin();
                      V.success();
                      yt(E(`daily_login.toast_coins`, { n: c }), `good`, 2400, `bottom`);
                    } else {
                      __dblBusy = !1;
                      __dblBtn.disabled = !1;
                      yt(
                        E(__res.status === `cancelled` ? `ad.reward_cancelled` : `ad.not_ready`),
                        `info`,
                        2200,
                        `bottom`,
                      );
                    }
                  },
                },
              },
              K(`coin`, `ic-coin`),
              E(`ad.double_coins`, { n: D(c) }),
            );
          return __dblBtn;
        })(),
        (() => {
          let __st = __calcStats(H.save),
            __msg = E(`social.share_msg`, {
              level: D(i ?? l + 1),
              stars: D(t ?? 3),
              score: D(__st.score),
            }),
            __mk = (lbl, ch, cls = ``) =>
              U(
                `button`,
                {
                  class: `share-btn m-state ${cls}`.trim(),
                  attrs: { type: `button` },
                  on: {
                    click: () => {
                      (z.tick(),
                        __shareContent({
                          title: Y.storeTitle,
                          text: __msg,
                          channel: ch,
                        }));
                    },
                  },
                },
                ch === `native` ? K(`share`) : null,
                lbl,
              );
          return U(
            `div`,
            { class: `share-row`, attrs: { "data-testid": `win-share-row` } },
            __mk(`WhatsApp`, `whatsapp`, `wa`),
            __mk(`X`, `x`, `x`),
            __mk(E(`social.share_more`), `native`),
          );
        })(),
        U(`div`, { class: `dlg-actions` }, y, v, x, ee),
      ),
      { dismissible: !1, label: te, testId: `flight-win` },
    );
  }
  function Ae() {
    Jt.track(`level_fail`, { level: u.id });
    let __left = Math.max(0, __getMaxRevives() - __revives),
      __canRevive = __isAdsSupported() && __left > 0,
      __adBtn = __canRevive
        ? U(
            `button`,
            {
              class: `m-btn m-btn--m m-btn--filled btn-primary btn-ad m-btn--wide m-state`,
              attrs: { type: `button`, "data-testid": `flight-lose-ad` },
            },
            K(`video`),
            E(`lose.watch_ad`),
          )
        : null,
      __reviveNote = __canRevive
        ? U(
            `p`,
            {
              class: `balance md-typescale-body-small`,
              attrs: { "data-testid": `flight-lose-revives` },
            },
            E(`lose.revives_left`, { n: __left }),
          )
        : null,
      e = U(
        `button`,
        {
          class: __canRevive
            ? `m-btn m-btn--m m-btn--tonal btn-secondary m-btn--wide m-state`
            : `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`,
          attrs: { type: `button`, "data-testid": `flight-lose-retry` },
          on: { click: Ee },
        },
        K(`restart`),
        E(`common.retry`),
      ),
      t = U(
        `button`,
        {
          class: `m-btn m-btn--text btn-ghost m-target m-state`,
          attrs: { type: `button`, "data-testid": `flight-lose-home` },
          on: { click: De },
        },
        K(`home`),
        E(`common.home`),
      );
    let __dlg = mt(
      U(
        `div`,
        { class: `dlg-body lose` },
        U(`div`, { class: `broken` }, K(`heart`), U(`i`)),
        U(
          `h2`,
          { class: `md-typescale-headline-small-emphasized` },
          E(`lose.title`),
        ),
        U(`p`, { class: `md-typescale-body-medium` }, E(`flight.lose_body`)),
        U(`div`, { class: `dlg-actions` }, __adBtn, e, t),
        __reviveNote,
      ),
      { dismissible: !1, label: E(`lose.title`), testId: `flight-lose` },
    );
    let __reviveGranted = !1;
    ((g = __dlg),
      __adBtn &&
        __adBtn.addEventListener(`click`, async () => {
          if (__dlg.closed || __adBtn.disabled || __reviveGranted) return;
          __adBtn.disabled = !0;
          __adBtn.textContent = E(`ad.loading`);
          let __res = await __showRewardedAd({
            onPause: () => z.suspend(),
            onResume: () => z.resume(),
          });
          if (__dlg.closed || _ || __reviveGranted) return;
          if (__res.status === `rewarded`) {
            ((__reviveGranted = !0),
              (__revives += 1),
              Wt(m, 1),
              be(),
              __dlg.close(),
              (g = null),
              z.coin(),
              V.success(),
              yt(E(`ad.reward_heart_ok`), `good`, 2400, `bottom`));
          } else {
            ((__adBtn.disabled = !1),
              (__adBtn.textContent = ``),
              __adBtn.append(K(`video`), E(`lose.watch_ad`)),
              yt(
                E(
                  __res.status === `cancelled`
                    ? `ad.reward_cancelled`
                    : `ad.not_ready`,
                ),
                `info`,
                2200,
                `bottom`,
              ));
          }
        }));
  }
  let I = new Map(),
    L = null,
    je = !1,
    Me = 0,
    R = (e) => {
      if ((I.set(e.pointerId, { x: e.clientX, y: e.clientY }), I.size === 1))
        ((L = { x: e.clientX, y: e.clientY, id: e.pointerId }), (je = !1));
      else {
        je = !0;
        let [e, t] = [...I.values()];
        Me = Math.hypot(e.x - t.x, e.y - t.y);
      }
    },
    Ne = (e) => {
      let t = I.get(e.pointerId);
      if (t && h) {
        if ((I.set(e.pointerId, { x: e.clientX, y: e.clientY }), I.size >= 2)) {
          let [e, t] = [...I.values()],
            n = Math.hypot(e.x - t.x, e.y - t.y);
          (Me > 0 && n > 0 && h.zoomBy(n / Me), (Me = n), ye());
        } else
          (L &&
            !je &&
            Math.hypot(e.clientX - L.x, e.clientY - L.y) > 14 &&
            (je = !0),
            je &&
              h.zoomLevel > 1 &&
              (h.panBy(e.clientX - t.x, e.clientY - t.y), N()));
      }
    },
    Pe = (e) => {
      (I.delete(e.pointerId), I.size < 2 && (Me = 0));
      let t = L;
      if (
        (I.size === 0 && (L = null),
        !t ||
          t.id !== e.pointerId ||
          !h ||
          je ||
          Math.hypot(e.clientX - t.x, e.clientY - t.y) > 14)
      )
        return;
      let n = h.pick(
        e.clientX,
        e.clientY,
        H.save.settings.largerTapArea ? 34 : 20,
      );
      n !== null && Te(n);
    },
    Fe = (e) => {
      (I.delete(e.pointerId), (L = null), (Me = 0));
    },
    Ie = (e) => {
      h && (e.preventDefault(), h.zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12), ye());
    };
  return (
    x.addEventListener(`pointerdown`, R),
    x.addEventListener(`pointermove`, Ne),
    x.addEventListener(`pointerup`, Pe),
    x.addEventListener(`pointercancel`, Fe),
    x.addEventListener(`wheel`, Ie, { passive: !1 }),
    be(),
    P(),
    M(),
    {
      el: pe,
      mounted() {
        c || Jt.track(`level_start`, { level: u.id });
        let t =
          a !== null || o
            ? B(
                () =>
                  import(`./birdendless-CNr6myd_.js`).then(
                    (e) =>
                      new Promise((t, n) =>
                        setTimeout(() => {
                          try {
                            t(
                              a === null
                                ? e.skyBirdLevel(l, Vn(H.save))
                                : e.dailyBirdLevel(a, Vn(H.save)),
                            );
                          } catch (e) {
                            n(e);
                          }
                        }, 30),
                      ),
                  ),
                [],
                import.meta.url,
              )
            : null;
        Promise.all([
          B(() => import(`./scene-C_k36VDg.js`), [], import.meta.url),
          i === null ? null : fr(),
          t,
        ])
          .then(([{ FlightView: t }, , n]) => {
            if (!_) {
              if (c) {
                let e = i === null ? n : pr(i);
                if (!e) throw Error(`no level ${i ?? a ?? `sky`}`);
                ((u = e),
                  (m = Mt(u)),
                  (d = E(
                    o
                      ? `sky.tip`
                      : i === 13
                        ? `flight.tip_hearts`
                        : (u.tipKey ?? `flight.tip`),
                  )),
                  a !== null &&
                    u.tag === `spike` &&
                    (d = E(`daily.expert_body`)),
                  (T.textContent = d),
                  be(),
                  P());
                let t =
                  u.tag === `boss`
                    ? E(`level.boss`)
                    : a !== null && u.tag === `spike`
                      ? E(`daily.expert_short`)
                      : !o && (u.tag === `spike` || u.tag === `trick`)
                        ? E(`game.hard`)
                        : null;
                (t &&
                  w
                    .querySelector(`.hud-level`)
                    ?.append(
                      ` `,
                      U(
                        `span`,
                        {
                          class: `badge-hard md-typescale-label-small-emphasized`,
                          attrs: { "data-testid": `flight-hard` },
                        },
                        K(`bolt`),
                        t,
                      ),
                    ),
                  i !== null && u.tag === `intro` && (me = 2),
                  (f = !0),
                  Jt.track(`level_start`, { level: u.id }));
              }
              (z.setCalls(fn),
                z.preloadCalls([...new Set(u.birds.map((e) => e.kind))]),
                (h = new t(x, u, {
                  reduceMotion: p,
                  insets: xe,
                  time: typeof e.time == `string` ? e.time : void 0,
                  scene: typeof e.scene == `string` ? e.scene : void 0,
                })),
                h.start(),
                ee.classList.add(`gone`),
                b(300, () => ee.remove()),
                b(250, () => {
                  (h?.fit(), N());
                }));
            }
          })
          .catch((e) => {
            (console.error(e), (ee.textContent = E(`flight.no3d`)));
          });
      },
      destroy() {
        _ = !0;
        for (let e of y) clearTimeout(e);
        (y.clear(),
          x.removeEventListener(`pointerdown`, R),
          x.removeEventListener(`pointermove`, Ne),
          x.removeEventListener(`pointerup`, Pe),
          x.removeEventListener(`pointercancel`, Fe),
          x.removeEventListener(`wheel`, Ie),
          h?.dispose(),
          (h = null));
      },
    }
  );
}
function Ar() {
  let e = H.save,
    p = !1,
    __loginTimer = null,
    __activeLoginDlg = null,
    t = U(`canvas`, { class: `hero-3d`, attrs: { "aria-hidden": `true` } }),
    n = U(
      `h1`,
      {
        class: `logo md-typescale-display-medium-emphasized`,
        attrs: { lang: `en` },
      },
      Y.name,
    ),
    r = U(
      `p`,
      { class: `descriptor md-typescale-label-medium-emphasized` },
      E(`app.descriptor`),
    ),
    i = U(
      `button`,
      {
        class: `m-btn m-btn--l m-btn--filled btn-primary m-btn--wide m-state btn-play`,
        attrs: { type: `button`, "data-testid": `home-play` },
        on: {
          click: () => {
            (z.tick(), H.router.go(`flight`, { level: e.birds.unlocked }));
          },
        },
      },
      K(`play`),
      U(
        `span`,
        null,
        E(`common.play`),
        U(
          `small`,
          { class: `md-typescale-title-medium` },
          E(`common.level`, { n: D(e.birds.unlocked) }),
        ),
      ),
    ),
    a = H.todayISO(),
    o = (e) =>
      U(
        `button`,
        {
          class: `mode-card m-card m-state${e.locked ? ` locked` : ``}`,
          attrs: { type: `button`, "data-testid": `home-${e.id}` },
          on: {
            click: () => {
              (z.tick(),
                e.locked
                  ? yt(
                      E(`home.locked_toast`, { n: e.locked }),
                      `info`,
                      2200,
                      `bottom`,
                    )
                  : e.go());
            },
          },
        },
        U(
          `span`,
          { class: `mode-ic ${e.cls}` },
          K(e.locked ? `lock` : e.ic),
          e.badge
            ? U(
                `span`,
                {
                  class: `m-badge mode-badge md-typescale-label-small-emphasized`,
                },
                e.badge,
              )
            : null,
        ),
        U(`b`, { class: `md-typescale-title-small-emphasized` }, e.title),
        U(`small`, { class: `md-typescale-label-small` }, e.sub),
      ),
    s = Kn(e).length,
    c = e.birds.daily.done[a] !== void 0,
    l = Qn(e, a),
    u = U(
      `div`,
      { class: `mode-row mode-row--4` },
      o({
        id: `map`,
        ic: `route`,
        cls: `m-map`,
        title: E(`home.map`),
        sub: E(`levels.chapter`, { n: D(zn(e.birds.unlocked)) }),
        go: () => H.router.go(`map`),
      }),
      o({
        id: `daily`,
        ic: `calendar`,
        cls: `m-daily`,
        title: E(`home.daily`),
        sub: Hn(e)
          ? c
            ? E(`home.daily_done`)
            : l > 0
              ? ce(`streak.days`, l)
              : E(`home.daily_new`)
          : E(`home.after_level`, { n: D(3) }),
        locked: Hn(e) ? void 0 : 3,
        badge: Hn(e) && !c ? `!` : null,
        go: () => H.router.go(`daily`),
      }),
      o({
        id: `album`,
        ic: `book`,
        cls: `m-album`,
        title: E(`home.album`),
        sub: E(`home.cards`, { n: D(Gn(e)), total: D(10) }),
        badge: s ? E(`home.new`) : null,
        go: () => H.router.go(`album`),
      }),
      o({
        id: `sky`,
        ic: `cloud`,
        cls: `m-sky`,
        title: E(`home.sky`),
        sub: Un(e)
          ? e.birds.sky.cleared > 0
            ? ce(`sky.cleared`, e.birds.sky.cleared)
            : E(`home.sky_sub`)
          : E(`home.after_level`, { n: D(12) }),
        locked: Un(e) ? void 0 : 12,
        go: () => H.router.go(`flight`, { sky: 1 }),
      }),
    ),
    d = U(
      `section`,
      { class: `home` },
      U(
        `div`,
        { class: `page` },
        U(
          `div`,
          { class: `home-top` },
          bn(),
          U(
            `div`,
            { class: `home-top-actions` },
            (() => {
              let __st = __getLoginStatus(e, a),
                __dot = __st.canClaim ? U(`span`, { class: `gift-dot` }) : null,
                __btn = U(
                  `button`,
                  {
                    class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state gift-btn`,
                    attrs: {
                      type: `button`,
                      "aria-label": E(`daily_login.btn`),
                      "data-testid": `home-daily-login`,
                    },
                    on: {
                      click: () => {
                        (z.tick(), __openLoginDlg());
                      },
                    },
                  },
                  K(`gift`),
                  __dot,
                );
              function __openLoginDlg() {
                if (__activeLoginDlg && !__activeLoginDlg.closed) return;
                let __cur = __getLoginStatus(e, a),
                  __cards = __cur.rewards.map((r) => {
                    let __isDone = __cur.claimedToday
                        ? r.day <= __cur.currentDay
                        : r.day < __cur.currentDay,
                      __isToday = __cur.canClaim && r.day === __cur.currentDay,
                      __cls = [
                        `login-day`,
                        r.day === 7 ? `big` : ``,
                        __isDone ? `done` : ``,
                        __isToday ? `today` : ``,
                      ]
                        .filter(Boolean)
                        .join(` `),
                      __val = U(
                        `div`,
                        { class: `login-day-val md-typescale-label-large` },
                        r.coins > 0 ? K(`coin`, `ic-coin`) : null,
                        r.coins > 0 ? `+${D(r.coins)}` : null,
                        r.hints > 0 ? K(`bulb`) : null,
                        r.hints > 0 ? `+${D(r.hints)}` : null,
                      );
                    return U(
                      `div`,
                      { class: __cls },
                      U(
                        `small`,
                        { class: `md-typescale-label-small` },
                        E(`daily_login.day`, { n: r.day }),
                      ),
                      __isDone ? K(`check`) : __val,
                    );
                  }),
                  __claimBtn = U(
                    `button`,
                    {
                      class: __cur.canClaim
                        ? `m-btn m-btn--m m-btn--filled btn-primary m-btn--wide m-state`
                        : `m-btn m-btn--m m-btn--tonal btn-secondary m-btn--wide m-state`,
                      attrs: {
                        type: `button`,
                        "data-testid": `daily-login-claim`,
                        disabled: !__cur.canClaim,
                      },
                    },
                    E(__cur.canClaim ? `daily_login.claim` : `daily_login.claimed`),
                  ),
                  __dlg = mt(
                    U(
                      `div`,
                      { class: `dlg-body daily-login` },
                      U(`div`, { class: `dlg-hero` }, K(`gift`)),
                      U(
                        `h2`,
                        { class: `md-typescale-headline-small-emphasized` },
                        E(`daily_login.title`),
                      ),
                      U(
                        `p`,
                        { class: `md-typescale-body-medium` },
                        E(`daily_login.sub`),
                      ),
                      U(`div`, { class: `login-grid` }, ...__cards),
                      U(`div`, { class: `dlg-actions` }, __claimBtn),
                    ),
                    {
                      closeButton: !0,
                      label: E(`daily_login.title`),
                      testId: `dialog-daily-login`,
                    },
                  );
                __activeLoginDlg = __dlg;
                __claimBtn.addEventListener(`click`, () => {
                  if (__dlg.closed || __claimBtn.disabled || !__cur.canClaim) return;
                  __claimBtn.disabled = !0;
                  let __rw = __claimLoginReward(
                    e,
                    a,
                    wn,
                    () => H.persist(),
                    _n,
                  );
                  if (__rw) {
                    (__dot?.remove(),
                      z.coin(),
                      V.success(),
                      __dlg.close(),
                      yt(
                        __rw.coins > 0 && __rw.hints > 0
                          ? E(`daily_login.toast_both`, {
                              c: __rw.coins,
                              h: __rw.hints,
                            })
                          : __rw.coins > 0
                            ? E(`daily_login.toast_coins`, { n: __rw.coins })
                            : E(`daily_login.toast_hints`, { n: __rw.hints }),
                        `good`,
                        2600,
                        `bottom`,
                      ));
                  }
                });
              }
              return (
                __st.canClaim &&
                  (__loginTimer = setTimeout(() => {
                    p || ht() || __openLoginDlg();
                  }, 550)),
                __btn
              );
            })(),
            (() => {
              let __qSt = __getQuestsStatus(e, a),
                __qDot = __qSt.unclaimedCount > 0 ? U(`span`, { class: `gift-dot` }) : null,
                __qBtn = U(
                  `button`,
                  {
                    class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state gift-btn`,
                    attrs: {
                      type: `button`,
                      "aria-label": E(`quests.btn`),
                      "data-testid": `home-daily-quests`,
                    },
                    on: {
                      click: () => {
                        (z.tick(), __openQuestsDlg());
                      },
                    },
                  },
                  K(`star`),
                  __qDot,
                );
              function __openQuestsDlg() {
                let __cur = __getQuestsStatus(e, a),
                  __rows = __cur.quests.map((q) => {
                    let __pct = Math.round((q.progress / q.target) * 100),
                      __rwEl = U(
                        `span`,
                        { class: `quest-reward md-typescale-label-medium` },
                        q.coins > 0 ? K(`coin`, `ic-coin`) : null,
                        q.coins > 0 ? `+${D(q.coins)}` : null,
                        q.hints > 0 ? K(`bulb`) : null,
                        q.hints > 0 ? `+${D(q.hints)}` : null,
                      ),
                      __cBtn = U(
                        `button`,
                        {
                          class: q.canClaim
                            ? `m-btn m-btn--s m-btn--filled btn-primary m-state quest-claim`
                            : `m-btn m-btn--s m-btn--tonal btn-secondary m-state quest-claim`,
                          attrs: {
                            type: `button`,
                            disabled: !q.canClaim,
                          },
                        },
                        E(q.claimed ? `quests.claimed` : `quests.claim`),
                      ),
                      __row = U(
                        `div`,
                        { class: `quest-row${q.claimed ? ` done` : ``}` },
                        U(
                          `div`,
                          { class: `quest-info` },
                          U(`div`, { class: `quest-title md-typescale-body-medium` }, E(q.key)),
                          U(
                            `div`,
                            { class: `quest-bar` },
                            U(`div`, { class: `quest-bar-fill`, style: { width: `${__pct}%` } }),
                          ),
                          U(
                            `div`,
                            { class: `quest-meta` },
                            U(`span`, null, `${D(q.progress)} / ${D(q.target)}`),
                            __rwEl,
                          ),
                        ),
                        __cBtn,
                      );
                    __cBtn.addEventListener(`click`, () => {
                      if (__cBtn.disabled || !q.canClaim) return;
                      __cBtn.disabled = !0;
                      let __rw = __claimQuest(e, a, q.id, wn, () => H.persist(), _n);
                      if (__rw) {
                        __cBtn.textContent = E(`quests.claimed`);
                        __cBtn.className = `m-btn m-btn--s m-btn--tonal btn-secondary m-state quest-claim`;
                        __row.classList.add(`done`);
                        if (__getQuestsStatus(e, a).unclaimedCount === 0) __qDot?.remove();
                        z.coin();
                        V.success();
                        yt(
                          __rw.coins > 0
                            ? E(`daily_login.toast_coins`, { n: __rw.coins })
                            : E(`daily_login.toast_hints`, { n: __rw.hints }),
                          `good`,
                          2400,
                          `bottom`,
                        );
                      }
                    });
                    return __row;
                  }),
                  __dlg = mt(
                    U(
                      `div`,
                      { class: `dlg-body` },
                      U(`div`, { class: `dlg-hero` }, K(`star`)),
                      U(
                        `h2`,
                        { class: `md-typescale-headline-small-emphasized` },
                        E(`quests.title`),
                      ),
                      U(
                        `p`,
                        { class: `md-typescale-body-medium` },
                        E(`quests.sub`),
                      ),
                      U(`div`, { class: `quest-list` }, ...__rows),
                    ),
                    {
                      closeButton: !0,
                      label: E(`quests.title`),
                      testId: `dialog-daily-quests`,
                    },
                  );
              }
              return __qBtn;
            })(),
            U(
              `button`,
              {
                class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state`,
                attrs: {
                  type: `button`,
                  "aria-label": E(`leaderboard.btn`),
                  "data-testid": `home-leaderboard`,
                },
                on: {
                  click: () => {
                    (z.tick(), H.router.go(`leaderboard`));
                  },
                },
              },
              K(`trophy`),
            ),
            U(
              `button`,
              {
                class: `m-icon-btn icon-btn m-icon-btn--touch m-icon-btn--outlined m-state`,
                attrs: {
                  type: `button`,
                  "aria-label": E(`a11y.settings`),
                  "data-testid": `home-settings`,
                },
                on: {
                  click: () => {
                    (z.tick(), H.router.go(`settings`));
                  },
                },
              },
              K(`gear`),
            ),
          ),
        ),
        U(
          `div`,
          { class: `home-hero` },
          U(`div`, { class: `hero-wrap` }, t),
          n,
          r,
          U(
            `p`,
            { class: `tagline md-typescale-title-medium-emphasized` },
            E(`app.tagline`),
          ),
        ),
        U(`div`, { class: `home-actions` }, i, u, null),
      ),
    ),
    f = null;
  return {
    el: d,
    mounted() {
      B(
        async () => {
          let { mountHero: e } = await import(`./scene-C_k36VDg.js`);
          return { mountHero: e };
        },
        [],
        import.meta.url,
      )
        .then(({ mountHero: e }) => {
          if (p) return;
          let n = e(t, H.reduceMotion());
          (n.onTap(() => {
            (z.pop(1.3), V.light());
          }),
            (f = n));
        })
        .catch((e) => {
          t.remove();
        });
    },
    destroy() {
      ((p = !0), clearTimeout(__loginTimer), f?.dispose());
    },
  };
}
function jr(e) {
  return 50 + 27 * Math.sin(e * 0.82) + 6 * Math.sin(e * 0.29 + 1);
}
function Mr(e) {
  let t = (e - 1) * 12,
    n = [];
  for (let e = 0; e <= 48; e++) {
    let r = t - 0.5 + e / 4;
    n.push(`${jr(r).toFixed(2)} ${((r - t + 0.5) * 100).toFixed(1)}`);
  }
  return `M${n.join(`L`)}`;
}
var Nr = `<svg class="map-boat" viewBox="0 0 48 28" aria-hidden="true"><path d="M2 14h44l-6 9H8z"/><path class="sail" d="M22 13V2l12 11z"/><path class="mast" d="M22 2v12"/></svg>`,
  Pr = `<svg class="map-tree" viewBox="0 0 24 30" aria-hidden="true"><rect class="trunk" x="10" y="18" width="4" height="11" rx="1"/><circle cx="12" cy="12" r="10"/></svg>`;
function Fr(e) {
  let t = H.save,
    n = t.birds.unlocked,
    r = Number(e.level),
    i = Number.isInteger(r) && r >= 1 && r <= 120 ? r : n,
    a = U(
      `div`,
      {
        class: `m-chip md-typescale-label-large-emphasized`,
        attrs: {
          "data-testid": `map-stars`,
          "aria-label": E(`map.stars`, { n: Yn(t), max: 360 }),
        },
      },
      K(`star`, `ic-star`),
      D(Yn(t)),
    ),
    o = U(`div`, {
      class: `map-scroll scroll`,
      attrs: { "data-testid": `map-scroll` },
    }),
    s = st(`--phurr-map-row`) || 88,
    c = (e) => `${(s * e).toFixed(1)}px`,
    l = null;
  for (let e = 1; e <= 10; e++) {
    let r = (e - 1) * 12 + 1,
      a = r <= n,
      s = gr(e),
      u = Wn(t, e),
      d = Jn(t, e),
      f = E(`route.river.${e}`),
      p = E(`route.place.${e}`),
      m = U(`span`, { class: `map-ch-art${u ? `` : ` dim`}` });
    m.innerHTML = e === 10 ? Cr(!a) : Sr(s.kinds[0], !a);
    let h = u
        ? U(
            `button`,
            {
              class: `m-btn m-btn--text m-target m-state map-card`,
              attrs: { type: `button`, "data-testid": `map-card-${e}` },
              on: { click: () => H.router.go(`album`, { open: e }) },
            },
            K(`book`),
            E(`map.card_won`),
          )
        : U(
            `small`,
            { class: `md-typescale-label-medium map-card-hint` },
            K(`trophy`),
            E(`map.card_boss`, { bird: E(`chapter.bird.${e}`) }),
          ),
      g = U(
        `div`,
        {
          class: `map-ch m-card${a ? `` : ` locked`}`,
          attrs: { "data-testid": `map-chapter-${e}` },
        },
        m,
        U(
          `div`,
          { class: `map-ch-text` },
          U(
            `small`,
            { class: `md-typescale-label-medium muted` },
            `${E(`levels.chapter`, { n: e })} · ${E(`chapter.bird.` + e)}`,
          ),
          U(
            `b`,
            { class: `md-typescale-title-medium-emphasized` },
            E(`map.stop`, { river: f, place: p }),
          ),
          U(
            `span`,
            {
              class: `md-typescale-label-medium map-ch-stars`,
              attrs: { "aria-label": E(`map.stars`, { n: d, max: 36 }) },
            },
            K(`star`, `ic-star`),
            `${D(d)} / ${D(36)}`,
          ),
          h,
        ),
      ),
      _ = U(`div`, {
        class: `map-reach`,
        attrs: { "data-chapter": String(e) },
      }),
      v = `http://www.w3.org/2000/svg`,
      y = document.createElementNS(v, `svg`);
    (y.setAttribute(`class`, `map-river`),
      y.setAttribute(`viewBox`, `0 0 100 1200`),
      y.setAttribute(`preserveAspectRatio`, `none`),
      y.setAttribute(`aria-hidden`, `true`));
    let b = Mr(e);
    for (let e of [`bank`, `water`, `shine`]) {
      let t = document.createElementNS(v, `path`);
      (t.setAttribute(`d`, b),
        t.setAttribute(`class`, e),
        t.setAttribute(`vector-effect`, `non-scaling-stroke`),
        y.append(t));
    }
    _.append(y);
    let x = U(`span`, {
      class: `map-deco`,
      style: { left: `${jr(r - 1 + 5.5).toFixed(1)}%`, top: c(6) },
    });
    ((x.innerHTML = Nr), _.append(x));
    for (let e of [1.5, 4.5, 8.5, 10.5]) {
      let t = jr(r - 1 + e),
        n = U(`span`, {
          class: `map-deco`,
          style: {
            left: `${(t > 50 ? Math.max(6, t - 34) : Math.min(94, t + 34)).toFixed(1)}%`,
            top: c(e + 0.5),
          },
        });
      ((n.innerHTML = Pr), _.append(n));
    }
    for (let a = r; a < r + 12; a++) {
      let o = t.birds.stars[a - 1] ?? 0,
        s = a > n,
        u = a === n && o === 0,
        d = a === Bn(e),
        f = [
          `map-node m-state`,
          s ? `locked` : o > 0 ? `done` : ``,
          u ? `current` : ``,
          d ? `boss` : ``,
        ]
          .filter(Boolean)
          .join(` `),
        p = U(`span`, { class: `lvl-stars` });
      if (!s)
        for (let e = 0; e < 3; e++)
          p.append(K(e < o ? `star` : `starEmpty`, e < o ? `on` : ``));
      let m = a - 1,
        h = U(
          `button`,
          {
            class: f,
            attrs: {
              type: `button`,
              "data-testid": `map-level-${a}`,
              "aria-label": `${E(`a11y.map_level`, { n: a })}${d ? `, ${E(`level.boss`)}` : ``}${s ? `, ${E(`levels.locked`)}` : `, ${E(`a11y.stars`, { n: o })}`}`,
            },
            style: { left: `${jr(m).toFixed(1)}%`, top: c(m - (r - 1) + 0.5) },
            on: {
              click: () => {
                (z.tick(),
                  s
                    ? yt(E(`home.locked_toast`, { n }), `info`, 2200, `bottom`)
                    : H.router.go(`flight`, { level: a }));
              },
            },
          },
          s ? K(`lock`) : d ? K(`bolt`) : null,
          U(`span`, { class: `md-typescale-title-medium-emphasized` }, D(a)),
          p,
        );
      (u &&
        h.append(
          U(
            `span`,
            {
              class: `map-you md-typescale-label-small-emphasized${jr(m) > 50 ? ` left` : ``}`,
            },
            E(`map.you`),
          ),
        ),
        _.append(h),
        a === i && (l = h));
    }
    o.append(U(`section`, { class: `map-stretch` }, g, _));
  }
  return (
    o.append(
      U(
        `div`,
        {
          class: `map-sea md-typescale-title-medium-emphasized`,
          attrs: { "data-testid": `map-sea` },
        },
        E(`map.sea`),
      ),
    ),
    {
      el: U(
        `section`,
        { class: `map` },
        U(`div`, { class: `page` }, yn(E(`map.title`), a), o),
      ),
      mounted() {
        if (!l) return;
        let e = l.getBoundingClientRect(),
          t = o.getBoundingClientRect();
        o.scrollTop += e.top - t.top - t.height / 2 + e.height / 2;
      },
      destroy() {},
    }
  );
}

function __renderLeaderboard() {
  let e = H.save,
    ref = __ensureRef(e, () => H.persist()),
    stats = __calcStats(e),
    codeInput = U(`input`, {
      class: `invite-input`,
      attrs: {
        type: `text`,
        maxlength: `12`,
        placeholder: E(`invite.placeholder`),
        value: ref.redeemedCode || ``,
        disabled: !!ref.redeemedCode,
      },
    }),
    redeemBtn = U(
      `button`,
      {
        class: `m-btn m-btn--m m-btn--filled btn-primary m-state`,
        attrs: { type: `button`, disabled: !!ref.redeemedCode },
      },
      E(ref.redeemedCode ? `daily_login.claimed` : `invite.redeem`),
    );

  redeemBtn.addEventListener(`click`, () => {
    if (redeemBtn.disabled) return;
    let res = __redeemRef(e, codeInput.value, wn, () => H.persist(), _n);
    if (res.ok) {
      codeInput.disabled = !0;
      redeemBtn.disabled = !0;
      redeemBtn.textContent = E(`daily_login.claimed`);
      z.coin();
      V.success();
      yt(
        E(`invite.ok`, { c: res.coins, h: res.hints }),
        `good`,
        2600,
        `bottom`,
      );
    } else {
      V.warning();
      let msgKey =
        res.reason === `self`
          ? `invite.err_self`
          : res.reason === `already`
            ? `invite.already`
            : `invite.err_invalid`;
      yt(E(msgKey), `info`, 2400, `bottom`);
    }
  });

  let inviteText = E(`invite.msg`, { code: ref.myCode }),
    doInviteShare = async (ch) => {
      z.tick();
      let ok = await __shareContent({
        title: Y.storeTitle,
        text: inviteText,
        channel: ch,
      });
      if (ok) {
        let bonus = __grantShareBonus(
          e,
          H.todayISO(),
          wn,
          () => H.persist(),
          _n,
        );
        if (bonus > 0) {
          z.coin();
          yt(E(`invite.share_bonus`, { n: bonus }), `good`, 2400, `bottom`);
        }
      }
    },
    lbMsg = E(`social.share_lb_msg`, {
      score: D(stats.score),
      stars: D(stats.totalStars),
    }),
    doScoreShare = (ch) => {
      z.tick();
      __shareContent({ title: Y.storeTitle, text: lbMsg, channel: ch });
    };

  return {
    el: U(
      `section`,
      { class: `social-page` },
      U(
        `div`,
        { class: `page scroll` },
        yn(E(`leaderboard.title`), bn()),
        U(
          `div`,
          { class: `invite-card` },
          U(
            `h2`,
            { class: `md-typescale-title-medium-emphasized` },
            E(`invite.title`),
          ),
          U(
            `p`,
            { class: `md-typescale-body-small` },
            E(`invite.sub`, { sb: 25, c: 50, h: 1 }),
          ),
          U(
            `div`,
            { class: `invite-code-box` },
            U(`span`, null, `${E(`invite.your_code`)}: ${ref.myCode}`),
            U(
              `button`,
              {
                class: `m-btn m-btn--text m-state`,
                attrs: { type: `button` },
                on: {
                  click: async () => {
                    z.tick();
                    (await __copyText(ref.myCode)) &&
                      yt(E(`social.copied`), `good`, 1800, `bottom`);
                  },
                },
              },
              K(`copy`),
              E(`invite.copy`),
            ),
          ),
          U(
            `div`,
            { class: `share-row` },
            U(
              `button`,
              {
                class: `share-btn wa m-state`,
                attrs: { type: `button` },
                on: { click: () => doInviteShare(`whatsapp`) },
              },
              `WhatsApp`,
            ),
            U(
              `button`,
              {
                class: `share-btn x m-state`,
                attrs: { type: `button` },
                on: { click: () => doInviteShare(`x`) },
              },
              `X`,
            ),
            U(
              `button`,
              {
                class: `share-btn m-state`,
                attrs: { type: `button` },
                on: { click: () => doInviteShare(`native`) },
              },
              K(`share`),
              E(`invite.share`),
            ),
          ),
          U(`div`, { class: `invite-redeem` }, codeInput, redeemBtn),
        ),
        U(
          `div`,
          { class: `invite-card` },
          U(
            `div`,
            { class: `home-top` },
            U(
              `h2`,
              { class: `md-typescale-title-medium-emphasized` },
              E(`leaderboard.your_score`, { n: D(stats.score) }),
            ),
            U(
              `span`,
              { class: `md-typescale-label-large` },
              `★ ${D(stats.totalStars)}`,
            ),
          ),
          U(
            `div`,
            { class: `share-row` },
            U(
              `button`,
              {
                class: `share-btn wa m-state`,
                attrs: { type: `button` },
                on: { click: () => doScoreShare(`whatsapp`) },
              },
              `WhatsApp`,
            ),
            U(
              `button`,
              {
                class: `share-btn x m-state`,
                attrs: { type: `button` },
                on: { click: () => doScoreShare(`x`) },
              },
              `X`,
            ),
            U(
              `button`,
              {
                class: `share-btn m-state`,
                attrs: { type: `button` },
                on: { click: () => doScoreShare(`native`) },
              },
              K(`share`),
              E(`social.share_more`),
            ),
          ),
        ),
      ),
    ),
    destroy() {},
  };
}

function Ir() {
  return ht() ? !0 : H.router.back();
}
function Lr() {
  let e = document.documentElement;
  (document.addEventListener(`keydown`, () => e.classList.add(`kbd`), {
    capture: !0,
  }),
    document.addEventListener(`pointerdown`, () => e.classList.remove(`kbd`), {
      capture: !0,
      passive: !0,
    }));
  let t = () => z.unlock();
  (document.addEventListener(`pointerdown`, t, { capture: !0, passive: !0 }),
    document.addEventListener(`keydown`, t, { capture: !0 }),
    document.addEventListener(`keydown`, (e) => {
      if (e.key === `Escape` || e.key === `Backspace`) {
        if (e.key === `Backspace` && e.target?.tagName === `INPUT`) return;
        (e.preventDefault(), Ir());
      }
    }),
    window.addEventListener(`resize`, () => H.applyScale()),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden ? (z.suspend(), H.flush()) : z.resume();
    }),
    document.addEventListener(`gesturestart`, (e) => e.preventDefault()),
    document.addEventListener(`dblclick`, (e) => e.preventDefault(), {
      passive: !1,
    }));
}
async function Rr() {
  if (Be()) {
    try {
      let { App: e } = await B(
        async () => {
          let { App: e } = await import(`./esm-DM1zYei1.js`);
          return { App: e };
        },
        [],
        import.meta.url,
      );
      (await e.addListener(`backButton`, () => {
        Ir() || e.exitApp();
      }),
        await e.addListener(`pause`, () => {
          (z.suspend(), H.flush());
        }),
        await e.addListener(`resume`, () => z.resume()));
    } catch {}
    try {
      let { SplashScreen: e } = await B(
        async () => {
          let { SplashScreen: e } = await import(`./esm-DiVCx2Za.js`);
          return { SplashScreen: e };
        },
        [],
        import.meta.url,
      );
      await e.hide({ fadeOutDuration: 250 });
    } catch {}
    try {
      __initAds().catch(() => {});
    } catch {}
    try {
      __syncNotifs(
        H.save?.settings?.notifications !== !1,
        H.save?.settings?.lang ?? `en`,
        (H.save?.stats?.wins ?? 0) > 0,
      ).catch(() => {});
    } catch {}
  }
}
function zr() {
  let e = document.getElementById(`boot`);
  e && (e.classList.add(`gone`), setTimeout(() => e.remove(), 400));
}
function Br(e) {
  (console.error(e), zr());
  let t = document.getElementById(`app`);
  t &&
    ((t.textContent = ``),
    t.append(
      U(
        `section`,
        { class: `screen fatal` },
        U(
          `p`,
          { class: `md-typescale-body-large` },
          (() => {
            try {
              ae(
                re(
                  navigator.languages?.length
                    ? navigator.languages
                    : [navigator.language],
                ),
              );
              return E(`error.load`);
            } catch {
              return `Something went wrong while loading.`;
            }
          })(),
        ),
        U(
          `button`,
          {
            class: `m-btn m-btn--m m-btn--filled m-state`,
            attrs: { type: `button` },
            on: { click: () => location.reload() },
          },
          (() => {
            try {
              return E(`common.retry`);
            } catch {
              return `Retry`;
            }
          })(),
        ),
      ),
    ));
}
async function Vr() {
  tn();
  let e =
      typeof matchMedia == `function` &&
      matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    t = {
      lang: re(
        navigator.languages?.length
          ? navigator.languages
          : [navigator.language],
      ),
      reduceMotion: e,
      now: Date.now(),
    };
  ((H.env = t),
    (H.demo = null),
    (H.storage = Zt(Xt())),
    (H.save = Ce(await H.storage.getJSON(de), t)),
    ae(H.save.settings.lang),
    H.applySettings(),
    await Ve(nn(H.save.settings.lang), 1500, void 0));
  let n = new rn(document.getElementById(`app`), () => !H.reduceMotion());
  ((H.router = n),
    n.register(`home`, () => Ar()),
    n.register(`flight`, (e) => kr(e)),
    n.register(`map`, (e) => Fr(e)),
    n.register(`album`, (e) => Er(e)),
    n.register(`daily`, () => rr()),
    n.register(`settings`, () => Dn()),
    n.register(`about`, () => Rn()),
    n.register(`leaderboard`, () => __renderLeaderboard()),
    Lr(),
    n.go(`home`),
    zr(),
    Jt.track(`app_open`, { lang: H.save.settings.lang, native: Be() }),
    H.flush(),
    Rr());
}
Vr().catch(Br);
export {
  Mt as a,
  St as c,
  q as d,
  Ze as f,
  a as g,
  o as h,
  At as i,
  wt as l,
  R as m,
  tr as n,
  Rt as o,
  B as p,
  Kt as r,
  Ft as s,
  nr as t,
  Ct as u,
};
