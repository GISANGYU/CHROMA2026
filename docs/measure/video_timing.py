from playwright.sync_api import sync_playwright
INIT="""
window.__v={}; window.__t0=performance.now();
document.addEventListener('DOMContentLoaded',()=>{const v=document.querySelector('video'); if(!v) return;
 ['loadedmetadata','loadeddata','playing'].forEach(ev=>v.addEventListener(ev,()=>{ if(!__v[ev]) __v[ev]=Math.round(performance.now()); }));});
"""
res={}
with sync_playwright() as pw:
    br=pw.chromium.launch(channel="chrome", args=["--autoplay-policy=no-user-gesture-required"])
    for label,net in [("10Mbps",(10*1024*1024/8, 40)),("4G 4Mbps",(4*1024*1024/8, 80))]:
        for site in ["CHROMA","CHROMA2026"]:
            for page in ["index"]:
                ctx=br.new_context(viewport={"width":1440,"height":900}); ctx.add_init_script(INIT)
                pg=ctx.new_page(); cdp=ctx.new_cdp_session(pg)
                cdp.send("Network.enable"); cdp.send("Network.setCacheDisabled",{"cacheDisabled":True})
                cdp.send("Network.emulateNetworkConditions",{"offline":False,"latency":net[1],"downloadThroughput":net[0],"uploadThroughput":net[0]/4})
                pg.goto(f"https://gisangyu.github.io/{site}/{page}.html", wait_until="commit", timeout=120000)
                try: pg.wait_for_function("window.__v && window.__v.playing", timeout=90000)
                except Exception: pass
                v=pg.evaluate("Object.assign({}, window.__v, {dcl: Math.round(performance.timing.domContentLoadedEventEnd-performance.timing.navigationStart)})"); print(label, site, page, v, flush=True)
                ctx.close()
    br.close()
