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
- "pos": "centro" (padrão, y≈450) ou "topo" (y≈250). Nunca na zona da legenda.
- "largura": largura em px (padrão 560). Não esconda o que está sendo explicado.
"""
import csv
import json
import re
import unicodedata
from pathlib import Path

W = 1080
LARG = 560          # largura padrão da reação na tela ("largura" no json muda)
BORDA = 14          # moldura branca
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
        if r.get("arquivo"):
            linhas.setdefault(r["reacao"], []).append(r)
    return linhas


def carregar(pasta: Path):
    """Lê reacoes.json e devolve [{arquivo, inicio, duracao, y}] prontos para o ffmpeg."""
    js = pasta / "reacoes.json"
    if not js.exists():
        return []
    pasta_canal = pasta.resolve().parent.parent          # <canal>/videos/<id> -> <canal>
    cat = _catalogo(pasta_canal)
    saida = []
    for r in json.loads(js.read_text(encoding="utf-8")):
        if r.get("arquivo"):
            arq = pasta_canal / "reacoes" / r["arquivo"]
        else:
            opcoes = cat.get(r["reacao"])
            if not opcoes:
                raise ValueError(f"reação '{r['reacao']}' sem arquivo no catálogo")
            arq = pasta_canal / "reacoes" / opcoes[0]["arquivo"]
        if not arq.exists():
            raise FileNotFoundError(arq)
        ini = float(r["inicio"]) if "inicio" in r else tempo_da_palavra(pasta, r["palavra"], int(r.get("ocorrencia", 1)))
        dur = min(float(r.get("duracao", 2.0)), MAX_DUR)
        saida.append({"arquivo": arq, "inicio": ini, "duracao": dur, "y": POS_Y.get(r.get("pos", "centro"), 450), "largura": int(r.get("largura", LARG))})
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
    """Cadeia de overlays. Cada reação: escala, moldura branca, entra com zoom rápido."""
    if not reacoes:
        return None
    partes, atual = [], entrada
    for j, r in enumerate(reacoes):
        k = primeiro_indice + j
        a, b = r["inicio"], r["inicio"] + r["duracao"]
        partes.append(
            f"[{k}:v]fps=30,scale={r['largura'] - 2 * BORDA}:-2,pad=iw+{2 * BORDA}:ih+{2 * BORDA}:{BORDA}:{BORDA}:white,"
            f"format=yuva420p,setpts=PTS-STARTPTS+{a}/TB[r{j}]"
        )
        prox = saida if j == len(reacoes) - 1 else f"[v{j}]"
        partes.append(f"{atual}[r{j}]overlay=x=(W-w)/2:y={r['y']}:eof_action=pass:enable='between(t,{a},{b})'{prox}")
        atual = prox
    return ";".join(partes)
