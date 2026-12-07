"""Gera a narração de um vídeo pela API da ElevenLabs.

Uso:
    python3 narrar_elevenlabs.py <pasta_do_video> [config/canal.json]
    python3 narrar_elevenlabs.py --vozes      # lista as vozes da conta (para achar o voice_id)
    python3 narrar_elevenlabs.py --modelos    # lista os modelos disponíveis

Lê <pasta>/narracao_tts.txt (gerado por pacote_producao.py, com a pronúncia já ajustada)
e grava <pasta>/midia/narracao.mp3.

A chave da API vem da variável de ambiente ELEVENLABS_API_KEY ou do arquivo
~/.config/canal/elevenlabs_key. Ela NUNCA vai para o repositório.
O domínio api.elevenlabs.io precisa estar liberado no acesso à rede do Claude.
"""
import json
import os
import sys
import urllib.request
from pathlib import Path

API = "https://api.elevenlabs.io/v1"
RAIZ = Path(__file__).resolve().parent.parent


def chave():
    k = os.environ.get("ELEVENLABS_API_KEY")
    arq = Path.home() / ".config" / "canal" / "elevenlabs_key"
    if not k and arq.exists():
        k = arq.read_text().strip()
    if not k:
        sys.exit("Sem chave da ElevenLabs: defina ELEVENLABS_API_KEY ou crie ~/.config/canal/elevenlabs_key")
    return k


def pedir(metodo, caminho, corpo=None, aceita="application/json"):
    req = urllib.request.Request(API + caminho, method=metodo,
                                 data=json.dumps(corpo).encode() if corpo else None,
                                 headers={"xi-api-key": chave(), "Content-Type": "application/json", "Accept": aceita})
    with urllib.request.urlopen(req, timeout=300) as r:
        return r.read()


def main():
    if "--vozes" in sys.argv:
        for v in json.loads(pedir("GET", "/voices"))["voices"]:
            print(v["voice_id"], "-", v["name"])
        return
    if "--modelos" in sys.argv:
        for m in json.loads(pedir("GET", "/models")):
            print(m["model_id"], "-", m.get("name"))
        return
    pasta = Path(sys.argv[1])
    cfg = json.loads(Path(sys.argv[2] if len(sys.argv) > 2 else RAIZ / "config" / "canal.json").read_text(encoding="utf-8"))["voz"]
    if not cfg.get("voice_id"):
        sys.exit("Falta voz.voice_id em config/canal.json (rode com --vozes para descobrir)")
    texto = (pasta / "narracao_tts.txt").read_text(encoding="utf-8").strip()
    audio = pedir("POST", f"/text-to-speech/{cfg['voice_id']}?output_format=mp3_44100_128", {
        "text": texto,
        "model_id": cfg["model_id"],
        "voice_settings": {"stability": cfg["stability"], "similarity_boost": cfg["similarity_boost"],
                           "style": cfg.get("style", 0), "use_speaker_boost": True},
    }, aceita="audio/mpeg")
    (pasta / "midia").mkdir(exist_ok=True)
    (pasta / "midia" / "narracao.mp3").write_bytes(audio)
    print(f"narracao.mp3 gravado ({len(audio) // 1024} KB, {len(texto)} caracteres)")


if __name__ == "__main__":
    main()
