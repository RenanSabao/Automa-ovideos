"""Filma uma cena 2D feita em HTML/SVG, quadro a quadro, num navegador sem janela.

A página precisa ter uma função global render(t) que desenha o quadro do segundo t.

Uso:
    python3 filmar_cena.py cena.html saida.mp4 DURACAO        # vídeo
    python3 filmar_cena.py cena.html prévia.png 0 3.5 6.0     # só alguns quadros, lado a lado
"""
import os
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

W, H, FPS = 1080, 1920, 30


def abrir(p, html):
    navegador = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pagina = navegador.new_page(viewport={"width": W, "height": H})
    pagina.goto(Path(html).resolve().as_uri())
    erros = []
    pagina.on("pageerror", lambda e: erros.append(str(e)))
    pagina.evaluate("render(0)")
    if erros:
        sys.exit(f"Erro no JavaScript da cena: {erros[0]}")
    return navegador, pagina


def filmar(html, saida, duracao):
    saida = Path(saida)
    tmp = saida.with_name(saida.stem + ".tmp.mp4")
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS),
         "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", str(tmp)],
        stdin=subprocess.PIPE,
    )
    with sync_playwright() as p:
        navegador, pagina = abrir(p, html)
        for i in range(int(round(duracao * FPS))):
            pagina.evaluate(f"render({i / FPS})")
            ff.stdin.write(pagina.screenshot(type="jpeg", quality=92))
        navegador.close()
    ff.stdin.close()
    if ff.wait() != 0:
        sys.exit("ffmpeg falhou")
    os.replace(tmp, saida)


def previa(html, saida, tempos):
    from PIL import Image
    import io
    quadros = []
    with sync_playwright() as p:
        navegador, pagina = abrir(p, html)
        for t in tempos:
            pagina.evaluate(f"render({t})")
            quadros.append(Image.open(io.BytesIO(pagina.screenshot(type="png"))).resize((360, 640)))
        navegador.close()
    folha = Image.new("RGB", (370 * len(quadros), 640), "white")
    for i, q in enumerate(quadros):
        folha.paste(q, (i * 370, 0))
    folha.save(saida)


if __name__ == "__main__":
    html, saida, *nums = sys.argv[1:]
    nums = [float(n) for n in nums]
    if saida.endswith(".png"):
        previa(html, saida, nums)
    else:
        filmar(html, saida, nums[0])
