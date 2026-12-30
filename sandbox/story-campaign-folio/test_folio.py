#!/usr/bin/env python3
"""Headless Chromium checks for the isolated Campaign Folio prototype.

Run: python test_folio.py
Requires Python Playwright, Chromium, and campaign-folio.webp beside index.html.
The page is injected with set_content to avoid managed-browser file:// restrictions.
This does not test Ink Skirmish runtime integration or a physical device.
"""
from __future__ import annotations
import asyncio
import base64
import os
from pathlib import Path
from playwright.async_api import async_playwright

HERE = Path(__file__).resolve().parent
HTML_PATH = HERE / "index.html"
IMAGE_PATH = HERE / "campaign-folio.webp"
EVIDENCE = Path(os.environ.get("FOLIO_EVIDENCE_DIR", str(HERE / "evidence"))).resolve()


def check(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)
    print(f"PASS {message}")


async def main() -> None:
    html = HTML_PATH.read_text(encoding="utf-8")
    image64 = base64.b64encode(IMAGE_PATH.read_bytes()).decode("ascii")
    html = html.replace('src="./campaign-folio.webp"', f'src="data:image/webp;base64,{image64}"')
    for art_index in range(1, 9):
        art_bytes = (HERE / "art" / f"ch{art_index}.webp").read_bytes()
        art64 = base64.b64encode(art_bytes).decode("ascii")
        html = html.replace(f'src="./art/ch{art_index}.webp"', f'src="data:image/webp;base64,{art64}"')
    EVIDENCE.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        launch_options = {"headless": True, "args": ["--no-sandbox"]}
        if os.environ.get("CHROME_BIN"):
            launch_options["executable_path"] = os.environ["CHROME_BIN"]
        browser = await p.chromium.launch(**launch_options)
        page = await browser.new_page(viewport={"width":320,"height":568}, device_scale_factor=1)
        page_errors: list[str] = []
        page.on("pageerror", lambda error: page_errors.append(str(error)))
        await page.set_content(html, wait_until="load")
        await page.wait_for_function("document.querySelectorAll('.chapter').length === 8 && document.querySelectorAll('.chapter img').length === 8 && [...document.querySelectorAll('.chapter img')].every(img => img.complete && img.naturalWidth > 0) && document.getElementById('folioImage').naturalWidth === 1536")

        for width, height in [(320,568),(390,844),(844,390),(1024,768)]:
            await page.set_viewport_size({"width":width,"height":height})
            await page.wait_for_timeout(60)
            story = await page.evaluate("""() => ({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
              cards:document.querySelectorAll('.chapter').length,folioHidden:document.querySelector('.folio-card').hidden,
              heading:document.getElementById('campaignTitle').textContent,switch:document.querySelector('.switch').textContent,
              paintings:[...document.querySelectorAll('.chapter img')].map(img=>img.dataset.art)})""")
            check(story["width"]==width and story["scrollWidth"]<=width and story["cards"]==8 and not story["folioHidden"] and story["heading"]=="Story Campaign — 8 chapters." and story["switch"]=="Switch to Classic Campaign — 4 missions" and story["paintings"]==[f"ch{i}.webp" for i in range(1,9)], f"{width}px Story menu: eight chapters, Folio visible, correct copy, no overflow")
            if width==320:
                await page.screenshot(path=str(EVIDENCE/"01-menu-320.png"), full_page=True)

            await page.locator(".switch").click()
            classic=await page.evaluate("""() => ({cards:document.querySelectorAll('.chapter').length,paintingCount:document.querySelectorAll('.chapter img').length,folioHidden:document.querySelector('.folio-card').hidden,
              heading:document.getElementById('campaignTitle').textContent,names:[...document.querySelectorAll('.chapter-name')].map(x=>x.textContent),switch:document.querySelector('.switch').textContent})""")
            check(classic["cards"]==4 and classic["paintingCount"]==0 and classic["folioHidden"] and classic["heading"]=="Classic Campaign — 4 missions." and classic["names"]==["Dawn at the Bridge","Orchard Crossroads","Night Harbour","Winter Ridge"] and classic["switch"]=="Switch to Story Campaign — 8 chapters", f"{width}px Classic: four distinct missions, Story Folio hidden")
            await page.locator(".switch").click()
            await page.locator("#openFolio").click()
            image=await page.evaluate("""() => ({width:folioImage.naturalWidth,height:folioImage.naturalHeight,open:folioDialog.open,
              closeWidth:closeFolio.getBoundingClientRect().width,closeHeight:closeFolio.getBoundingClientRect().height})""")
            check(image["width"]==1536 and image["height"]==1152 and image["open"] and image["closeWidth"]>=44 and image["closeHeight"]>=44, f"{width}px Folio: original 4:3 poster and 44px close target")
            if width==320:
                await page.screenshot(path=str(EVIDENCE/"02-viewer-fit-320.png"), full_page=True)
            await page.locator("#zoomButton").click()
            zoom=await page.evaluate("""() => ({active:imageViewport.classList.contains('zoomed'),imageWidth:folioImage.getBoundingClientRect().width,
              viewportWidth:imageViewport.clientWidth,scrollWidth:imageViewport.scrollWidth})""")
            check(zoom["active"] and zoom["imageWidth"]>zoom["viewportWidth"]*1.8 and zoom["scrollWidth"]>zoom["viewportWidth"], f"{width}px Zoom: enlarged image is pannable")
            if width==320:
                await page.screenshot(path=str(EVIDENCE/"03-viewer-zoom-320.png"), full_page=True)
            await page.locator("#zoomButton").click()
            fit=await page.evaluate("""() => ({active:imageViewport.classList.contains('zoomed'),imageWidth:folioImage.getBoundingClientRect().width,viewportWidth:imageViewport.clientWidth})""")
            check(not fit["active"] and fit["imageWidth"]<=fit["viewportWidth"], f"{width}px Fit: full poster returns within viewer")
            await page.locator("#closeFolio").click()
            close=await page.evaluate("""() => ({open:folioDialog.open,focus:document.activeElement.id})""")
            check(close=={"open":False,"focus":"openFolio"}, f"{width}px Close: menu focus restored")
            if width==390:
                await page.screenshot(path=str(EVIDENCE/"04-menu-390.png"), full_page=True)
            if width==844:
                await page.screenshot(path=str(EVIDENCE/"05-landscape-844x390.png"), full_page=True)

        await page.locator("#openFolio").click()
        await page.keyboard.press("Escape")
        esc=await page.evaluate("""() => ({open:folioDialog.open,focus:document.activeElement.id})""")
        check(esc=={"open":False,"focus":"openFolio"},"Escape closes viewer and restores focus")

        await page.evaluate("folioImage.src='data:image/webp;base64,not-valid-image'")
        await page.wait_for_function("imageError.hidden === false")
        fallback=await page.evaluate("""() => ({visible:!imageError.hidden,menu:!!document.querySelector('.panel'),chapters:document.querySelectorAll('.chapter').length})""")
        check(fallback=={"visible":True,"menu":True,"chapters":8},"Missing/invalid image: fallback appears and Campaign remains usable")
        await page.locator("#assetPicker").set_input_files(str(IMAGE_PATH))
        await page.wait_for_function("folioImage.naturalWidth === 1536")
        check(True,"Fallback file picker restores original 1536px poster")
        check(not page_errors, f"No uncaught page errors ({len(page_errors)})")
        await browser.close()
    print(f"\nAll Folio prototype checks passed. Screenshots: {EVIDENCE}")


if __name__ == "__main__":
    asyncio.run(main())
