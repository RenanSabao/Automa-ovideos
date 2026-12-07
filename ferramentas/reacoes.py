"""Reações (GIFs/clipes curtos) sobrepostas ao vídeo, presas a uma palavra da narração.

Usado por montar_video.py. Cada vídeo pode ter um <pasta>/reacoes.json:

    [
      {"reacao": "confuso", "palavra": "jumps", "ocorrencia": 1, "duracao": 2.0, "pos": "centro"},
      {"reacao": "mente_explodiu", "inicio": 41.2}
    ]

- "reacao": nome de uma linha de <canal>/reacoes/catalogo.csv (coluna "reacao").
  Usa o arquivo dessa linha; se houver várias opções (confuso_01, confuso_02),
  o Animador escolhe uma com "arquivo" em vez de "reacao".
- "palavra" (+ "ocorrencia") ou "inicio" em segundos: quando a reação entra.
- "duracao": segundos na tela (padrão 2,0; máximo 3,0).
- Posição (decisão de 07/12/2026: GIF solto, sem moldura, em lugares variados):
  padrão "aleatoria": x e y sorteados na parte de cima da tela (y entre 250, abaixo da faixa de título, e 720 - altura),
  com leve inclinação. O sorteio é fixo por vídeo, então refazer o vídeo dá o mesmo resultado.
  "zona": "alta" (padrão, metade de cima) ou "livre" (até a borda da legenda).
  "x"/"y" fixam a posição à mão; "inclinacao" fixa o ângulo em graus.
- "largura": largura em px (padrão sorteado entre 400 e 520). Não esconda o que está sendo explicado.
"""
import csv
import random
import json
import re
import unicodedata
from pathlib import Path

W = 1080
LARG = 560          # largura padrão da reação na tela ("largura" no json muda)
BORDA = 0           # sem moldura
POS_Y = {"centro": 450, "topo": 250}
MAX_DUR = 3.0


def _norm(p):
    p = unicodedata.normalize("NFKD", p.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in p if not unicodedata.combining(c)))


def tempo_da_palavra(pasta: Path, palavra: str, ocorrencia: int = 1) -> float:
    trans = json.loads((pasta / "transcricao.json").read_text(encoding="utf-8"))
    alvo, n = _norm(palavra), 0
    for seg in trans:
        for w in seg.get("palavras", []):
            if _norm(w["w"]) == alvo:
                n += 1
                if n == ocorrencia:
                    return float(w["i"])
    raise ValueError(f"palavra '{palavra}' (ocorrência {ocorrencia}) não está na transcrição")


def _catalogo(pasta_canal: Path):
    cat = pasta_canal / "reacoes" / "catalogo.csv"
    if not cat.exists():
        return {}
    linhas = {}
    for r in csv.DictReader(cat.open(encoding="utf-8")):
        if r.get("arquivo") and "evitar" not in r.get("observacao", "").lower():
            linhas.setdefault(r["reacao"], []).append(r)
    return linhas


def _altura(arq: Path, larg: int) -> int:
    import subprocess
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                        "-of", "csv=p=0", str(arq)], capture_output=True, text=True, check=True)
    w, h = (int(v) for v in r.stdout.strip().split(",")[:2])
    return int(larg * h / w)


def carregar(pasta: Path):
    """Lê reacoes.json e devolve [{arquivo, inicio, duracao, y}] prontos para o ffmpeg."""
    js = pasta / "reacoes.json"
    if not js.exists():
        return []
    pasta_canal = pasta.resolve().parent.parent          # <canal>/videos/<id> -> <canal>
    cat = _catalogo(pasta_canal)
    saida = []
    sorteio = random.Random(pasta.resolve().name)          # mesmo vídeo -> mesmas posições
    lado_anterior = None
    for r in json.loads(js.read_text(encoding="utf-8")):
        if r.get("arquivo"):
            arq = pasta_canal / "reacoes" / r["arquivo"]
        else:
            opcoes = cat.get(r["reacao"])
            if not opcoes:
                raise ValueError(f"reação '{r['reacao']}' sem arquivo no catálogo")
            arq = pasta_canal / "reacoes" / sorteio.choice(opcoes)["arquivo"]
        if not arq.exists():
            raise FileNotFoundError(arq)
        ini = float(r["inicio"]) if "inicio" in r else tempo_da_palavra(pasta, r["palavra"], int(r.get("ocorrencia", 1)))
        dur = min(float(r.get("duracao", 2.0)), MAX_DUR)
        larg = int(r.get("largura", sorteio.randint(400, 520)))
        larg -= larg % 2
        alt = _altura(arq, larg)
        y_max = (720 if r.get("zona", "alta") == "alta" else 1250) - alt
        lados = [l for l in ("esq", "meio", "dir") if l != lado_anterior]   # não repete o lado seguido
        lado = sorteio.choice(lados); lado_anterior = lado
        faixa_x = {"esq": (30, 120), "meio": ((W - larg) // 2 - 60, (W - larg) // 2 + 60), "dir": (W - larg - 120, W - larg - 30)}[lado]
        x = int(r.get("x", sorteio.randint(*faixa_x)))
        y = int(r.get("y", sorteio.randint(250, max(250, y_max))))
        if "pos" in r and "y" not in r:
            y = POS_Y.get(r["pos"], y)
        ang = float(r.get("inclinacao", sorteio.uniform(-9, 9)))
        saida.append({"arquivo": arq, "inicio": ini, "duracao": dur, "x": x, "y": y, "largura": larg, "ang": ang})
    return saida


def entradas_ffmpeg(reacoes):
    """Argumentos de entrada: GIF em loop, vídeo em loop, cortados na duração."""
    args = []
    for r in reacoes:
        if r["arquivo"].suffix.lower() == ".gif":
            args += ["-ignore_loop", "0", "-t", f"{r['duracao']}", "-i", str(r["arquivo"])]
        else:
            args += ["-stream_loop", "-1", "-t", f"{r['duracao']}", "-an", "-i", str(r["arquivo"])]
    return args


def filtro(reacoes, primeiro_indice: int, entrada="[0:v]", saida="[vr]"):
    """Cadeia de overlays. Cada reação: escala, leve inclinação, sem moldura."""
    if not reacoes:
        return None
    partes, atual = [], entrada
    for j, r in enumerate(reacoes):
        k = primeiro_indice + j
        a, b = r["inicio"], r["inicio"] + r["duracao"]
        rad = r["ang"] * 3.14159265 / 180
        partes.append(
            f"[{k}:v]fps=30,scale={r['largura']}:-2,format=rgba,"
            f"rotate={rad:.4f}:c=none:ow=rotw({rad:.4f}):oh=roth({rad:.4f}),"
            f"setpts=PTS-STARTPTS+{a}/TB[r{j}]"
        )
        prox = saida if j == len(reacoes) - 1 else f"[v{j}]"
        partes.append(f"{atual}[r{j}]overlay=x={r['x']}:y={r['y']}:eof_action=pass:enable='between(t,{a},{b})'{prox}")
        atual = prox
    return ";".join(partes)
