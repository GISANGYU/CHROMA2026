"""CHROMA 측정: 타이머 생성 수, 남은 interval, 콘솔 오류, 연도 탭 푸터 버그, 필터 범위, 복사 색.
usage: python -I measure.py <site_root> <out_dir>
"""
import json, sys, mimetypes, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(sys.argv[1]).resolve()
OUT = pathlib.Path(sys.argv[2]).resolve()
OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://chroma.local/"

INIT = r"""
(() => {
  const T = { timeouts: 0, intervals: 0, live: new Set(), copied: [] };
  window.__T = T;
  const si = window.setInterval, ci = window.clearInterval, st = window.setTimeout;
  window.setInterval = function (f, ms, ...a) { const id = si.call(window, f, ms, ...a); T.intervals++; T.live.add(id); return id; };
  window.clearInterval = function (id) { T.live.delete(id); return ci.call(window, id); };
  window.setTimeout = function (...a) { T.timeouts++; return st.apply(window, a); };
  const ex = document.execCommand.bind(document);
  document.execCommand = function (cmd, ...a) { if (cmd === 'copy') T.copied.push(document.activeElement && document.activeElement.value); return ex(cmd, ...a); };
  if (navigator.clipboard) { navigator.clipboard.writeText = (t) => { T.copied.push(t); return Promise.resolve(); }; }
})();
"""

def stats(page):
    return page.evaluate("({timeouts: __T.timeouts, intervals: __T.intervals, live: __T.live.size})")

def route(r):
    url = r.request.url
    if not url.startswith(BASE):
        return r.continue_()
    rel = url[len(BASE):].split("?")[0].split("#")[0] or "index.html"
    from urllib.parse import unquote
    p = ROOT / unquote(rel)
    if not p.is_file():
        return r.fulfill(status=404, body="")
    ct = mimetypes.guess_type(str(p))[0] or "application/octet-stream"
    r.fulfill(status=200, body=p.read_bytes(), headers={"content-type": ct})

def wheel_through(page, steps, dy):
    for _ in range(steps):
        page.mouse.move(960, 540)
        page.mouse.wheel(0, dy)
        page.wait_for_timeout(1300)

result = {}
with sync_playwright() as pw:
    br = pw.chromium.launch(channel="chrome", args=["--autoplay-policy=no-user-gesture-required"])
    ctx = br.new_context(viewport={"width": 1920, "height": 1080})
    ctx.route("**/*", route)
    ctx.add_init_script(INIT)

    for name in ["index", "thisyear", "recommend", "brand"]:
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e, errors=errors: errors.append(str(e).split("\n")[0]))
        page.goto(BASE + name + ".html", wait_until="load")
        page.wait_for_timeout(6000)
        s0 = stats(page)
        wheel_through(page, 7, 120)
        wheel_through(page, 7, -120)
        page.wait_for_timeout(1500)
        s1 = stats(page)
        page.wait_for_timeout(3000)
        s2 = stats(page)
        r = {"after_load": s0, "after_scroll_round_trip": s1, "live_intervals_3s_later": s2["live"],
             "page_errors": len(errors), "error_samples": sorted(set(errors))[:3]}

        if name == "index":
            # 연도 탭 → 푸터 버그
            foot = "#footer ul.right"
            r["footer_before"] = page.eval_on_selector_all(foot + " p", "els => els.slice(0,4).map(e => e.textContent.trim())")
            r["footer_links_before"] = page.eval_on_selector_all(foot + " a", "els => els.length")
            page.evaluate("document.querySelectorAll('#con1 .inner a')[1].click()")
            page.wait_for_timeout(800)
            r["con1_h2"] = page.eval_on_selector("#con1 .right h2", "e => e.textContent")
            r["footer_after"] = page.eval_on_selector_all(foot + " p", "els => els.slice(0,4).map(e => e.textContent.trim())")
            r["footer_links_after"] = page.eval_on_selector_all(foot + " a", "els => els.length")
            page.evaluate("window.scrollTo(0, document.querySelector('#footer').offsetTop)")
            page.wait_for_timeout(1200)
            page.screenshot(path=str(OUT / "index_footer_after_tab.png"))
            # 추천 보드 count 공유
            page.evaluate("document.querySelector('#con2 .up').click()")
            page.wait_for_timeout(900)
            board1 = page.eval_on_selector(".color_board h3", "e => e.textContent")
            page.evaluate("document.querySelector('.pop_btn').click()")
            page.wait_for_timeout(300)
            pop_open = page.eval_on_selector(".pop", "e => e.classList.contains('on')")
            r["board_after_up"] = board1
            r["pop_opens_after_up"] = pop_open
            # MORE 버튼 색 순환
            r["random_color_len"] = page.evaluate("typeof randomColor")

        if name == "thisyear":
            names = page.eval_on_selector_all(".white_con", "els => els.map(e => (e.querySelector('h3')||{}).textContent)")
            r["card_brands"] = {n: names.count(n) for n in set(names)}
            page.evaluate("document.querySelector('.buttonS .circle').click()")
            page.wait_for_timeout(1200)
            hidden = page.eval_on_selector_all(".white_con", "els => els.map((e,i)=>[i,(e.querySelector('h3')||{}).textContent, getComputedStyle(e.parentElement).display])")
            r["hidden_after_S_off"] = [h for h in hidden if h[2] == "none"]
            page.evaluate("document.querySelector('.buttonS .circle').click()")
            page.wait_for_timeout(1200)
            # 복사 색 vs 견본색
            page.evaluate("window.scrollTo(0, document.querySelector('#con1').offsetTop)")
            rows = []
            for i in [0, 1, 4]:
                page.evaluate(f"document.querySelectorAll('.white_con > .color_box')[{i}].click()")
                page.wait_for_timeout(100)
                sw = page.evaluate(f"getComputedStyle(document.querySelectorAll('.white_con > .color_box')[{i}]).backgroundColor")
                rows.append({"card": i, "swatch": sw, "copied": page.evaluate("__T.copied[__T.copied.length-1]")})
            r["copy_check"] = rows
            r["goo_ids"] = page.evaluate("document.querySelectorAll('#goo').length")
        result[name] = r
        page.close()
    br.close()

(OUT / "result.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(result, ensure_ascii=False, indent=2))
