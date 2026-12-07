"""Monta o vídeo vertical (1080x1920) a partir do pacote de produção.

Uso:
    python3 montar_video.py <pasta_do_video>

Espera em <pasta_do_video>:
    cenas.json, legendas.srt       (gerados por pacote_producao.py)
    midia/cena_01.png ...          imagens de cada cena (opcional)
    midia/narracao.mp3             narração da voz de IA (opcional)

O que faltar vira provisório: cena sem imagem recebe um cartão com a descrição
do visual, e vídeo sem narração sai mudo. Assim dá para revisar o ritmo
(um "animatic") antes de gastar com geração de imagem e voz.

Saída: <pasta_do_video>/saida/rascunho.mp4
"""
import json
import subprocess
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FUNDO, TINTA, DESTAQUE = (24, 30, 38), (235, 225, 205), (214, 140, 69)


def cartao_provisorio(cena, destino: Path):
    img = Image.new("RGB", (W, H), FUNDO)
    d = ImageDraw.Draw(img)
    titulo = ImageFont.truetype(FONTE, 64)
    corpo = ImageFont.truetype(FONTE, 42)
    d.text((80, 260), f"CENA {cena['cena']:02}", font=titulo, fill=DESTAQUE)
    d.text((80, 350), f"{cena['inicio']}–{cena['fim']} s  ·  imagem pendente", font=corpo, fill=(150, 150, 150))
    visual = cena["visual"].replace("**", "")
    y = 480
    for linha in textwrap.wrap(visual, 34):
        d.text((80, y), linha, font=corpo, fill=TINTA)
        y += 58
    img.save(destino)


def clipe_da_cena(img: Path, dur: float, saida: Path, i: int):
    frames = int(dur * FPS)
    # zoom lento (efeito Ken Burns), alternando entre aproximar e afastar
    zoom = f"min(1+0.0008*on,1.15)" if i % 2 else f"max(1.15-0.0008*on,1)"
    filtro = (
        f"scale={W*2}:{H*2},zoompan=z='{zoom}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
        f":d={frames}:s={W}x{H}:fps={FPS},format=yuv420p"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", str(img),
         "-vf", filtro, "-t", f"{dur}", "-r", str(FPS), str(saida)],
        check=True,
    )


def main():
    pasta = Path(sys.argv[1])
    cenas = json.loads((pasta / "cenas.json").read_text(encoding="utf-8"))
    midia, tmp, saida = pasta / "midia", pasta / "saida" / "tmp", pasta / "saida"
    tmp.mkdir(parents=True, exist_ok=True)

    lista = []
    for i, c in enumerate(cenas):
        animada = midia / f"cena_{c['cena']:02}.mp4"
        if animada.exists():
            # cena animada por código: usa o vídeo, cortado na duração da cena
            clipe = tmp / f"cena_{c['cena']:02}.mp4"
            subprocess.run(
                ["ffmpeg", "-y", "-loglevel", "error", "-i", str(animada), "-t", f"{c['fim'] - c['inicio']}",
                 "-r", str(FPS), "-vf", f"scale={W}:{H},format=yuv420p", str(clipe)],
                check=True,
            )
            lista.append(f"file '{clipe.name}'")
            continue
        img = midia / f"cena_{c['cena']:02}.png"
        if not img.exists():
            img = tmp / f"provisorio_{c['cena']:02}.png"
            cartao_provisorio(c, img)
        clipe = tmp / f"cena_{c['cena']:02}.mp4"
        clipe_da_cena(img, c["fim"] - c["inicio"], clipe, i)
        lista.append(f"file '{clipe.name}'")
    (tmp / "lista.txt").write_text("\n".join(lista) + "\n")

    total = cenas[-1]["fim"]
    narracao = midia / "narracao.mp3"
    audio = ["-i", str(narracao)] if narracao.exists() else ["-f", "lavfi", "-t", str(total), "-i", "anullsrc=r=44100:cl=stereo"]
    ass = (pasta / "legendas.ass").resolve()
    if ass.exists():
        filtro_legenda = f"ass='{ass}'"
    else:
        estilo = ("FontName=DejaVu Sans,Bold=1,FontSize=14,PrimaryColour=&H00FFFFFF,"
                  "OutlineColour=&H00000000,Outline=3,Shadow=0,Alignment=2,MarginV=60")
        filtro_legenda = f"subtitles='{(pasta / 'legendas.srt').resolve()}':force_style='{estilo}'"
    # reações (GIFs) presas a palavras da narração, por baixo da legenda
    import reacoes as R
    lista_r = R.carregar(pasta)
    cadeia = R.filtro(lista_r, primeiro_indice=2)
    grafo = f"{cadeia};[vr]{filtro_legenda}[vf]" if cadeia else f"[0:v]{filtro_legenda}[vf]"
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(tmp / "lista.txt"),
         *audio, *R.entradas_ffmpeg(lista_r), "-filter_complex", grafo, "-map", "[vf]", "-map", "1:a",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-c:a", "aac", "-shortest",
         str(saida / "rascunho.mp4")],
        check=True,
    )
    print(f"Vídeo gerado: {saida / 'rascunho.mp4'} ({total} s)")


if __name__ == "__main__":
    main()
