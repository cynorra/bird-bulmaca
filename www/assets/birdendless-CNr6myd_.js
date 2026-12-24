import {
  a as e,
  c as t,
  d as n,
  i as r,
  l as i,
  n as a,
  o,
  r as s,
  s as c,
} from "./index-BiqEyF2P.js";
var l = 4294967296;
function u(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
  return d(t);
}
function d(e) {
  let t = e | 0;
  return (
    (t ^= t >>> 16),
    (t = Math.imul(t, 2246822507)),
    (t ^= t >>> 13),
    (t = Math.imul(t, 3266489909)),
    (t ^= t >>> 16),
    t >>> 0
  );
}
function f(...e) {
  let t = 625341585;
  for (let n of e) {
    let e = typeof n == `number` ? n >>> 0 : u(n);
    t = d((t ^ e) + 2654435769);
  }
  return t >>> 0;
}
function p(e) {
  e.s = (e.s + 2654435769) | 0;
  let t = e.s ^ (e.s >>> 16);
  return (
    (t = Math.imul(t, 569420461)),
    (t ^= t >>> 15),
    (t = Math.imul(t, 1935289751)),
    (t ^= t >>> 15),
    t >>> 0
  );
}
function m(e) {
  let t = { s: typeof e == `string` ? u(e) : e >>> 0 },
    n = p(t),
    r = p(t),
    i = p(t),
    a = p(t),
    o = () => {
      let e = (((n + r) | 0) + a) | 0;
      return (
        (a = (a + 1) | 0),
        (n = r ^ (r >>> 9)),
        (r = (i + (i << 3)) | 0),
        (i = (i << 21) | (i >>> 11)),
        (i = (i + e) | 0),
        e >>> 0
      );
    };
  for (let e = 0; e < 12; e++) o();
  let s = () => o() / l;
  return {
    u32: o,
    float: s,
    int(e, t) {
      if (t < e) throw RangeError(`rng.int: max ${t} < min ${e}`);
      return e + Math.floor(s() * (t - e + 1));
    },
    range(e, t) {
      return e + s() * (t - e);
    },
    chance(e) {
      return s() < e;
    },
    pick(e) {
      if (e.length === 0) throw RangeError(`rng.pick: empty array`);
      return e[Math.floor(s() * e.length)];
    },
    shuffle(e) {
      for (let t = e.length - 1; t > 0; t--) {
        let n = Math.floor(s() * (t + 1)),
          r = e[t];
        ((e[t] = e[n]), (e[n] = r));
      }
      return e;
    },
    weighted(e) {
      let t = 0;
      for (let n of e) t += n > 0 ? n : 0;
      if (t <= 0) return Math.floor(s() * e.length);
      let n = s() * t;
      for (let t = 0; t < e.length; t++) {
        let r = e[t] > 0 ? e[t] : 0;
        if (n < r) return t;
        n -= r;
      }
      return e.length - 1;
    },
    fork(e) {
      return m(f(o(), e));
    },
  };
}
var h = [`U`, `R`, `D`, `L`],
  g = {
    U: { dx: 1, dy: 0 },
    D: { dx: 1, dy: 0 },
    L: { dx: 0, dy: 1 },
    R: { dx: 0, dy: 1 },
  },
  _ = {
    deepen: 6,
    overshoot: 30,
    free: 3,
    contact: 0.6,
    uncoverable: 7,
    water: 5,
    wind: 3,
    favor: 1.5,
    kokil: 8,
    jitter: 1.2,
  };
function v(e, t) {
  let n = e.shuffle([...t]),
    r = n.length,
    i = (t, i) => {
      let a = Math.max(1, Math.floor(r * i));
      for (let i = a; i < r; i++) {
        if (n[i].kind !== t) continue;
        let r = e.int(0, a - 1);
        [n[i], n[r]] = [n[r], n[i]];
      }
    };
  return (i(`kak`, 0.6), i(`kokil`, 0.85), n);
}
function y(e, n) {
  let { w: r, h: i } = e,
    a = e.mask ? Uint8Array.from(e.mask) : new Uint8Array(r * i).fill(1),
    o = Uint8Array.from(a),
    s = new Uint8Array(r * i),
    c = new Uint8Array(r * i),
    l = new Uint8Array(r * i),
    u = [],
    d = [],
    f = [],
    p = (e) => {
      for (let t = 0; t < 60; t++) {
        let t = e && r > 2 ? n.int(1, r - 2) : n.int(0, r - 1),
          a = e && i > 2 ? n.int(1, i - 2) : n.int(0, i - 1);
        if (o[a * r + t]) return { x: t, y: a };
      }
      return null;
    };
  for (let t = 0; t < (e.bushes ?? 0); t++) {
    let e = p(!1);
    if (!e) break;
    ((o[e.y * r + e.x] = 0), (s[e.y * r + e.x] = 1), u.push(e));
  }
  for (let t = 0; t < (e.water ?? 0); t++) {
    let e = p(!0);
    if (!e) break;
    ((o[e.y * r + e.x] = 0), (c[e.y * r + e.x] = 1), d.push(e));
  }
  for (let t = 0; t < (e.wind ?? 0); t++) {
    let e = p(!0);
    if (!e) break;
    ((o[e.y * r + e.x] = 0),
      (l[e.y * r + e.x] = 1),
      f.push({ ...e, dir: n.pick(h) }));
  }
  return {
    w: r,
    h: i,
    open: o,
    playable: a,
    bush: s,
    tiles: t({ w: r, h: i, water: d, wind: f }),
    hasTiles: d.length + f.length > 0,
    water: d,
    wind: f,
    bushes: u,
    occ: new Int32Array(r * i).fill(-1),
    pathOwners: Array.from({ length: r * i }, () => []),
    waterSet: c,
    windSet: l,
  };
}
function b(e, t, r, a) {
  let o = [];
  if (!e.hasTiles) {
    let i = n[r];
    for (
      let n = t.x + i.dx, r = t.y + i.dy;
      n >= 0 && r >= 0 && n < e.w && r < e.h;
      n += i.dx, r += i.dy
    )
      o.push(r * e.w + n);
    return o;
  }
  let s = i(e, e.tiles, t, r, a);
  if (s.loops) return null;
  for (let t of s.steps) o.push(t.y * e.w + t.x);
  return o;
}
function x(e, t, n) {
  for (let r of t) if (e.bush[r] || (e.occ[r] >= 0 && !n.has(r))) return !1;
  return !0;
}
function S(e, t) {
  let r = m(t),
    i = y(e, r),
    { w: a, h: o } = i,
    s = [],
    c = new Set(),
    l = new Set(),
    u = e.tries ?? 10,
    d = v(r, e.units),
    f = e.free < d.length * 0.3,
    p = 0,
    S = () => {
      for (let e = 0; e < 40; e++) {
        let e = r.int(0, a - 1),
          t = r.int(0, o - 1);
        if (i.open[t * a + e]) return { x: e, y: t };
      }
      return null;
    },
    C = (e) =>
      e.x >= 0 && e.y >= 0 && e.x < a && e.y < o && i.open[e.y * a + e.x] === 1,
    T = () => (e.favorDir && r.chance(e.favor ?? 0) ? e.favorDir : r.pick(h)),
    E = (e) => {
      if (c.size === 0) return null;
      let t = [...c],
        n = r.pick(t);
      if (e) for (let e of t) s[e].up > s[n].up && (n = e);
      let o = [];
      for (let e of s[n].members) for (let t of e.path) i.open[t] && o.push(t);
      if (o.length === 0) return null;
      let l = r.pick(o);
      return { x: l % a, y: (l - (l % a)) / a };
    },
    D = !1,
    O = !1,
    k = (e) => {
      let t = ((D || O) && r.chance(0.7) ? E(O && r.chance(0.5)) : null) ?? S();
      if (!t) return null;
      let a = (e, t, n) => {
        let a = e === `machranga` ? (r.chance(0.5) ? `L` : `R`) : void 0;
        if (e === `kak`) return { kind: e, cells: [t], dir: `U`, path: [] };
        let o = b(i, t, n, a);
        return o ? { kind: e, cells: [t], dir: n, turn: a, path: o } : null;
      };
      if (e.kind === `bok`) {
        let r = T(),
          a = e.len ?? 2,
          o = n[r],
          s = Array.from({ length: a }, (e, n) => ({
            x: t.x - o.dx * n,
            y: t.y - o.dy * n,
          }));
        if (!s.every(C)) return null;
        let c = b(i, t, r, void 0);
        return c ? [{ kind: `bok`, cells: s, dir: r, path: c }] : null;
      }
      if (e.kind === `shalik`) {
        let a = T(),
          o = e.size ?? 3,
          s = r.chance(0.3) ? { dx: -n[a].dx, dy: -n[a].dy } : g[a],
          c = [];
        if (o === 4 && r.chance(0.4)) {
          let e = g[a],
            r = { dx: -n[a].dx, dy: -n[a].dy };
          c.push(
            t,
            { x: t.x + e.dx, y: t.y + e.dy },
            { x: t.x + r.dx, y: t.y + r.dy },
            { x: t.x + e.dx + r.dx, y: t.y + e.dy + r.dy },
          );
        } else
          for (let e = 0; e < o; e++)
            c.push({ x: t.x + s.dx * e, y: t.y + s.dy * e });
        if (!c.every(C)) return null;
        let l = [];
        for (let e of c) {
          let t = b(i, e, a, void 0);
          if (!t) return null;
          l.push({ kind: `shalik`, cells: [e], dir: a, path: t });
        }
        return l;
      }
      if (e.kind === `tia`) {
        let e = S();
        if (!e || Math.abs(e.x - t.x) + Math.abs(e.y - t.y) < 2) return null;
        let n = a(`tia`, t, T()),
          r = a(`tia`, e, T());
        return n && r ? [n, r] : null;
      }
      let o = a(e.kind, t, T());
      return o ? [o] : null;
    };
  for (let t of d) {
    let m = d.length - s.length,
      g = Math.max(0, ...[...c].map((e) => s[e].up));
    ((D = c.size + 1 > e.free), (O = g < e.depth));
    let v = null,
      y = 0;
    for (let d = 0; d < u * 10 && y < u; d++) {
      let u = k(t);
      if (!u) continue;
      let d = new Set();
      for (let e of u) for (let t of e.cells) d.add(t.y * a + t.x);
      if (!u.every((e) => x(i, e.path, d))) continue;
      y++;
      let p = new Set();
      for (let e of d) for (let t of i.pathOwners[e]) p.add(t);
      let b = 1,
        S = 0;
      for (let e of p) ((b = Math.max(b, s[e].up + 1)), c.has(e) && S++);
      let C = t.kind === `kak`,
        w = c.size - S + +!C,
        T = C ? 0 : b;
      for (let e of c) p.has(e) || (T = Math.max(T, s[e].up));
      let E = 0;
      T > e.depth
        ? (E -= _.overshoot * (T - e.depth))
        : T > g && (E += _.deepen * (m <= e.depth - g + 2 ? 2 : 1));
      let D = m < 6 ? 2 : 1;
      E -= _.free * D * Math.abs(w - e.free);
      let O = 0;
      for (let e of d) {
        let t = e % a,
          r = (e - t) / a;
        for (let e of h) {
          let s = t + n[e].dx,
            c = r + n[e].dy;
          (s < 0 ||
            c < 0 ||
            s >= a ||
            c >= o ||
            !i.playable[c * a + s] ||
            i.occ[c * a + s] >= 0) &&
            O++;
        }
      }
      ((E += (_.contact * O) / d.size),
        !C &&
          f &&
          !u.some((e) => e.path.some((e) => i.open[e] && !d.has(e))) &&
          (E -= _.uncoverable));
      for (let t of u)
        (t.kind === `machranga` &&
          t.path.some((e) => i.waterSet[e]) &&
          (E += _.water),
          i.wind.length && t.path.some((e) => i.windSet[e]) && (E += _.wind),
          e.favorDir && t.dir === e.favorDir && (E += _.favor / u.length));
      for (let e of l) {
        let t = e % a,
          n = (e - t) / a;
        [...d].some(
          (e) => Math.abs((e % a) - t) + Math.abs((e - (e % a)) / a - n) === 1,
        ) && (E += _.kokil);
      }
      ((E += r.float() * _.jitter),
        (!v || E > v.score) && (v = { members: u, score: E }));
    }
    if (!v) continue;
    let b = s.length,
      S = new Set();
    for (let e of v.members) for (let t of e.cells) S.add(t.y * a + t.x);
    let C = new Set();
    for (let e of S) for (let t of i.pathOwners[e]) C.add(t);
    let w = 1;
    for (let e of C) ((w = Math.max(w, s[e].up + 1)), c.delete(e));
    for (let e of S) ((i.occ[e] = b), (i.open[e] = 0));
    for (let e of v.members) for (let t of e.path) i.pathOwners[t].push(b);
    (s.push({ spec: t, members: v.members, up: w, blocks: [...C], index: p }),
      (p += v.members.length),
      t.kind !== `kak` && c.add(b));
    for (let e of [...l]) {
      let t = e % a,
        n = (e - t) / a;
      [...S].some(
        (e) => Math.abs((e % a) - t) + Math.abs((e - (e % a)) / a - n) === 1,
      ) && l.delete(e);
    }
    if (t.kind === `kokil`) {
      let e = v.members[0].cells[0];
      l.add(e.y * a + e.x);
    }
  }
  for (let e of [...l]) {
    let t = e % a,
      o = (e - t) / a,
      l = !1;
    for (let e of r.shuffle([...h])) {
      let u = { x: t + n[e].dx, y: o + n[e].dy };
      if (C(u)) {
        for (let e of r.shuffle([...h])) {
          let t = b(i, u, e, void 0);
          if (!t || !x(i, t, new Set([u.y * a + u.x]))) continue;
          let n = s.length,
            r = u.y * a + u.x,
            o = new Set(i.pathOwners[r]),
            d = 1;
          for (let e of o) ((d = Math.max(d, s[e].up + 1)), c.delete(e));
          ((i.occ[r] = n), (i.open[r] = 0));
          for (let e of t) i.pathOwners[e].push(n);
          (s.push({
            spec: { kind: `doyel` },
            members: [{ kind: `doyel`, cells: [u], dir: e, path: t }],
            up: d,
            blocks: [...o],
            index: p,
          }),
            p++,
            c.add(n),
            (l = !0));
          break;
        }
        if (l) break;
      }
    }
    if (!l) {
      let t = s[i.occ[e]];
      ((t.spec = { kind: `doyel` }), (t.members[0].kind = `doyel`));
    }
  }
  if (s.length === 0) return null;
  let A = [],
    j = 0;
  for (let e of s) {
    let t =
      e.members.length > 1 || e.spec.kind === `shalik` || e.spec.kind === `tia`
        ? ++j
        : void 0;
    for (let n of e.members) {
      let i = {
        id: A.length + 1,
        kind: n.kind,
        cells: n.cells.map((e) => ({ ...e })),
        dir: n.dir,
      };
      if (
        (n.turn && (i.turn = n.turn),
        t !== void 0 && (i.group = t),
        n.kind === `kak`)
      ) {
        let t = p - e.index - 1;
        if (t < 1) return null;
        let n = Math.min(9, t);
        i.count = r.int(Math.max(1, Math.floor(n / 2)), n);
      }
      A.push(i);
    }
  }
  let M = [];
  for (let e = 0; e < o; e++)
    for (let t = 0; t < a; t++) i.playable[e * a + t] || M.push({ x: t, y: e });
  let N = {
    v: 1,
    id: e.id ?? `gen-${t >>> 0}`,
    w: a,
    h: o,
    birds: A,
    hearts: 3,
  };
  (M.length && (N.voids = M),
    i.bushes.length && (N.bushes = i.bushes),
    i.water.length && (N.water = i.water),
    i.wind.length && (N.wind = i.wind));
  let P = Math.max(0, ...[...c].map((e) => s[e].up));
  return (
    w(N, e, r),
    {
      level: N,
      stats: {
        placed: p,
        wanted: e.units.reduce(
          (e, t) =>
            e +
            (t.kind === `shalik` ? (t.size ?? 3) : t.kind === `tia` ? 2 : 1),
          0,
        ),
        estDepth: P,
        estFree: c.size,
      },
    }
  );
}
function C(e, t) {
  return S(e, t)?.level ?? null;
}
function w(t, n, r) {
  let i = s(t);
  if (!i.solvable || i.freeAtStart <= n.free) return;
  let a = new Map(t.birds.map((e) => [e.id, e])),
    c = { U: `D`, D: `U`, L: `R`, R: `L` },
    l = Math.max(n.depth + 1, i.depth);
  for (let u = 0; u < 4 && i.freeAtStart > n.free; u++) {
    let u = r.shuffle(o(e(t)));
    for (let e of u) {
      if (i.freeAtStart <= n.free) break;
      let o = a.get(e);
      if (o.kind === `kak` || o.kind === `kokil`) continue;
      let u =
          o.group === void 0 ? [o] : t.birds.filter((e) => e.group === o.group),
        d = o.kind === `tia` ? [r.pick(u)] : u,
        f =
          o.kind === `bok`
            ? [c[o.dir]]
            : r.shuffle(h.filter((e) => e !== d[0].dir)),
        p = d.map((e) => ({ m: e, dir: e.dir, cells: e.cells }));
      for (let e of f) {
        for (let t of d)
          ((t.dir = e), t.kind === `bok` && (t.cells = [...t.cells].reverse()));
        let n = s(t);
        if (n.solvable && n.depth <= l && n.freeAtStart < i.freeAtStart) {
          i = n;
          break;
        }
        for (let e of p) ((e.m.dir = e.dir), (e.m.cells = e.cells));
      }
    }
  }
}
var T = { depth: 1, invFree: 2, trap: 0.3, perBird: 1 / 30 };
function E(t) {
  let n = s(t);
  if (!n.solvable) return null;
  let r = e(t),
    i = new Set(),
    a = 0,
    o = 0;
  for (let e of [...t.birds].sort((e, t) => e.id - t.id)) {
    if (i.has(e.id)) continue;
    let n = c(r, e.id);
    for (let e of n) i.add(e);
    if ((a++, e.kind === `kak` || e.kind === `kokil`)) continue;
    let s = new Set(n),
      l = new Set();
    for (let e of n)
      for (let n of r.paths.get(e)?.steps ?? []) {
        let i = r.occ[n.y * t.w + n.x];
        i === -2
          ? l.add(-1 - (n.y * t.w + n.x))
          : i >= 0 && i !== e && !s.has(i) && l.add(i);
      }
    l.size === 1 && o++;
  }
  let l =
      n.freePerRound.reduce((e, t) => e + t, 0) /
      Math.max(1, n.freePerRound.length),
    u =
      n.depth * T.depth +
      T.invFree / l +
      o * T.trap +
      t.birds.length * T.perBird,
    d = { U: 0, R: 0, D: 0, L: 0 },
    f = {};
  for (let e of t.birds)
    ((f[e.kind] = (f[e.kind] ?? 0) + 1), e.kind !== `kak` && d[e.dir]++);
  let p = `U`;
  for (let e of [`R`, `D`, `L`]) d[e] > d[p] && (p = e);
  return {
    birds: t.birds.length,
    units: a,
    depth: n.depth,
    freeAtStart: n.freeAtStart,
    freePerRound: n.freePerRound,
    avgFree: l,
    traps: o,
    minTaps: n.minTaps,
    score: Math.round(u * 100) / 100,
    dominant: p,
    kinds: f,
  };
}
var D = {
    mango: [
      `...######...`,
      `.##########.`,
      `############`,
      `############`,
      `############`,
      `############`,
      `.##########.`,
      `..########..`,
      `....####....`,
      `.....##.....`,
      `.....##.....`,
      `...######...`,
    ],
    jackfruit: [
      `....####....`,
      `..########..`,
      `.##########.`,
      `.##########.`,
      `############`,
      `############`,
      `.##########.`,
      `..########..`,
      `....####....`,
      `...######...`,
      `....####....`,
      `...######...`,
      `....####....`,
    ],
    wire: [
      `############`,
      `.#........#.`,
      `############`,
      `.#........#.`,
      `.#........#.`,
      `############`,
      `.#........#.`,
      `############`,
      `.#........#.`,
      `.#........#.`,
      `############`,
    ],
    bamboo: [
      `#.#.#.#.#.#`,
      `###########`,
      `#.#.#.#.#.#`,
      `#.#.#.#.#.#`,
      `###########`,
      `#.#.#.#.#.#`,
      `#.#.#.#.#.#`,
      `###########`,
      `#.#.#.#.#.#`,
      `#.#.#.#.#.#`,
      `###########`,
    ],
    boat: [
      `.......#......`,
      `.......##.....`,
      `.......###....`,
      `.......####...`,
      `.......#####..`,
      `.......#......`,
      `##############`,
      `.############.`,
      `..##########..`,
      `...########...`,
    ],
    pond: [
      `...######...`,
      `.##########.`,
      `############`,
      `###.########`,
      `############`,
      `########.###`,
      `############`,
      `.###.######.`,
      `..########..`,
      `....####....`,
    ],
    roof: [
      `.....##.....`,
      `....####....`,
      `...######...`,
      `..########..`,
      `.##########.`,
      `############`,
      `..########..`,
      `..##....##..`,
      `..##....##..`,
      `..########..`,
      `..########..`,
    ],
    paddy: [
      `#####.######`,
      `#####.######`,
      `#####.######`,
      `............`,
      `######.#####`,
      `######.#####`,
      `######.#####`,
      `............`,
      `###.########`,
      `###.########`,
      `###.########`,
      `###.########`,
    ],
    shapla: [
      `.....##.....`,
      `..#..##..#..`,
      `.###.##.###.`,
      `..########..`,
      `.##########.`,
      `############`,
      `############`,
      `.##########.`,
      `..########..`,
      `.###.##.###.`,
      `..#..##..#..`,
      `.....##.....`,
    ],
    map: [
      `..####.....`,
      `.#######...`,
      `.########..`,
      `##########.`,
      `.#########.`,
      `..#########`,
      `..#########`,
      `...########`,
      `..########.`,
      `..#######.#`,
      `...#####..#`,
      `....###...#`,
      `.....#....#`,
      `..........#`,
    ],
    rickshaw: [
      `##...##...##`,
      `###.####.###`,
      `.##########.`,
      `..########..`,
      `.###.##.###.`,
      `####....####`,
      `####....####`,
      `.###.##.###.`,
      `..########..`,
      `.##########.`,
      `###.####.###`,
      `##...##...##`,
    ],
    kantha: [
      `.....#.....`,
      `....###....`,
      `...##.##...`,
      `..##.#.##..`,
      `.##.###.##.`,
      `##.##.##.##`,
      `.##.###.##.`,
      `..##.#.##..`,
      `...##.##...`,
      `....###....`,
      `.....#.....`,
    ],
  },
  O = [
    `mango`,
    `jackfruit`,
    `wire`,
    `bamboo`,
    `boat`,
    `pond`,
    `roof`,
    `paddy`,
    `shapla`,
    `map`,
    `rickshaw`,
    `kantha`,
  ],
  k = new Set([`mango`, `jackfruit`, `boat`, `roof`, `map`]),
  A = O.flatMap((e) =>
    (k.has(e) ? [``, `m`] : [``, `m`, `r90`, `r270`]).map((t) => ({
      base: e,
      turn: t,
      name: t ? `${e}-${t}` : e,
    })),
  );
function j(e) {
  let t = D[e.base].map((e) => [...e].map((e) => e === `#`)),
    n = t.length,
    r = t[0].length;
  if (e.turn === ``) return t;
  if (e.turn === `m`) return t.map((e) => [...e].reverse());
  let i = [];
  for (let a = 0; a < r; a++) {
    let o = [];
    for (let i = 0; i < n; i++)
      o.push(e.turn === `r90` ? t[n - 1 - i][a] : t[i][r - 1 - a]);
    i.push(o);
  }
  return i;
}
function M(e) {
  let t = j(e);
  return { w: t[0].length, h: t.length };
}
function N(e, t, n) {
  let r = j(e),
    i = r.length,
    a = r[0].length,
    o = new Uint8Array(t * n);
  for (let e = 0; e < n; e++) {
    let s = Math.floor(((2 * e + 1) * i) / (2 * n));
    for (let n = 0; n < t; n++) {
      let i = Math.floor(((2 * n + 1) * a) / (2 * t));
      o[e * t + n] = +!!r[s][i];
    }
  }
  return o;
}
function P(e) {
  let t = 0;
  for (let n of e) t += n;
  return t;
}
function F(e, t, n = 1) {
  let r = M(e),
    i = null,
    a = null;
  for (let n = 3; n <= 16; n++) {
    let o = Math.floor((2 * n * r.h + r.w) / (2 * r.w));
    for (let r of [
      o - 1,
      o,
      o + 1,
      Math.floor((o * 115) / 100),
      Math.floor((o * 130) / 100),
    ]) {
      if (r < 4 || r > 24) continue;
      let o = N(e, n, r),
        s = P(o);
      ((!a || s > a.n) && (a = { w: n, h: r, mask: o, n: s }),
        s < t ||
          ((!i || n * r < i.w * i.h || (n * r === i.w * i.h && n < i.w)) &&
            (i = { w: n, h: r, mask: o })));
    }
  }
  return !i && n < 1 && a && a.n * 100 >= t * Math.round(n * 100)
    ? { w: a.w, h: a.h, mask: a.mask }
    : i;
}
var I = [
    `doyel`,
    `bok`,
    `shalik`,
    `kak`,
    `pecha`,
    `machranga`,
    `tia`,
    `kokil`,
    `bulbul`,
    `finale`,
  ],
  L = [
    {
      slot: 1,
      tag: `intro`,
      birds: [4, 8],
      depth: [2, 2],
      free: [0, 0],
      share: 0,
      older: `none`,
      hard: !1,
    },
    {
      slot: 2,
      tag: `teach`,
      birds: [8, 12],
      depth: [3, 3],
      free: [0, 0],
      share: 0.3,
      older: `none`,
      hard: !1,
    },
    {
      slot: 3,
      tag: `practice`,
      birds: [12, 20],
      depth: [3, 4],
      free: [4, 6],
      share: 0.3,
      older: `none`,
      hard: !1,
    },
    {
      slot: 4,
      tag: `twist`,
      birds: [15, 25],
      depth: [4, 4],
      free: [3, 3],
      share: 0.3,
      older: `none`,
      hard: !1,
    },
    {
      slot: 5,
      tag: `breather`,
      birds: [10, 15],
      depth: [2, 3],
      free: [0, 0],
      share: 0.2,
      older: `none`,
      hard: !1,
    },
    {
      slot: 6,
      tag: `spike`,
      birds: [25, 40],
      depth: [5, 6],
      free: [1, 2],
      share: 0.3,
      older: `none`,
      hard: !0,
    },
    {
      slot: 7,
      tag: `breather`,
      birds: [12, 18],
      depth: [3, 3],
      free: [0, 0],
      share: 0.2,
      older: `none`,
      hard: !1,
    },
    {
      slot: 8,
      tag: `combo`,
      birds: [20, 30],
      depth: [4, 5],
      free: [2, 3],
      share: 0.25,
      older: `one`,
      hard: !0,
    },
    {
      slot: 9,
      tag: `big`,
      birds: [35, 60],
      depth: [5, 5],
      free: [3, 3],
      share: 0.25,
      older: `two`,
      hard: !0,
    },
    {
      slot: 10,
      tag: `trick`,
      birds: [20, 30],
      depth: [5, 6],
      free: [1, 1],
      share: 0.25,
      older: `none`,
      hard: !0,
    },
    {
      slot: 11,
      tag: `breather`,
      birds: [15, 20],
      depth: [3, 3],
      free: [0, 0],
      share: 0.2,
      older: `none`,
      hard: !1,
    },
    {
      slot: 12,
      tag: `boss`,
      birds: [50, 90],
      depth: [6, 8],
      free: [1, 2],
      share: 0.3,
      older: `all`,
      hard: !0,
    },
  ],
  R = [`morning`, `noon`, `rainy`, `sunset`, `night`];
function z(e, t) {
  return Math.round((e * (100 + 15 * (t - 1))) / 100);
}
function B(e, t) {
  let n = L[t - 1],
    r = [z(n.birds[0], e), z(n.birds[1], e)],
    i = Math.floor(((e - 1) * (n.hard ? 4 : 2)) / 10),
    a = [n.depth[0] + i, n.depth[1] + i];
  return {
    chapter: e,
    slot: t,
    tag: n.tag,
    birds: r,
    birdTarget: Math.round((r[0] + r[1]) / 2),
    depth: Math.round((a[0] + a[1]) / 2),
    depthRange: a,
    free: n.free[1] === 0 ? `many` : n.free,
  };
}
function V(e, t) {
  return e.free === `many`
    ? Math.max(2, Math.round(t * 0.4))
    : Math.round((e.free[0] + e.free[1]) / 2);
}
function H(e) {
  let t = [];
  for (let n = 2; n < Math.min(e, 9); n++) t.push(I[n - 1]);
  return t;
}
function U(e, t, n) {
  let r = [];
  if (t <= 0) return r;
  if (e === `shalik`) {
    let i = Math.max(2, t);
    for (; i >= 2;) {
      let t = i <= 4 ? i : n.int(2, Math.min(4, i - 2));
      (r.push({ kind: e, size: t }), (i -= t));
    }
    return r;
  }
  if (e === `tia`) {
    for (let n = 0; n < Math.max(1, Math.round(t / 2)); n++)
      r.push({ kind: e });
    return r;
  }
  for (let i = 0; i < t; i++)
    r.push(e === `bok` ? { kind: e, len: n.chance(0.6) ? 2 : 3 } : { kind: e });
  return r;
}
function W(e) {
  return e.reduce(
    (e, t) =>
      e + (t.kind === `shalik` ? (t.size ?? 3) : t.kind === `tia` ? 2 : 1),
    0,
  );
}
function G(e, t, n, r) {
  let i = L[t - 1],
    a = I[e - 1],
    o = e === 9 ? `bulbul` : `doyel`,
    s = [],
    c = 0,
    l = 0,
    u = (e, t) => s.push(...U(e, t, r));
  if (a === `finale`) {
    for (let e of [
      `bok`,
      `shalik`,
      `kak`,
      `pecha`,
      `machranga`,
      `tia`,
      `kokil`,
    ]) {
      let t = i.tag === `intro` ? 0 : i.tag === `breather` ? 0.05 : 0.08;
      u(e, Math.max(i.tag === `intro` ? 0 : 1, Math.round(n * t)));
    }
    (i.tag === `intro` && u(`shalik`, 3),
      (c = Math.max(1, Math.round(n / 25))),
      (l = i.tag === `intro` ? 1 : Math.max(1, Math.round(n / 25))));
  } else if (
    a !== `doyel` &&
    a !== `bulbul` &&
    (i.tag === `intro`
      ? u(a, a === `shalik` ? 3 : a === `tia` ? 2 : 1)
      : u(
          a,
          Math.max(
            a === `shalik` || a === `tia` ? 2 : 1,
            Math.round(n * i.share),
          ),
        ),
    a === `machranga`)
  ) {
    let e = s.filter((e) => e.kind === `machranga`).length;
    c = Math.max(1, Math.round(e * 0.7));
  }
  if (
    (a === `bulbul` &&
      (l = i.tag === `intro` ? 1 : Math.max(2, Math.round(n / 10))),
    a !== `finale` && i.tag !== `intro` && i.older !== `none`)
  ) {
    let t = H(e),
      r = i.older === `all` ? t : i.older === `two` ? t.slice(-2) : t.slice(-1),
      a = i.older === `all` ? 0.05 : 0.1;
    for (let e of r) u(e, Math.max(1, Math.round(n * a)));
    r.includes(`machranga`) && (c = Math.max(c, 1));
  }
  let d = n - W(s);
  for (let e = 0; e < d; e++) s.push({ kind: o });
  let f = i.tag === `intro` ? 0 : r.int(0, n > 20 ? 2 : 1);
  return { units: s, water: c, wind: l, bushes: f };
}
var K = `e1.0`,
  q = [4, 8, 5, 10, 9, 6, 3],
  J = [5, 3, 7, 4, 11, 8, 2, 9],
  Y = {
    intro: 0.35,
    teach: 0.5,
    practice: 0.5,
    breather: 0.45,
    big: 0.66,
    boss: 0.7,
  },
  X = [`U`, `R`, `D`, `L`],
  ee = 40,
  te = 4;
function Z(e) {
  return Math.max(1, Math.min(10, Math.floor(Number.isFinite(e) ? e : 1)));
}
function Q(e, t) {
  let n = [];
  for (let e = 1; e <= t; e++) n.push(e);
  return e.weighted(n) + 1;
}
var ne = (e, t, n) => (e < t ? t - e : e > n ? e - n : 0);
function $(e) {
  let t = B(e.chapter, e.slot),
    n = null,
    i = 0;
  for (let a = 0; a < ee && i < te; a++) {
    let o = m(f(e.seed, a)),
      s = O[o.int(0, O.length - 1)],
      c = o.pick(A.filter((e) => e.base === s)),
      l = Math.max(4, Math.round(t.birds[0] * e.scale)),
      u = Math.max(l, Math.round(t.birds[1] * e.scale)),
      d = o.int(l, u),
      p = G(e.chapter, e.slot, d, o),
      h = p.units.reduce(
        (e, t) =>
          e +
          (t.kind === `bok`
            ? (t.len ?? 2)
            : t.kind === `shalik`
              ? (t.size ?? 3)
              : t.kind === `tia`
                ? 2
                : 1),
        0,
      ),
      g = t.tag === `big` || t.tag === `boss`,
      _ = F(
        c,
        Math.ceil(h / (Y[t.tag] ?? 0.6)) + p.water + p.wind + p.bushes,
        g ? 0.8 : 1,
      );
    if (!_) continue;
    let v = C(
      {
        w: _.w,
        h: _.h,
        mask: _.mask,
        units: p.units,
        water: p.water,
        wind: p.wind,
        bushes: p.bushes,
        depth: t.depth,
        free: V(t, p.units.length),
        favorDir: o.pick(X),
        favor: 0.3,
        id: e.id,
      },
      f(e.seed, `gen`, a),
    );
    if (!v || r(v).length) continue;
    let y = E(v);
    if (!y) continue;
    (i++,
      (v.tag = e.tag),
      (v.shape = c.name),
      (v.scene = s),
      (v.time = R[o.int(0, R.length - 1)]),
      (v.diff = y.score));
    let b =
      ne(y.depth, t.depthRange[0], t.depthRange[1]) +
      Math.abs(y.birds - (l + u) / 2) / Math.max(3, 0.15 * u);
    (!n || b < n.distance) && (n = { level: v, distance: b });
  }
  if (!n) throw Error(`endless board ${e.id}: no candidate passed`);
  return n.level;
}
function re(e, t) {
  let n = Z(t),
    r = q[a(e)],
    i = f(`pakhi-daily`, K, e, n),
    o = Q(m(f(i, `chapter`)), n);
  return $({
    id: `daily-${e}`,
    chapter: o,
    slot: r,
    seed: i,
    scale: 1,
    tag: r === 6 ? `spike` : B(o, r).tag,
  });
}
function ie(e, t) {
  let n = Z(t),
    r = Math.max(0, Math.floor(e)),
    i = J[r % J.length],
    a = f(`pakhi-sky`, K, r, n),
    o = Q(m(f(a, `chapter`)), n),
    s = 0.75 + 0.25 * Math.min(1, r / 40);
  return $({
    id: `sky-${r + 1}`,
    chapter: o,
    slot: i,
    seed: a,
    scale: s,
    tag: B(o, i).tag === `big` ? `big` : `breather`,
  });
}
export { re as dailyBirdLevel, ie as skyBirdLevel };
