"""Gera legendas.ass com o tempo real de cada palavra da narração.

Usa a transcrição (transcricao.json, do faster-whisper) só para os TEMPOS; o texto
mostrado vem do roteiro (cenas.json), que está correto. As palavras do roteiro são
alinhadas às da transcrição; as que não casarem recebem tempo interpolado.

Uso: python3 legendas_alinhadas.py <pasta_do_video>
"""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from pacote_producao import ASS_CABECALHO, AMARELO, PALAVRAS_POR_LEGENDA, tempo_ass  # noqa: E402


def norm(p):
    p = unicodedata.normalize("NFKD", p.lower())
    p = "".join(c for c in p if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]", "", p)


def duracao_audio(arq):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arq)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def alinhar(pasta: Path):
    """Devolve (roteiro, tempos, duração): roteiro = [(palavra, nº da cena)], tempos = [(início, fim)]."""
    cenas = json.loads((pasta / "cenas.json").read_text(encoding="utf-8"))
    trans = json.loads((pasta / "transcricao.json").read_text(encoding="utf-8"))
    duracao = duracao_audio(pasta / "midia" / "narracao.mp3")
    falas = [w for s in trans for w in s["palavras"]]
    roteiro = []
    for c in cenas:
        roteiro += [(w, c["cena"]) for w in c["narracao"].split()]
    a = [norm(w) for w, _ in roteiro]
    b = [norm(w["w"]) for w in falas]
    tempos = [None] * len(roteiro)
    for bloco in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(bloco.size):
            f = falas[bloco.b + k]
            tempos[bloco.a + k] = (f["i"], f["f"])
    for i in range(len(tempos)):  # interpola o que não casou
        if tempos[i] is None:
            ant = next((tempos[j][1] for j in range(i - 1, -1, -1) if tempos[j]), 0.0)
            prox_j = next((j for j in range(i + 1, len(tempos)) if tempos[j]), None)
            prox = tempos[prox_j][0] if prox_j is not None else min(duracao, ant + 0.4)
            n = (prox_j if prox_j is not None else len(tempos)) - i + 1
            passo = max(0.05, (prox - ant) / n)
            tempos[i] = (ant, ant + passo)
    return roteiro, tempos, duracao


def main():
    pasta = Path(sys.argv[1])
    roteiro, tempos, _ = alinhar(pasta)
    linhas = [ASS_CABECALHO]
    i = 0
    while i < len(roteiro):
        # bloco de até 4 palavras, sem atravessar cena, ponto final nem pausa longa
        bloco = [i]
        while (len(bloco) < PALAVRAS_POR_LEGENDA and bloco[-1] + 1 < len(roteiro)
               and roteiro[bloco[-1] + 1][1] == roteiro[i][1]
               and tempos[bloco[-1] + 1][0] - tempos[bloco[-1]][1] < 0.35
               and not roteiro[bloco[-1]][0].endswith((".", "?", "!"))):
            bloco.append(bloco[-1] + 1)
        for j, idx in enumerate(bloco):
            ini = tempos[idx][0]
            if j + 1 < len(bloco):
                fim = tempos[bloco[j + 1]][0]
            else:  # último do bloco: fica até o próximo bloco começar, sem sobrepor
                prox = tempos[bloco[-1] + 1][0] if bloco[-1] + 1 < len(tempos) else tempos[idx][1] + 0.3
                fim = min(tempos[idx][1] + 0.3, prox)
            fim = max(fim, ini + 0.05)
            partes = [f"{{\\c{AMARELO}\\fscx110\\fscy110}}{roteiro[k][0].upper()}{{\\r}}" if k == idx else roteiro[k][0].upper()
                      for k in bloco]
            linhas.append(f"Dialogue: 0,{tempo_ass(ini)},{tempo_ass(fim)},Legenda,,0,0,0,,{' '.join(partes)}\n")
        i = bloco[-1] + 1
    (pasta / "legendas.ass").write_text("".join(linhas), encoding="utf-8")
    print(f"{len(roteiro)} palavras alinhadas; legendas.ass gerado")


if __name__ == "__main__":
    main()
