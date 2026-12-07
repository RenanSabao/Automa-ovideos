"""Salva a narração gerada pelo conector da ElevenLabs no formato do pipeline.

O agente gera a fala com a ferramenta do conector (creative_generate_speech) e lê o
resultado com creative_get_flow_run_status. Desse resultado, ele grava o item de
"media" (com "url" e "words") em <pasta>/elevenlabs_resultado.json e roda:

    python3 narracao_conector.py <pasta_do_video>

O script baixa o mp3 para <pasta>/midia/narracao.mp3 e converte os tempos das
palavras para <pasta>/transcricao.json (mesmo formato do transcritor), então o
Animador segue igual, sem precisar transcrever.
Requer o domínio elevenlabsusercontent.com liberado no acesso à rede.
"""
import json
import sys
import urllib.request
from pathlib import Path

pasta = Path(sys.argv[1])
r = json.loads((pasta / "elevenlabs_resultado.json").read_text(encoding="utf-8"))
(pasta / "midia").mkdir(exist_ok=True)
with urllib.request.urlopen(r["url"], timeout=120) as resp:
    (pasta / "midia" / "narracao.mp3").write_bytes(resp.read())
palavras = [{"w": w["text"], "i": round(w["start"], 2), "f": round(w["end"], 2)} for w in r["words"] if w.get("type", "word") == "word"]
trans = [{"inicio": palavras[0]["i"], "fim": palavras[-1]["f"], "texto": " ".join(p["w"] for p in palavras), "palavras": palavras}]
(pasta / "transcricao.json").write_text(json.dumps(trans, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"narracao.mp3 e transcricao.json gravados ({len(palavras)} palavras, {palavras[-1]['f']:.1f} s)")
