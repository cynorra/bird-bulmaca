const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./web-B8gC4JcA.js",
      "./index-BiqEyF2P.js",
      "./index-BhTYCE81.css",
    ]),
) => i.map((i) => d[i]);
import { g as e, p as t } from "./index-BiqEyF2P.js";
var n = e(`Preferences`, {
  web: () =>
    t(
      () => import(`./web-B8gC4JcA.js`).then((e) => new e.PreferencesWeb()),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
});
export { n as Preferences };
