const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./web-B1xSNwBK.js",
      "./index-BiqEyF2P.js",
      "./index-BhTYCE81.css",
    ]),
) => i.map((i) => d[i]);
import { g as e, p as t } from "./index-BiqEyF2P.js";
var n;
(function (e) {
  ((e.Heavy = `HEAVY`), (e.Medium = `MEDIUM`), (e.Light = `LIGHT`));
})(n || (n = {}));
var r;
(function (e) {
  ((e.Success = `SUCCESS`), (e.Warning = `WARNING`), (e.Error = `ERROR`));
})(r || (r = {}));
var i = e(`Haptics`, {
  web: () =>
    t(
      () => import(`./web-B1xSNwBK.js`).then((e) => new e.HapticsWeb()),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
});
export { i as Haptics, n as ImpactStyle, r as NotificationType };
