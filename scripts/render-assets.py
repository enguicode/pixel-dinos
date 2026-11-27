"""Renders icon.png (512x512) and og.jpg (1200x630, the WhatsApp/Telegram preview) from the live page code.
Usage: python3 -m http.server 8731 --bind 127.0.0.1 &  then  python3 scripts/render-assets.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
URL = "http://127.0.0.1:8731/?seed=1234f"

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.goto(URL)
    pg.wait_for_timeout(800)
    # Icon: the dino on its chair, scaled 18x, on a dark square with a floor strip
    png = pg.evaluate("""async () => {
      const { dinoFromSeed, drawDino } = await import('./pixel-dinos.js');
      const buf = Object.assign(document.createElement('canvas'), { width: 24, height: 26 });
      drawDino(buf.getContext('2d'), dinoFromSeed('1234f'), 'stopped', 1);
      const c = Object.assign(document.createElement('canvas'), { width: 32, height: 32 });
      const x = c.getContext('2d');
      x.fillStyle = '#1c1832'; x.fillRect(0, 0, 32, 32);
      x.fillStyle = '#2a2136'; x.fillRect(0, 27, 32, 5);
      x.drawImage(buf, 4, 2);
      const big = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
      const g = big.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, 512, 512);
      return big.toDataURL('image/png');
    }""")
    import base64
    (ROOT / "icon.png").write_bytes(base64.b64decode(png.split(",")[1]))
    # Share image: the room in fullscreen with the title on the wall
    pg.click("[data-act=hold] >> nth=0")
    pg.add_style_tag(content=".fs-bar,.stage-hint,.stage-tag{display:none!important}"
                     "#ogTitle{position:absolute;right:56px;top:64px;z-index:50;text-align:right;font-family:Silkscreen,monospace;color:#f4f1fa}"
                     "#ogTitle b{display:block;font-size:72px;line-height:1;font-weight:700;text-shadow:6px 6px 0 #000}"
                     "#ogTitle span{display:block;margin-top:14px;font-size:24px;color:#ffd166;text-shadow:3px 3px 0 #000}")
    pg.evaluate("document.getElementById('stage').insertAdjacentHTML('beforeend','<div id=ogTitle><b>Pixel<br>Dinos</b><span>Tu dino, tu código</span></div>')")
    pg.wait_for_timeout(600)
    pg.screenshot(path=str(ROOT / "og.jpg"), type="jpeg", quality=88)
    b.close()
print("icon.png and og.jpg written")
