import asyncio
from playwright.async_api import async_playwright
H='<html><head><meta charset="utf-8"><style>html,body{margin:0}svg{display:block}</style></head><body><div id="p"></div><script src="lib.js"></script><script src="pecas.js"></script><script src="arte.js"></script><script>document.getElementById("p").innerHTML=%s()</script></body></html>'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for nome,w,h in [("avatar",800,800),("banner",2560,1440)]:
            open(f"{nome}.html","w").write(H%nome)
            pg=await b.new_page(viewport={"width":w,"height":h})
            await pg.goto(f"file:///home/claude/rotor_arte/{nome}.html"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f"RotorLab_{nome}.png")
        await b.close()
asyncio.run(main())
