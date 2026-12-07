"""Transcreve a narração com o tempo de cada palavra (faster-whisper, modelo "small").

Uso: python3 transcrever.py <pasta_do_video> [pasta_do_modelo] [idioma: pt (padrão) ou en]
Lê <pasta>/midia/narracao.mp3 e grava <pasta>/transcricao.json.
O áudio é decodificado pelo ffmpeg (evita incompatibilidade de versão do PyAV).
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

pasta = Path(sys.argv[1])
modelo = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else "/tmp/whisper_small"
idioma = sys.argv[3] if len(sys.argv) > 3 else "pt"
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(pasta / "midia" / "narracao.mp3"),
                      "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel(modelo, device="cpu", compute_type="int8").transcribe(audio, language=idioma, word_timestamps=True, beam_size=5)
out = []
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}")
    out.append({"inicio": s.start, "fim": s.end, "texto": s.text.strip(),
                "palavras": [{"w": w.word.strip(), "i": round(w.start, 2), "f": round(w.end, 2)} for w in s.words]})
(pasta / "transcricao.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"duração {len(audio) / 16000:.2f} s; transcricao.json gravado")
