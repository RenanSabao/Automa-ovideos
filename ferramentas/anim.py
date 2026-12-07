"""Base para animações do canal: desenha quadros em Python e envia direto ao ffmpeg.

Cada cena é uma função f(t) -> PIL.Image (1080x1920). render_cena() grava um .mp4
por cena, com nome temporário renomeado só se o ffmpeg terminar bem.
"""
import math
import os
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
SS = 2  # superamostragem: desenha em 2x e reduz, para bordas suaves

# Paleta do guia
BG = (24, 30, 38)
INK = (235, 225, 205)
COBRE = (214, 140, 69)
AZUL = (70, 150, 170)
VERMELHO = (200, 70, 60)
CINZA = (110, 115, 120)

_FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def fonte(px):
    return ImageFont.truetype(_FONTE, int(px * SS))


def tela():
    img = Image.new("RGB", (W * SS, H * SS), BG)
    return img, ImageDraw.Draw(img)


def finalizar(img):
    return img.resize((W, H), Image.LANCZOS)


# --- utilidades de desenho (coordenadas na escala final 1080x1920) ---
def s(v):
    return v * SS


def linha(d, pts, cor, larg):
    d.line([(s(x), s(y)) for x, y in pts], fill=cor, width=int(s(larg)), joint="curve")


def circulo(d, cx, cy, r, cor=None, contorno=None, larg=1):
    d.ellipse((s(cx - r), s(cy - r), s(cx + r), s(cy + r)), fill=cor, outline=contorno, width=int(s(larg)))


def elipse(d, cx, cy, rx, ry, contorno, larg):
    d.ellipse((s(cx - rx), s(cy - ry), s(cx + rx), s(cy + ry)), outline=contorno, width=int(s(larg)))


def poligono(d, pts, cor):
    d.polygon([(s(x), s(y)) for x, y in pts], fill=cor)


def texto_centro(d, y, txt, px, cor, alfa=1.0, x0=0, x1=W):
    if alfa <= 0:
        return
    f = fonte(px)
    w = d.textlength(txt, font=f)
    c = misturar(BG, cor, alfa)
    d.text((s(x0) + (s(x1 - x0) - w) / 2, s(y)), txt, font=f, fill=c)


def misturar(a, b, t):
    t = max(0.0, min(1.0, t))
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def suave(t):
    """ease in-out entre 0 e 1"""
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def faixa(t, ini, fim):
    """progresso 0..1 de t dentro de [ini, fim]"""
    return suave((t - ini) / (fim - ini)) if fim > ini else float(t >= ini)


def seta(d, x, y, ang, tam, cor):
    """triângulo apontando no ângulo ang (radianos)"""
    pts = [
        (x + tam * math.cos(ang), y + tam * math.sin(ang)),
        (x + tam * 0.6 * math.cos(ang + 2.5), y + tam * 0.6 * math.sin(ang + 2.5)),
        (x + tam * 0.6 * math.cos(ang - 2.5), y + tam * 0.6 * math.sin(ang - 2.5)),
    ]
    poligono(d, pts, cor)


def render_cena(funcao, duracao, destino: Path, quadros_teste=None):
    """Grava a cena em destino (.mp4). Se quadros_teste for uma lista de tempos,
    salva só esses quadros como PNG ao lado do destino (para conferir antes)."""
    destino = Path(destino)
    if quadros_teste:
        for t in quadros_teste:
            funcao(t).save(destino.with_name(f"{destino.stem}_t{t:.1f}.png"))
        return
    tmp = destino.with_name(destino.stem + ".tmp.mp4")
    n = int(round(duracao * FPS))
    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
         "-crf", "18", "-pix_fmt", "yuv420p", str(tmp)],
        stdin=subprocess.PIPE,
    )
    for i in range(n):
        proc.stdin.write(funcao(i / FPS).tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError(f"ffmpeg falhou em {destino}")
    os.replace(tmp, destino)


# --- personagens e cenário (estilo flat) ---
PELE = (224, 176, 140)
CABELO = (70, 50, 40)
CASACO = (44, 52, 70)
MADEIRA = (120, 82, 52)


def retangulo(d, x0, y0, x1, y1, cor, raio=0):
    d.rounded_rectangle((s(x0), s(y0), s(x1), s(y1)), radius=int(s(raio)), fill=cor)


def braco(d, ombro, ang_graus, comp, larg, cor, mao=PELE):
    """braço reto a partir do ombro; 0° = para baixo, positivo gira para a direita"""
    a = math.radians(ang_graus)
    fim = (ombro[0] + comp * math.sin(a), ombro[1] + comp * math.cos(a))
    linha(d, [ombro, fim], cor, larg)
    circulo(d, fim[0], fim[1], larg * 0.55, cor=mao)
    return fim


def boneco_em_pe(d, x, y_pes, esc=1.0, casaco=CASACO, cabelo=CABELO, braco_dir=10, braco_esq=-10,
                 cabeca_incl=0, oculos=False):
    """personagem de frente. Retorna a posição da mão direita."""
    e = esc
    # pernas
    retangulo(d, x - 38 * e, y_pes - 150 * e, x - 8 * e, y_pes, (40, 40, 48), 8 * e)
    retangulo(d, x + 8 * e, y_pes - 150 * e, x + 38 * e, y_pes, (40, 40, 48), 8 * e)
    # tronco (casaco)
    poligono(d, [(x - 70 * e, y_pes - 140 * e), (x + 70 * e, y_pes - 140 * e),
                 (x + 58 * e, y_pes - 340 * e), (x - 58 * e, y_pes - 340 * e)], casaco)
    # gola e gravata
    poligono(d, [(x - 22 * e, y_pes - 340 * e), (x + 22 * e, y_pes - 340 * e), (x, y_pes - 290 * e)], (235, 230, 220))
    # braços
    mao_d = braco(d, (x + 58 * e, y_pes - 325 * e), braco_dir, 150 * e, 30 * e, casaco)
    braco(d, (x - 58 * e, y_pes - 325 * e), braco_esq, 150 * e, 30 * e, casaco)
    # cabeça
    cx, cy = x + cabeca_incl * 3 * e, y_pes - 400 * e
    circulo(d, cx, cy, 58 * e, cor=PELE)
    d.chord((s(cx - 60 * e), s(cy - 64 * e), s(cx + 60 * e), s(cy + 30 * e)), 180, 360, fill=cabelo)
    # costeletas
    retangulo(d, cx - 60 * e, cy - 20 * e, cx - 48 * e, cy + 18 * e, cabelo, 4 * e)
    retangulo(d, cx + 48 * e, cy - 20 * e, cx + 60 * e, cy + 18 * e, cabelo, 4 * e)
    # olhos
    circulo(d, cx - 20 * e, cy + 8 * e, 6 * e, cor=(40, 30, 30))
    circulo(d, cx + 20 * e, cy + 8 * e, 6 * e, cor=(40, 30, 30))
    if oculos:
        circulo(d, cx - 20 * e, cy + 8 * e, 15 * e, contorno=(60, 50, 40), larg=3 * e)
        circulo(d, cx + 20 * e, cy + 8 * e, 15 * e, contorno=(60, 50, 40), larg=3 * e)
    return mao_d


def aluno_de_costas(d, x, y_base, esc=1.0, casaco=(70, 60, 55), cabelo=CABELO, balanco=0.0, inclina=0.0):
    """aluno sentado visto de trás: ombros e cabeça"""
    e = esc
    cy = y_base - 150 * e + balanco
    cx = x + inclina
    poligono(d, [(x - 80 * e, y_base), (x + 80 * e, y_base), (x + 60 * e, y_base - 110 * e), (x - 60 * e, y_base - 110 * e)], casaco)
    circulo(d, cx, cy, 52 * e, cor=cabelo)
    circulo(d, cx - 50 * e, cy + 8 * e, 10 * e, cor=PELE)  # orelha
    circulo(d, cx + 50 * e, cy + 8 * e, 10 * e, cor=PELE)
