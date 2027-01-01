"""Captures real game screens from www/ and renders the 1080x1920 Play screenshots.

Run: python scripts/store-listing/screenshots.py   (needs: pip install playwright; playwright install chromium)
"""
import base64, functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "docs" / "store-screenshots"
SAVE_KEY = "CapacitorStorage.game.save"
ALBUM = '.mode-card:has-text("Bird album")'
MAP = '.mode-card:has-text("River map")'

# file, levels already won, element to open, keep the dialog?, colour, badge, headline, subtitle, chips
SHOTS = [
    ("01_clear_the_sky", 13, ".btn-play", False, "#1f8f77", "3D LOGIC PUZZLE", "TAP THE BIRDS<br>CLEAR THE SKY",
     "A bird flies off when its way ahead is clear.", ["120 Levels", "3D Boards"]),
    ("02_new_rules", 40, ".btn-play", False, "#2b7fa8", "THINK AHEAD", "NEW BIRDS<br>NEW RULES",
     "Chapters bring birds with tricks of their own.", ["10 Chapters", "Plan Your Moves"]),
    ("03_day_and_night", 64, ".btn-play", False, "#3b3f8f", "NEW PLACES", "PLAY BY DAY<br>AND BY NIGHT",
     "Boards change with the journey down the river.", ["Relaxing", "Offline Play"]),
    ("04_river_route", 23, MAP, False, "#2f7d4f", "THE JOURNEY", "FOLLOW<br>THE RIVER",
     "Win up to three stars on every level.", ["River Map", "Boss Levels"]),
    ("05_bird_album", 86, ALBUM, False, "#8a5a2b", "COLLECT", "FILL YOUR<br>BIRD ALBUM",
     "Beat boss levels to win new bird cards.", ["10 Cards", "Bird Calls"]),
    ("06_daily_rewards", 23, None, True, "#a0621c", "EVERY DAY", "DAILY<br>REWARDS",
     "Come back each day for coins and hints.", ["7-Day Streak", "Daily Puzzle"]),
    ("07_daily_quests", 23, '[aria-label="Daily quests"]', False, "#6b4a9c", "DAILY GOALS", "COMPLETE<br>QUESTS",
     "Win levels to earn extra coins and hints.", ["Coins", "Hints"]),
]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def launch(p):
    return p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])


def capture(url, won, selector, keep_dialog):
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={"width": 412, "height": 800}, device_scale_factor=2.625, locale="en-US")
        page.goto(url)
        page.wait_for_timeout(3000)
        save = json.loads(page.evaluate(f"localStorage.getItem('{SAVE_KEY}')"))
        stars = [2 if i % 5 == 3 else 3 for i in range(won)]
        save["progress"] = {"unlocked": won + 1, "stars": stars}
        save["birds"].update({"unlocked": won + 1, "stars": stars})
        save["wallet"] = {"coins": 340, "hints": 5}
        save["stats"].update({"wins": won})
        save["settings"]["notifications"] = False
        yesterday = page.evaluate("new Date(Date.now() - 864e5).toLocaleDateString('sv')")
        save["loginStreak"] = {"streak": 3, "lastClaimDate": yesterday, "totalClaims": 3}
        page.add_init_script("if (!sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem(%s, %s) }"
                             % (json.dumps(SAVE_KEY), json.dumps(json.dumps(save))))
        page.reload()
        page.wait_for_timeout(5000)
        if not keep_dialog and page.locator(".dlg-x").count():
            page.locator(".dlg-x").first.click()
            page.wait_for_timeout(800)
        if selector:
            page.locator(selector).first.click(timeout=5000)
        page.wait_for_timeout(3000)
        image = page.screenshot()
        browser.close()
        return image


def poster(image, colour, badge, headline, subtitle, chips):
    font = base64.b64encode((ROOT / "www/fonts/Baloo2-800ExtraBold.woff2").read_bytes()).decode()
    shot = base64.b64encode(image).decode()
    chip_html = "".join(f"<span>{c}</span>" for c in chips)
    return f"""<!doctype html><style>
@font-face{{font-family:B;src:url(data:font/woff2;base64,{font})}}
body{{margin:0;width:1080px;height:1920px;overflow:hidden;font-family:B,sans-serif;color:#fff;text-align:center;
background:radial-gradient(circle at 80% 12%,rgba(255,255,255,.28),transparent 45%),linear-gradient(170deg,{colour},#0c2027)}}
.badge{{display:inline-block;margin-top:58px;padding:6px 30px;border-radius:40px;background:rgba(255,255,255,.18);font-size:28px;letter-spacing:3px}}
h1{{margin:18px 0 0;font-size:90px;line-height:1.02}}
p{{margin:14px 0 0;font-size:35px;opacity:.93}}
.chips{{margin-top:20px}}
.chips span{{display:inline-block;margin:0 9px;padding:6px 28px;border-radius:18px;background:rgba(255,255,255,.16);font-size:29px}}
.phone{{position:absolute;left:180px;top:508px;width:690px;padding:15px;border-radius:64px;background:#17202b;box-shadow:0 30px 80px rgba(0,0,0,.45)}}
.phone img{{display:block;width:690px;border-radius:50px}}
</style><div class=badge>{badge}</div><h1>{headline}</h1><p>{subtitle}</p><div class=chips>{chip_html}</div>
<div class=phone><img src="data:image/png;base64,{shot}"></div>"""


def main():
    handler = functools.partial(Quiet, directory=str(ROOT / "www"))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    for name, won, selector, keep_dialog, *design in SHOTS:
        if (OUT / f"{name}.png").exists():
            continue
        for attempt in range(3):  # software WebGL occasionally crashes the page
            try:
                image = capture(url, won, selector, keep_dialog)
                break
            except Exception as error:
                print(name, "retry:", str(error).splitlines()[0])
                if attempt == 2:
                    raise
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": 1080, "height": 1920})
            page.set_content(poster(image, *design))
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT / f"{name}.png"))
            browser.close()
        print("ok", name)


if __name__ == "__main__":
    main()
