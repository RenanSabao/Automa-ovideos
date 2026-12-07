"""Gera o pacote de produção de um vídeo a partir do roteiro.md.

Uso:
    python3 pacote_producao.py <pasta_do_video> <pronuncia.csv>

Lê a tabela "Roteiro" de <pasta_do_video>/roteiro.md e cria:
    cenas.json         lista de cenas (início, fim, narração, visual)
    narracao_tts.txt   texto para a voz de IA, com a grafia fonética aplicada
    legendas.srt       legendas em blocos curtos, com tempos estimados pelo roteiro
"""
import csv
import json
import re
import sys
from pathlib import Path

PALAVRAS_POR_LEGENDA = 4
PALAVRAS_POR_SEGUNDO = 2.8


def ler_cenas(roteiro: Path):
    cenas = []
    for linha in roteiro.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*(\d+)–(\d+)\s*s\s*\|(.*)\|(.*)\|\s*$", linha)
        if m:
            cenas.append({
                "cena": len(cenas) + 1,
                "inicio": int(m.group(1)),
                "fim": int(m.group(2)),
                "narracao": m.group(3).strip(),
                "visual": m.group(4).strip(),
            })
    if not cenas:
        sys.exit("Nenhuma cena encontrada na tabela do roteiro.")
    # Os tempos da tabela são aproximados; até existir a narração real,
    # estima a duração de cada cena pela quantidade de palavras.
    t = 0.0
    for c in cenas:
        dur = round(len(c["narracao"].split()) / PALAVRAS_POR_SEGUNDO, 1)
        c["inicio"], c["fim"] = round(t, 1), round(t + dur, 1)
        t += dur
    return cenas


def aplicar_pronuncia(texto: str, tabela: Path) -> str:
    pares = list(csv.DictReader(tabela.open(encoding="utf-8")))
    # nomes mais longos primeiro ("Humphry Davy" antes de "Davy")
    for p in sorted(pares, key=lambda p: -len(p["grafia"])):
        texto = re.sub(rf"(?<!\w){re.escape(p['grafia'])}(?!\w)", p["fala"], texto)
    return texto


def tempo_srt(seg: float) -> str:
    ms = int(round(seg * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def gerar_srt(cenas) -> str:
    blocos = []
    for c in cenas:
        palavras = c["narracao"].split()
        dur = (c["fim"] - c["inicio"]) / len(palavras)
        for i in range(0, len(palavras), PALAVRAS_POR_LEGENDA):
            trecho = palavras[i:i + PALAVRAS_POR_LEGENDA]
            ini = c["inicio"] + i * dur
            fim = ini + len(trecho) * dur
            blocos.append((ini, fim, " ".join(trecho)))
    return "\n".join(
        f"{n}\n{tempo_srt(a)} --> {tempo_srt(b)}\n{t}\n" for n, (a, b, t) in enumerate(blocos, 1)
    )


def tempo_ass(seg: float) -> str:
    cs = int(round(seg * 100))
    h, cs = divmod(cs, 360000)
    m, cs = divmod(cs, 6000)
    s, cs = divmod(cs, 100)
    return f"{h}:{m:02}:{s:02}.{cs:02}"


ASS_CABECALHO = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Legenda,DejaVu Sans,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,7,3,2,60,60,250,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
AMARELO = "&H0000E5FF&"  # formato ASS: azul-verde-vermelho


def gerar_ass(cenas) -> str:
    """Legenda no estilo de shorts: bloco de até 4 palavras, com a palavra
    falada no momento destacada em amarelo e um pouco maior."""
    linhas = [ASS_CABECALHO]
    for c in cenas:
        palavras = c["narracao"].split()
        dur = (c["fim"] - c["inicio"]) / len(palavras)
        for i in range(0, len(palavras), PALAVRAS_POR_LEGENDA):
            bloco = palavras[i:i + PALAVRAS_POR_LEGENDA]
            for j in range(len(bloco)):
                ini = c["inicio"] + (i + j) * dur
                partes = [
                    f"{{\\c{AMARELO}\\fscx110\\fscy110}}{w.upper()}{{\\r}}" if k == j else w.upper()
                    for k, w in enumerate(bloco)
                ]
                linhas.append(
                    f"Dialogue: 0,{tempo_ass(ini)},{tempo_ass(ini + dur)},Legenda,,0,0,0,,{' '.join(partes)}\n"
                )
    return "".join(linhas)


def main():
    pasta, tabela = Path(sys.argv[1]), Path(sys.argv[2])
    cenas = ler_cenas(pasta / "roteiro.md")
    (pasta / "cenas.json").write_text(json.dumps(cenas, ensure_ascii=False, indent=2), encoding="utf-8")
    tts = "\n\n".join(aplicar_pronuncia(c["narracao"], tabela) for c in cenas)
    (pasta / "narracao_tts.txt").write_text(tts + "\n", encoding="utf-8")
    (pasta / "legendas.srt").write_text(gerar_srt(cenas), encoding="utf-8")
    (pasta / "legendas.ass").write_text(gerar_ass(cenas), encoding="utf-8")
    total = cenas[-1]["fim"]
    print(f"{len(cenas)} cenas, {total} s, arquivos gerados em {pasta}")


if __name__ == "__main__":
    main()
