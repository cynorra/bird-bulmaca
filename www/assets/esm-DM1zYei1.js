const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./web-BZh9-w1P.js",
      "./index-BiqEyF2P.js",
      "./index-BhTYCE81.css",
    ]),
) => i.map((i) => d[i]);
import { g as e, p as t } from "./index-BiqEyF2P.js";
var n = e(`App`, {
  web: () =>
    t(
      () => import(`./web-BZh9-w1P.js`).then((e) => new e.AppWeb()),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
});
export { n as App };
