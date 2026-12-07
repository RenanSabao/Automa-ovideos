"""Animações da H1. Uso: python3 animacoes.py [teste]

Gera midia/cena_01.mp4, cena_07.mp4 e cena_08.mp4 com as durações de cenas.json.
Com "teste", salva só alguns quadros PNG para conferir.
"""
import json
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "ferramentas"))
from anim import *  # noqa: E402,F403

AQUI = Path(__file__).resolve().parent
DUR = {c["cena"]: c["fim"] - c["inicio"] for c in json.loads((AQUI / "cenas.json").read_text(encoding="utf-8"))}


# ---------- Cena 01: a bússola que se mexe quando a corrente liga ----------
def cena_01(t):
    img, d = tela()
    cx, cy, r = 540, 760, 250
    liga = 2.0  # segundo em que a corrente liga

    # caixa da bússola
    circulo(d, cx, cy, r + 30, cor=(58, 46, 36))
    circulo(d, cx, cy, r, cor=(230, 218, 190))
    circulo(d, cx, cy, r, contorno=COBRE, larg=10)
    for k in range(36):
        a = math.radians(k * 10)
        r1 = r - (34 if k % 9 == 0 else 18)
        linha(d, [(cx + r1 * math.sin(a), cy - r1 * math.cos(a)),
                  (cx + (r - 8) * math.sin(a), cy - (r - 8) * math.cos(a))], (60, 50, 40), 5 if k % 9 == 0 else 3)
    texto_centro(d, cy - r + 42, "N", 46, (60, 50, 40))

    # ângulo da agulha: tremor leve antes; depois gira e oscila até ~38°
    if t < liga:
        ang = 2.5 * math.sin(t * 7)
    else:
        u = t - liga
        ang = 38 * (1 - math.exp(-2.2 * u) * math.cos(6 * u))
    a = math.radians(ang)
    L = r - 40
    ponta_n = (cx + L * math.sin(a), cy - L * math.cos(a))
    ponta_s = (cx - L * math.sin(a), cy + L * math.cos(a))
    lado = (math.cos(a) * 26, math.sin(a) * 26)
    poligono(d, [ponta_n, (cx + lado[0], cy + lado[1]), (cx - lado[0], cy - lado[1])], VERMELHO)
    poligono(d, [ponta_s, (cx + lado[0], cy + lado[1]), (cx - lado[0], cy - lado[1])], (70, 70, 80))
    circulo(d, cx, cy, 16, cor=COBRE)

    # fio passando por cima da bússola, ligado a uma pilha à esquerda
    acesa = faixa(t, liga, liga + 0.3)
    cor_fio = misturar((120, 85, 55), COBRE, 0.4 + 0.6 * acesa)
    y_fio = cy - 40
    linha(d, [(90, y_fio), (990, y_fio)], cor_fio, 14)
    # pilha
    for i in range(4):
        x = 70 + i * 26
        d.rectangle((s(x), s(y_fio - 120), s(x + 14), s(y_fio - 40)), fill=COBRE if i % 2 == 0 else CINZA)
    linha(d, [(110, y_fio - 40), (110, y_fio)], cor_fio, 10)
    # pontos de corrente andando no fio
    if t >= liga:
        for k in range(14):
            x = 110 + ((k * 64 + (t - liga) * 260) % 880)
            circulo(d, x, y_fio, 7, cor=misturar(BG, (255, 230, 170), acesa))

    texto_centro(d, 230, "NÃO FOI POR ACASO", 64, INK, faixa(t, 3.6, 4.4))
    texto_centro(d, 1110, "corrente ligada", 40, COBRE, faixa(t, liga, liga + 0.5) * (1 - faixa(t, 4.0, 4.6)))
    return finalizar(img)


# ---------- Cena 07: fios que se atraem e se repelem ----------
def _fio(d, x, y0, y1, sentido, t, cor):
    linha(d, [(x, y0), (x, y1)], cor, 16)
    ang = -math.pi / 2 if sentido > 0 else math.pi / 2
    for k in range(6):
        y = y0 + ((k * 70 - sentido * t * 180) % (y1 - y0))
        seta(d, x, y, ang, 20, INK)


def cena_07(t):
    img, d = tela()
    meio = DUR[7] / 2
    if t < meio:
        u = t
        sentidos = (1, 1)
        sep = 260 - 110 * faixa(u, 0.35 * meio, 0.8 * meio)      # se aproximam
        titulo, resultado, cor_res = "MESMO SENTIDO", "SE ATRAEM", AZUL
        alfa = faixa(u, 0.2, 0.8) * (1 - faixa(u, meio - 0.6, meio - 0.1))
    else:
        u = t - meio
        sentidos = (1, -1)
        sep = 260 + 110 * faixa(u, 0.35 * meio, 0.8 * meio)      # se afastam
        titulo, resultado, cor_res = "SENTIDOS OPOSTOS", "SE REPELEM", VERMELHO
        alfa = faixa(u, 0.2, 0.8)
    x1, x2 = 540 - sep / 2, 540 + sep / 2
    _fio(d, x1, 380, 1020, sentidos[0], u, misturar(BG, COBRE, alfa))
    _fio(d, x2, 380, 1020, sentidos[1], u, misturar(BG, COBRE, alfa))
    texto_centro(d, 230, titulo, 60, INK, alfa)
    mostrar = faixa(u, 0.4 * meio, 0.55 * meio) * alfa
    texto_centro(d, 1080, resultado, 64, cor_res, mostrar)
    # setas de força entre os fios
    if mostrar > 0:
        for y in (560, 700, 840):
            if sentidos[1] > 0:
                seta(d, x1 + 40, y, 0, 26 * mostrar, cor_res)
                seta(d, x2 - 40, y, math.pi, 26 * mostrar, cor_res)
            else:
                seta(d, x1 - 40, y, math.pi, 26 * mostrar, cor_res)
                seta(d, x2 + 40, y, 0, 26 * mostrar, cor_res)
    return finalizar(img)


# ---------- Cena 08: o campo magnético em volta do fio ----------
def cena_08(t):
    img, d = tela()
    cx, cy = 540, 690
    raios = (100, 170, 240, 310)
    # anéis aparecem um a um; pontos de campo giram em volta
    for i, r in enumerate(raios):
        a = faixa(t, 0.6 + i * 0.5, 1.1 + i * 0.5)
        if a <= 0:
            continue
        cor = misturar(BG, AZUL, a)
        elipse(d, cx, cy, r, r * 0.42, cor, 6)
        for k in range(3):
            fase = t * 1.6 + k * 2 * math.pi / 3 + i
            x, y = cx + r * math.cos(fase), cy + r * 0.42 * math.sin(fase)
            tang = math.atan2(0.42 * math.cos(fase), -math.sin(fase))
            seta(d, x, y, tang, 24, cor)
    # fio vertical com corrente subindo (desenhado depois, por cima da metade de trás)
    linha(d, [(cx, 300), (cx, 1060)], COBRE, 24)
    for k in range(9):
        y = 1060 - ((k * 90 + t * 240) % 760)
        seta(d, cx, y, -math.pi / 2, 22, INK)
    texto_centro(d, 330, "corrente", 42, COBRE, faixa(t, 0.2, 0.7), x0=560, x1=900)
    texto_centro(d, 900, "campo magnético", 42, AZUL, faixa(t, 2.4, 3.0), x0=600, x1=1060)
    texto_centro(d, 1110, "CORRENTE → CAMPO → MOVIMENTO", 50, INK, faixa(t, 4.0, 4.8))
    return finalizar(img)


# ---------- Cena 03: o professor na sala de aula ----------
def _bussola_mini(d, cx, cy, r, ang):
    circulo(d, cx, cy, r + 6, cor=(58, 46, 36))
    circulo(d, cx, cy, r, cor=(230, 218, 190))
    a = math.radians(ang)
    L = r * 0.8
    lado = (math.cos(a) * r * 0.12, math.sin(a) * r * 0.12)
    poligono(d, [(cx + L * math.sin(a), cy - L * math.cos(a)), (cx + lado[0], cy + lado[1]), (cx - lado[0], cy - lado[1])], VERMELHO)
    poligono(d, [(cx - L * math.sin(a), cy + L * math.cos(a)), (cx + lado[0], cy + lado[1]), (cx - lado[0], cy - lado[1])], (70, 70, 80))
    circulo(d, cx, cy, max(3, r * 0.08), cor=COBRE)


def cena_03(t):
    img, d = tela()
    # parede, chão e lousa
    retangulo(d, 0, 0, W, 1000, (36, 50, 56))
    retangulo(d, 0, 1000, W, 1160, (92, 64, 44))
    for x in range(0, W, 120):
        linha(d, [(x, 1000), (x - 60, 1160)], (80, 55, 38), 3)
    retangulo(d, 110, 290, 970, 570, MADEIRA, 10)
    retangulo(d, 126, 306, 954, 554, (34, 64, 52), 6)
    giz = (200, 210, 195)
    linha(d, [(190, 470), (250, 380), (310, 470)], giz, 5)          # desenho de giz: um ímã em U
    linha(d, [(820, 360), (900, 360)], giz, 5)
    linha(d, [(860, 330), (860, 390)], giz, 5)                        # "+"
    linha(d, [(820, 470), (900, 470)], giz, 5)                        # "-"
    texto_centro(d, 200, "DINAMARCA, 1820", 56, INK, faixa(t, 0.2, 0.9))

    # professor (atrás da mesa); o braço vai até a pilha e liga o circuito
    liga = 3.6
    ang_braco = 10 + 25 * faixa(t, 1.6, liga)
    boneco_em_pe(d, 560, 1000, esc=1.0, braco_dir=ang_braco, braco_esq=-12,
                 cabeca_incl=-4 * faixa(t, 4.5, 6.0), oculos=True)

    # mesa
    retangulo(d, 300, 820, 860, 850, (150, 104, 66), 6)
    retangulo(d, 330, 850, 350, 1000, (110, 76, 48))
    retangulo(d, 810, 850, 830, 1000, (110, 76, 48))
    # pilha (placas alternadas) à direita
    for i in range(6):
        retangulo(d, 720, 812 - i * 18, 800, 812 - i * 18 + 12, COBRE if i % 2 == 0 else CINZA, 3)
    # fio da pilha até a bússola
    acesa = faixa(t, liga, liga + 0.3)
    cor_fio = misturar((120, 85, 55), COBRE, 0.35 + 0.65 * acesa)
    linha(d, [(720, 760), (440, 760), (440, 812)], cor_fio, 7)
    if t >= liga:
        for k in range(6):
            x = 720 - ((k * 50 + (t - liga) * 160) % 280)
            circulo(d, x, 760, 4, cor=misturar(BG, (255, 230, 170), acesa))
    # bússola pequena na mesa: a agulha mexe só um pouquinho
    desvio = 0 if t < liga + 0.2 else 9 * (1 - math.exp(-3 * (t - liga - 0.2)))
    _bussola_mini(d, 470, 800, 22, desvio)

    # lupa: mostra a agulha de perto
    lupa = faixa(t, 5.0, 5.6) * (1 - faixa(t, 9.8, 10.4))
    if lupa > 0:
        r = 150 * lupa
        linha(d, [(470, 800), (250, 640)], misturar(BG, INK, lupa), 4)
        circulo(d, 250, 640, r + 10, cor=misturar(BG, INK, lupa))
        _bussola_mini(d, 250, 640, r, desvio)

    # alunos de costas; um deles cochila
    sono = faixa(t, 7.0, 8.0)
    aluno_de_costas(d, 210, 1160, 1.0, casaco=(80, 62, 58), balanco=2 * math.sin(t * 2))
    aluno_de_costas(d, 540, 1160, 1.05, casaco=(60, 72, 66), cabelo=(150, 110, 60), balanco=2 * math.sin(t * 2 + 1),
                    inclina=26 * sono)
    aluno_de_costas(d, 870, 1160, 1.0, casaco=(74, 58, 82), cabelo=(30, 28, 30), balanco=2 * math.sin(t * 2 + 2))
    if sono > 0:
        for k in range(3):
            fase = (t * 0.8 + k / 3) % 1
            texto_centro(d, 920 - fase * 140, "z", 34 + k * 8, INK, sono * (1 - fase), x0=560 + fase * 120, x1=700 + fase * 120)
    return finalizar(img)


CENAS = {1: cena_01, 3: cena_03, 7: cena_07, 8: cena_08}

if __name__ == "__main__":
    teste = len(sys.argv) > 1 and sys.argv[1] == "teste"
    (AQUI / "midia").mkdir(exist_ok=True)
    for n, f in CENAS.items():
        destino = AQUI / "midia" / f"cena_{n:02}.mp4"
        tempos = {1: [3.0], 3: [1.0, 6.5, 8.5], 7: [DUR[7] * 0.4, DUR[7] - 0.5], 8: [6.0]}[n] if teste else None
        render_cena(f, DUR[n], destino, tempos)
        print("ok", destino.name)
