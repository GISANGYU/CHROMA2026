"""INDEX 첫 방문 전송량: 캐시 없는 새 컨텍스트로 배포 주소를 열고 networkidle + 3초까지 받은 응답 본문 크기를 더한다.
usage: python transfer.py out.json"""
import sys, json, time
from playwright.sync_api import sync_playwright
out = {}
with sync_playwright() as pw:
    br = pw.chromium.launch(channel="chrome", args=["--autoplay-policy=no-user-gesture-required"])
    for site in ["CHROMA", "CHROMA2026"]:
        ctx = br.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
        rows = []
        pg.on("requestfinished", lambda r: rows.append({"url": r.url, "type": r.resource_type, "bytes": (r.sizes() or {}).get("responseBodySize", 0)}))
        pg.goto(f"https://gisangyu.github.io/{site}/index.html", wait_until="networkidle", timeout=180000)
        pg.wait_for_timeout(3000)
        out[site] = {"measured_at": time.strftime("%Y-%m-%d %H:%M"), "viewport": "1440x900", "requests": len(rows),
                     "total_bytes": sum(x["bytes"] for x in rows), "rows": sorted(rows, key=lambda x: -x["bytes"])}
        print(site, len(rows), round(out[site]["total_bytes"] / 1e6, 1), "MB", flush=True)
        ctx.close()
    br.close()
json.dump(out, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
